/* Favoritos, lista de compras, historial y notas */
document.addEventListener('DOMContentLoaded', () => {
  const S = window.Sabor;
  const pest = S.qsa('.pestanas [role="tab"]');
  function abrir(id) {
    pest.forEach(p => { const on = p.getAttribute('aria-controls') === id; p.setAttribute('aria-selected', on); p.tabIndex = on ? 0 : -1; });
    S.qsa('[role="tabpanel"]').forEach(p => p.hidden = p.id !== id);
    try { history.replaceState(null, '', '#' + id); } catch (e) { /* algunos navegadores no lo permiten en archivos locales */ }
  }
  pest.forEach((p, i) => {
    p.addEventListener('click', () => abrir(p.getAttribute('aria-controls')));
    p.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { const n = pest[(i + d + pest.length) % pest.length]; n.focus(); n.click(); }
    });
  });

  /* favoritos */
  function pintarFavs() {
    const rs = S.favs.lista().map(S.porId).filter(Boolean);
    S.qs('#n-favs').textContent = rs.length;
    S.qs('#grilla-favs').innerHTML = rs.length ? rs.map(S.tarjeta).join('') :
      '<div class="vacio" style="grid-column:1/-1"><div class="vacio-icono">♡</div><p><strong>Todavía no guardaste recetas.</strong></p><p>Tocá el corazón de cualquier receta para tenerla acá.</p><a class="btn btn-primario" href="recetas.html">Explorar recetas</a></div>';
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-fav]')) setTimeout(pintarFavs, 0); });

  /* lista de compras */
  function pintarLista() {
    const l = S.store.get('lista', []);
    S.qs('#n-lista').textContent = l.filter(x => !x.hecho).length;
    S.qs('#items').innerHTML = l.length ? l.map(x =>
      '<li class="' + (x.hecho ? 'hecho' : '') + '"><label><input type="checkbox" data-h="' + x.id + '"' + (x.hecho ? ' checked' : '') + '><span>' + S.esc(x.texto) +
      (x.receta ? '<br><small>' + S.esc(x.receta) + '</small>' : '') + '</span></label>' +
      '<button class="quitar" data-x="' + x.id + '" aria-label="Quitar ' + S.esc(x.texto) + '">×</button></li>').join('') :
      '<li class="pequeno" style="border:0">Tu lista está vacía. Desde cada receta podés sumar sus ingredientes con “A la lista de compras”.</li>';
  }
  const lista = () => S.store.get('lista', []);
  S.qs('#items').addEventListener('change', e => {
    const id = Number(e.target.dataset.h); const l = lista();
    const it = l.find(x => x.id === id); if (it) it.hecho = e.target.checked;
    S.store.set('lista', l); pintarLista();
  });
  S.qs('#items').addEventListener('click', e => {
    const b = e.target.closest('[data-x]'); if (!b) return;
    S.store.set('lista', lista().filter(x => x.id !== Number(b.dataset.x))); pintarLista();
  });
  S.qs('#form-item').addEventListener('submit', e => {
    e.preventDefault(); const t = S.qs('#nuevo-item').value.trim(); if (!t) return;
    const l = lista(); l.push({ id: Date.now() + Math.random(), texto: t, receta: '', hecho: false });
    S.store.set('lista', l); S.qs('#nuevo-item').value = ''; pintarLista();
  });
  S.qs('#borrar-hechos').addEventListener('click', () => { S.store.set('lista', lista().filter(x => !x.hecho)); pintarLista(); });
  S.qs('#vaciar-lista').addEventListener('click', () => { if (confirm('¿Vaciar toda la lista de compras?')) { S.store.set('lista', []); pintarLista(); } });
  S.qs('#copiar-lista').addEventListener('click', async () => {
    const txt = 'Lista de compras\n' + lista().filter(x => !x.hecho).map(x => '- ' + x.texto).join('\n');
    try { await navigator.clipboard.writeText(txt); S.aviso('Lista copiada'); } catch (er) { prompt('Copiá la lista:', txt); }
  });

  /* historial */
  function pintarHist() {
    const h = S.store.get('historial', []).map(x => ({ r: S.porId(x.id), f: x.fecha })).filter(x => x.r);
    S.qs('#hist').innerHTML = h.length ? h.map(x =>
      '<li><a href="receta.html?id=' + encodeURIComponent(x.r.id) + '">' + S.esc(x.r.emoji || '') + ' ' + S.esc(x.r.titulo) + '</a><span class="pequeno">' +
      new Date(x.f).toLocaleDateString('es-AR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + '</span></li>').join('') :
      '<li class="pequeno">Todavía no abriste ninguna receta.</li>';
  }
  S.qs('#borrar-hist').addEventListener('click', () => { S.store.set('historial', []); pintarHist(); });

  /* notas y valoraciones */
  function pintarNotas() {
    const n = S.store.get('notas', {});
    const items = Object.entries(n).map(([id, v]) => ({ r: S.porId(id), v })).filter(x => x.r && (x.v.val || x.v.texto));
    S.qs('#notas').innerHTML = items.length ? items.map(x =>
      '<li><div><a href="receta.html?id=' + encodeURIComponent(x.r.id) + '#notas-panel">' + S.esc(x.r.titulo) + '</a>' +
      (x.v.texto ? '<br><span class="pequeno">' + S.esc(x.v.texto) + '</span>' : '') + '</div><span style="color:var(--dorado-osc)" aria-label="' + (x.v.val || 0) + ' de 5">' + '★'.repeat(x.v.val || 0) + '</span></li>').join('') :
      '<li class="pequeno">Cuando valores o anotes algo en una receta, aparece acá.</li>';
  }

  /* preferencias */
  const pref = S.store.get('perfil', {});
  S.qs('#p-nombre').value = pref.nombre || '';
  S.qs('#p-nivel').value = pref.nivel || '';
  S.qs('#p-evitar').value = pref.evitar || '';
  S.qs('#p-spoon').value = pref.spoonKey || '';
  S.qs('#p-traductor').value = pref.traductor || 'auto';
  S.qs('#form-perfil').addEventListener('submit', e => {
    e.preventDefault();
    S.store.set('perfil', Object.assign({}, S.store.get('perfil', {}), { nombre: S.qs('#p-nombre').value.trim(), nivel: S.qs('#p-nivel').value, evitar: S.qs('#p-evitar').value.trim(), spoonKey: S.qs('#p-spoon').value.trim(), traductor: S.qs('#p-traductor').value }));
    S.aviso('Preferencias guardadas'); saludo();
  });
  function saludo() {
    const p = S.store.get('perfil', {});
    S.qs('#saludo').textContent = p.nombre ? 'Hola, ' + p.nombre : 'Tu espacio en la cocina';
    const ir = S.qs('#ir-pref');
    const q = new URLSearchParams();
    if (p.nivel) q.set('nivel', p.nivel);
    ir.href = 'recetas.html' + (q.toString() ? '?' + q : '');
    ir.hidden = !p.nivel;
  }
  S.qs('#exportar').addEventListener('click', () => {
    const datos = {};
    Object.keys(localStorage).filter(k => k.startsWith('sabor_')).forEach(k => datos[k] = localStorage.getItem(k));
    // la clave de Spoonacular no viaja en la copia
    if (datos.sabor_perfil) { try { const p = JSON.parse(datos.sabor_perfil); delete p.spoonKey; datos.sabor_perfil = JSON.stringify(p); } catch (e) {} }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' }));
    a.download = 'sabor-en-casa-mis-datos.json'; a.click();
  });
  S.qs('#importar').addEventListener('change', e => {
    const file = e.target.files[0]; if (!file) return;
    file.text().then(t => {
      const d = JSON.parse(t);
      const clave = (S.store.get('perfil', {}).spoonKey) || '';
      Object.entries(d).forEach(([k, v]) => { if (k.startsWith('sabor_')) localStorage.setItem(k, v); });
      if (clave) S.store.set('perfil', Object.assign({}, S.store.get('perfil', {}), { spoonKey: clave }));
      S.aviso('Datos importados'); setTimeout(() => location.reload(), 600);
    }).catch(() => S.aviso('El archivo no es válido'));
  });

  pintarFavs(); pintarLista(); pintarHist(); pintarNotas(); saludo();
  const h = location.hash.slice(1);
  abrir(['favs', 'compras', 'historial', 'perfil'].includes(h) ? h : 'favs');
});
