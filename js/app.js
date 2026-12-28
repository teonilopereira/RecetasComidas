/* Sabor en Casa · funciones compartidas por todas las páginas */
(function () {
  'use strict';

  const CATS = {
    cocina:   { nombre: 'Cocina',   emoji: '🍳', pagina: 'cocina.html',   desc: 'Entradas, carnes, pollo, pastas, pescados, ensaladas, pizzas y platos de acá y de afuera.' },
    bebidas:  { nombre: 'Bebidas',  emoji: '🥤', pagina: 'bebidas.html',  desc: 'Jugos, licuados, batidos, limonadas, café y té.' },
    postres:  { nombre: 'Postres',  emoji: '🍰', pagina: 'postres.html',  desc: 'Tortas, tartas, budines, galletitas, flanes y pastelería.' },
    cocteles: { nombre: 'Cócteles', emoji: '🍸', pagina: 'cocteles.html', desc: 'Clásicos, tropicales, aperitivos y opciones sin alcohol.' }
  };
  const NIVELES = {
    facil: { nombre: 'Fácil', orden: 1, desc: 'Pocos ingredientes, técnicas básicas y pasos sencillos. Ideal para empezar.' },
    intermedia: { nombre: 'Intermedia', orden: 2, desc: 'Varias etapas, control de tiempos y técnicas que piden algo de experiencia.' },
    dificil: { nombre: 'Difícil', orden: 3, desc: 'Técnicas avanzadas, precisión, procesos largos o varias preparaciones a la vez.' }
  };
  const TAGS = {
    'vegetariana': 'Vegetariana', 'vegana': 'Vegana', 'sin-gluten': 'Sin gluten en sus ingredientes',
    'tradicional': 'Tradicional', 'argentina': 'Argentina'
  };
  const OCASIONES = { desayuno: 'Desayuno', almuerzo: 'Almuerzo', merienda: 'Merienda', cena: 'Cena' };

  /* ---------- almacenamiento local ---------- */
  const K = 'sabor_';
  const store = {
    get(k, def) { try { const v = localStorage.getItem(K + k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } },
    set(k, v) { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch (e) { console.warn('No se pudo guardar', e); } }
  };

  /* ---------- utilidades ---------- */
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const qs = (s, el) => (el || document).querySelector(s);
  const qsa = (s, el) => Array.from((el || document).querySelectorAll(s));
  const param = n => new URLSearchParams(location.search).get(n);

  function minutos(m) {
    m = Math.round(m || 0);
    if (m < 60) return m + ' min';
    const h = Math.floor(m / 60), r = m % 60;
    if (h >= 24 && r === 0) { const d = Math.floor(h / 24), hr = h % 24; return d + ' d' + (hr ? ' ' + hr + ' h' : ''); }
    return h + ' h' + (r ? ' ' + r + ' min' : '');
  }
  const total = r => (r.prep || 0) + (r.coccion || 0) + (r.reposo || 0);
  const activo = r => (r.prep || 0) + (r.coccion || 0);

  /* Normaliza ingredientes y pasos desde el formato compacto */
  function prepararReceta(r) {
    const x = Object.assign({ tags: [], ocasion: [], utensilios: [], consejos: [], sustituciones: [], errores: [], reposo: 0, coccion: 0, unidad: 'porciones' }, r);
    let grupo = '';
    x.ingredientes = (r.ingredientes || r.i || []).map(it => {
      if (typeof it === 'string') { grupo = it; return null; }
      if (!Array.isArray(it)) return it;
      const [c, u, n, nota] = it;
      return { c: c == null ? null : Number(c), u: u || '', n, nota: nota || '', g: grupo, opcional: /opcional/i.test(nota || '') };
    }).filter(Boolean);
    x.pasos = (r.pasos || []).map(p => Array.isArray(p) ? { t: p[0], min: p[1] || null, tip: p[2] || '' } : p);
    return x;
  }

  /* Recetas base + propias del Panel (las propias pisan a las base con el mismo id) */
  function todas(incluirOcultas) {
    const propias = store.get('propias', []);
    const ajustes = store.get('ajustes', {});
    const mapa = new Map();
    (window.RECETAS_BASE || []).forEach(r => mapa.set(r.id, Object.assign({ origen: 'base' }, r)));
    propias.forEach(r => mapa.set(r.id, Object.assign({}, r, { origen: mapa.has(r.id) ? 'editada' : 'propia' })));
    let lista = Array.from(mapa.values()).map(r => {
      const a = ajustes[r.id] || {};
      const x = prepararReceta(r);
      if (a.destacada != null) x.destacada = a.destacada;
      x.oculta = !!a.oculta;
      return x;
    });
    if (!incluirOcultas) lista = lista.filter(r => !r.oculta);
    return lista;
  }
  const porId = id => todas(true).find(r => r.id === id) || (store.get('externas', {})[id] ? prepararReceta(store.get('externas', {})[id]) : undefined);
  const esExterna = id => /^(mealdb|cocktaildb|spoon)-/.test(id || '');
  const urlSegura = u => /^https?:\/\//i.test(u || '') ? u : '';

  /* ---------- cantidades ---------- */
  function formatoCantidad(n, u) {
    if (n == null) return '';
    if (['g', 'ml'].includes(u) && n >= 20) return String(n >= 100 ? Math.round(n / 5) * 5 : Math.round(n));
    if (u === 'kg' || u === 'l') { const v = Math.round(n * 100) / 100; return String(v).replace('.', ','); }
    const ent = Math.floor(n), fr = n - ent;
    const fracs = [[0, ''], [0.25, '¼'], [1 / 3, '⅓'], [0.5, '½'], [2 / 3, '⅔'], [0.75, '¾'], [1, '']];
    let mejor = fracs[0], d = 9;
    fracs.forEach(f => { const dd = Math.abs(fr - f[0]); if (dd < d) { d = dd; mejor = f; } });
    let e = ent, s = mejor[1];
    if (mejor[0] === 1) e = ent + 1;
    if (e === 0 && !s) s = '¼';
    return (e ? e : '') + (e && s ? ' ' : '') + s;
  }
  function textoIngrediente(ing, factor) {
    const c = ing.c == null ? null : ing.c * (factor || 1);
    const cant = formatoCantidad(c, ing.u);
    const partes = [];
    if (cant) partes.push('<strong>' + cant + (ing.u ? ' ' + esc(ing.u) : '') + '</strong>');
    partes.push(esc(ing.n));
    let t = partes.join(' ');
    if (ing.nota) t += ' <span class="nota">(' + esc(ing.nota) + ')</span>';
    return t;
  }
  function textoPlano(ing, factor) {
    const c = ing.c == null ? null : ing.c * (factor || 1);
    const cant = formatoCantidad(c, ing.u);
    return (cant ? cant + (ing.u ? ' ' + ing.u : '') + ' ' : '') + ing.n + (ing.nota ? ' (' + ing.nota + ')' : '');
  }

  /* ---------- favoritos, historial, lista ---------- */
  const favs = {
    lista: () => store.get('favoritos', []),
    tiene: id => favs.lista().includes(id),
    alternar(id) { const l = favs.lista(); const i = l.indexOf(id); if (i >= 0) l.splice(i, 1); else l.unshift(id); store.set('favoritos', l); return i < 0; }
  };
  function registrarVista(id) {
    const h = store.get('historial', []).filter(x => x.id !== id);
    h.unshift({ id, fecha: Date.now() });
    store.set('historial', h.slice(0, 50));
    const v = store.get('vistas', {}); v[id] = (v[id] || 0) + 1; store.set('vistas', v);
  }
  function agregarALista(receta, factor) {
    const l = store.get('lista', []);
    receta.ingredientes.forEach(ing => {
      if (ing.opcional) return;
      l.push({ id: Date.now() + Math.random(), texto: textoPlano(ing, factor), receta: receta.titulo, hecho: false });
    });
    store.set('lista', l);
  }

  /* ---------- tarjetas ---------- */
  function imagenHTML(r, clase) {
    const cls = 'foto foto-' + r.cat + (clase ? ' ' + clase : '');
    const src = r.imagen || (window.Sabor && window.Sabor.Fotos && window.Sabor.Fotos.de(r.id) || {}).src;
    const ilus = '<span class="foto-emoji" aria-hidden="true">' + esc(r.emoji || CATS[r.cat].emoji) + '</span>';
    if (src) return '<div class="' + cls + ' con-foto">' + '<img src="' + esc(src) + '" alt="' + esc(r.titulo) + '" loading="lazy" decoding="async" onerror="this.remove()">' + ilus + '</div>';
    return '<div class="' + cls + '" role="img" aria-label="' + esc(r.titulo) + '"' + (r.externa ? '' : ' data-foto-id="' + esc(r.id) + '"') + '>' + ilus + '</div>';
  }
  function tarjeta(r) {
    const fav = favs.tiene(r.id);
    const t = total(r);
    return '<article class="tarjeta">' +
      '<a class="tarjeta-link" href="receta.html?id=' + encodeURIComponent(r.id) + '">' +
        '<div class="tarjeta-media">' + imagenHTML(r) +
          '<div class="tarjeta-sobre"><span class="chip chip-' + r.nivel + '">' + NIVELES[r.nivel].nombre + '</span>' +
            (r.alcohol ? '<span class="chip chip-18">18+</span>' : '') +
            (r.nueva ? '<span class="chip chip-nueva">Nueva</span>' : '') + '</div>' +
          '<span class="tarjeta-tiempo">⏱ ' + (t ? minutos(t) + (r.tiempoEstimado ? ' aprox.' : '') : 'Sin dato') + '</span>' +
        '</div>' +
        '<div class="tarjeta-cuerpo">' +
          '<p class="tarjeta-cat">' + esc(r.externa ? r.fuente : CATS[r.cat].nombre) + ' · ' + esc(r.sub) + '</p>' +
          '<h3>' + esc(r.titulo) + '</h3>' +
          '<p>' + esc(r.desc || '') + '</p>' +
          '<div class="tarjeta-datos"><span>🍽 ' + r.porciones + ' ' + esc(r.unidad) + '</span><span>' + r.ingredientes.length + ' ingredientes</span></div>' +
        '</div>' +
      '</a>' +
      '<button class="btn-fav' + (fav ? ' activo' : '') + '" data-fav="' + esc(r.id) + '" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Quitar de favoritos' : 'Guardar en favoritos') + '">' + (fav ? '♥' : '♡') + '</button>' +
    '</article>';
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-fav]');
    if (!b) return;
    e.preventDefault();
    const on = favs.alternar(b.dataset.fav);
    qsa('[data-fav="' + b.dataset.fav + '"]').forEach(x => {
      x.classList.toggle('activo', on); x.setAttribute('aria-pressed', on);
      if (x.classList.contains('btn-fav')) x.textContent = on ? '♥' : '♡';
      x.setAttribute('aria-label', on ? 'Quitar de favoritos' : 'Guardar en favoritos');
      if (x.dataset.texto) x.textContent = on ? '♥ En favoritos' : '♡ Guardar';
    });
    aviso(on ? 'Guardada en favoritos' : 'Quitada de favoritos');
  });

  /* ---------- aviso breve ---------- */
  let avisoT;
  function aviso(txt) {
    let a = qs('#aviso');
    if (!a) { a = document.createElement('div'); a.id = 'aviso'; a.setAttribute('role', 'status'); a.setAttribute('aria-live', 'polite'); document.body.appendChild(a); }
    a.textContent = txt; a.classList.add('visible');
    clearTimeout(avisoT); avisoT = setTimeout(() => a.classList.remove('visible'), 2200);
  }

  /* ---------- verificación 18+ ---------- */
  function mayorDeEdad() { try { return sessionStorage.getItem(K + 'mayor') === 'si'; } catch (e) { return false; } }
  function pedirEdad(alAceptar, alRechazar) {
    if (mayorDeEdad()) { alAceptar(); return; }
    const d = document.createElement('div');
    d.className = 'modal-fondo';
    d.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="t18">' +
      '<div class="modal-icono" aria-hidden="true">18+</div>' +
      '<h2 id="t18">Contenido para mayores de 18 años</h2>' +
      '<p>Esta sección tiene recetas con alcohol. ¿Tenés 18 años o más?</p>' +
      '<div class="modal-botones"><button class="btn btn-primario" data-r="si">Sí, tengo 18 o más</button><button class="btn btn-secundario" data-r="no">No</button></div>' +
      '<p class="pequeno">Beber con moderación. Prohibida su venta a menores de 18 años. Si vas a manejar, no tomes.</p></div>';
    document.body.appendChild(d);
    const btn = qs('[data-r="si"]', d); btn.focus();
    d.addEventListener('click', e => {
      const r = e.target.dataset.r; if (!r) return;
      if (r === 'si') { try { sessionStorage.setItem(K + 'mayor', 'si'); } catch (er) {} d.remove(); alAceptar(); }
      else { d.remove(); alRechazar && alRechazar(); }
    });
  }

  /* ---------- encabezado y pie ---------- */
  const NAV = [
    ['index.html', 'Inicio'], ['recetas.html', 'Recetas'], ['cocina.html', 'Cocina'], ['bebidas.html', 'Bebidas'],
    ['postres.html', 'Postres'], ['cocteles.html', 'Cócteles'], ['mundo.html', 'Del mundo'], ['niveles.html', 'Por nivel'], ['con-lo-que-tenes.html', 'Con lo que tenés']
  ];
  function encabezado() {
    const actual = (location.pathname.split('/').pop() || 'index.html');
    const h = document.createElement('header');
    h.className = 'encabezado';
    h.innerHTML = '<a class="saltar" href="#principal">Saltar al contenido</a>' +
      '<div class="contenedor encabezado-fila">' +
        '<a class="logo" href="index.html" aria-label="Sabor en Casa, inicio"><span class="logo-marca" aria-hidden="true">S</span><span>Sabor <em>en</em> Casa</span></a>' +
        '<button class="menu-boton" aria-expanded="false" aria-controls="menu" aria-label="Abrir menú"><span></span><span></span><span></span></button>' +
        '<nav id="menu" class="menu" aria-label="Principal"><ul>' +
          NAV.map(n => '<li><a href="' + n[0] + '"' + (n[0] === actual ? ' aria-current="page"' : '') + '>' + n[1] + '</a></li>').join('') +
        '</ul></nav>' +
        '<div class="encabezado-acciones">' +
          '<a class="icono-boton" href="recetas.html#buscar" aria-label="Buscar recetas" title="Buscar">🔍</a>' +
          '<a class="icono-boton" href="favoritos.html" aria-label="Mis favoritos y perfil" title="Favoritos y perfil"' + (actual === 'favoritos.html' ? ' aria-current="page"' : '') + '>♥</a>' +
        '</div>' +
      '</div>';
    document.body.prepend(h);
    const b = qs('.menu-boton', h), m = qs('#menu', h);
    b.addEventListener('click', () => { const ab = m.classList.toggle('abierto'); b.setAttribute('aria-expanded', ab); b.setAttribute('aria-label', ab ? 'Cerrar menú' : 'Abrir menú'); });
  }
  function pie() {
    const f = document.createElement('footer');
    f.className = 'pie';
    f.innerHTML = '<div class="contenedor pie-grilla">' +
      '<div><a class="logo logo-claro" href="index.html"><span class="logo-marca" aria-hidden="true">S</span><span>Sabor <em>en</em> Casa</span></a>' +
      '<p>Tu recetario para aprender a cocinar paso a paso.</p></div>' +
      '<div><h3>Recetas</h3><ul><li><a href="cocina.html">Cocina</a></li><li><a href="bebidas.html">Bebidas</a></li><li><a href="postres.html">Postres</a></li><li><a href="cocteles.html">Cócteles</a></li></ul></div>' +
      '<div><h3>Herramientas</h3><ul><li><a href="mundo.html">Recetas del mundo</a></li><li><a href="con-lo-que-tenes.html">Cociná con lo que tenés</a></li><li><a href="niveles.html">Recetas por nivel</a></li><li><a href="favoritos.html">Favoritos y lista de compras</a></li></ul></div>' +
      '<div><h3>Sitio</h3><ul><li><a href="contacto.html">Contacto y sugerencias</a></li><li><a href="admin.html">Panel de recetas</a></li><li><a href="privacidad.html">Privacidad y uso</a></li></ul></div>' +
      '</div><div class="contenedor pie-legal"><p>Uso personal. Tus favoritos, listas y notas se guardan solo en este navegador.</p>' +
      '<p>Beber con moderación. Prohibida la venta de alcohol a menores de 18 años.</p></div>';
    document.body.appendChild(f);
  }

  /* aparición suave de secciones y tarjetas */
  function animar() {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px 0px' });
    const marcar = () => qsa('.tarjeta:not(.anim), .panel:not(.anim), .categoria:not(.anim), .nivel-caja:not(.anim), .banda:not(.anim)').forEach(el => { el.classList.add('anim'); io.observe(el); });
    marcar();
    new MutationObserver(marcar).observe(document.body, { childList: true, subtree: true });
  }
  document.addEventListener('DOMContentLoaded', () => {
    encabezado(); pie(); animar();
    const h = qs('.encabezado');
    const sc = () => h && h.classList.toggle('con-sombra', scrollY > 10);
    addEventListener('scroll', sc, { passive: true }); sc();
  });

  window.Sabor = { CATS, NIVELES, TAGS, OCASIONES, store, norm, esc, qs, qsa, param, minutos, total, activo, todas, porId, esExterna, urlSegura, prepararReceta,
    formatoCantidad, textoIngrediente, textoPlano, favs, registrarVista, agregarALista, tarjeta, imagenHTML, aviso, pedirEdad, mayorDeEdad };
})();
