/* Catálogo: todas las recetas y las páginas de cada categoría (body data-cat="...") */
document.addEventListener('DOMContentLoaded', () => {
  const S = window.Sabor;
  const catFija = document.body.dataset.cat || '';
  let base = S.todas().filter(r => !catFija || r.cat === catFija);
  let mostrarAlcohol = S.mayorDeEdad();

  const f = S.qs('#filtros');
  const subs = [...new Set(base.map(r => r.sub))].sort((a, b) => a.localeCompare(b, 'es'));
  const tagsUsados = Object.keys(S.TAGS).filter(t => base.some(r => r.tags.includes(t)));

  const opciones = (nombre, items, tipo) => '<div class="opciones">' + items.map(([v, t]) =>
    '<label class="opcion"><input type="' + (tipo || 'checkbox') + '" name="' + nombre + '" value="' + S.esc(v) + '"><span>' + S.esc(t) + '</span></label>').join('') + '</div>';

  f.innerHTML =
    '<h2>Filtros <button type="button" class="btn btn-chico btn-secundario cerrar-filtros">Ver resultados</button></h2>' +
    (catFija ? '' : '<fieldset class="filtro"><legend>Categoría</legend>' + opciones('cat', Object.entries(S.CATS).map(([k, c]) => [k, c.nombre])) + '</fieldset>') +
    '<fieldset class="filtro"><legend>Subcategoría</legend>' + opciones('sub', subs.map(s => [s, s])) + '</fieldset>' +
    '<fieldset class="filtro"><legend>Nivel</legend>' + opciones('nivel', Object.entries(S.NIVELES).map(([k, n]) => [k, n.nombre])) + '</fieldset>' +
    '<fieldset class="filtro"><legend>Tiempo total</legend>' + opciones('tiempo', [['', 'Cualquiera'], ['15', 'Hasta 15 min'], ['30', 'Hasta 30 min'], ['45', 'Hasta 45 min'], ['60', 'Hasta 1 h']], 'radio') + '</fieldset>' +
    '<fieldset class="filtro"><legend>Ocasión</legend>' + opciones('ocasion', Object.entries(S.OCASIONES)) + '</fieldset>' +
    (tagsUsados.length ? '<fieldset class="filtro"><legend>Tipo de alimentación</legend>' + opciones('tag', tagsUsados.map(t => [t, S.TAGS[t]])) +
      '<p class="pequeno">“Sin gluten en sus ingredientes” no garantiza que sea apta para celíacos: revisá etiquetas y evitá la contaminación cruzada.</p></fieldset>' : '') +
    '<div class="filtro campo"><label for="f-con">Que tenga este ingrediente</label><input type="text" id="f-con" placeholder="Ej.: huevo, limón"></div>' +
    '<div class="filtro campo"><label for="f-sin">Que no tenga</label><input type="text" id="f-sin" placeholder="Ej.: manteca, nueces"></div>' +
    '<div class="filtro campo"><label for="f-porc">Porciones mínimas</label><input type="number" id="f-porc" min="1" max="50" placeholder="Cualquiera"></div>' +
    (catFija === 'cocteles' || !catFija ? '<div class="filtro"><label class="opcion"><input type="checkbox" id="f-sinalcohol"><span>Solo sin alcohol</span></label></div>' : '') +
    '<button type="button" class="btn btn-secundario btn-chico" id="limpiar">Limpiar filtros</button>';

  // valores iniciales desde la dirección
  const url = new URLSearchParams(location.search);
  if (url.get('q')) S.qs('#buscar').value = url.get('q');
  ['cat', 'sub', 'nivel', 'ocasion', 'tag'].forEach(n => {
    const v = url.get(n); if (!v) return;
    v.split(',').forEach(x => { const i = S.qs('input[name="' + n + '"][value="' + CSS.escape(x) + '"]', f); if (i) i.checked = true; });
  });
  const tIni = url.get('tiempo') || '';
  const tr = S.qs('input[name="tiempo"][value="' + tIni + '"]', f); if (tr) tr.checked = true;
  if (url.get('sinalcohol') && S.qs('#f-sinalcohol')) S.qs('#f-sinalcohol').checked = true;

  const marcados = n => S.qsa('input[name="' + n + '"]:checked', f).map(i => i.value);
  const lista = t => t.split(',').map(S.norm).filter(Boolean);

  function textoReceta(r) {
    return S.norm([r.titulo, r.desc, r.sub, S.CATS[r.cat].nombre, r.tags.map(t => S.TAGS[t] || t).join(' '), r.ingredientes.map(i => i.n).join(' ')].join(' '));
  }

  function filtrar() {
    const q = S.norm(S.qs('#buscar').value);
    const cats = marcados('cat'), sb = marcados('sub'), nv = marcados('nivel'), oc = marcados('ocasion'), tg = marcados('tag');
    const tiempo = Number((S.qs('input[name="tiempo"]:checked', f) || {}).value || 0);
    const con = lista(S.qs('#f-con').value), sin = lista(S.qs('#f-sin').value);
    const porc = Number(S.qs('#f-porc').value || 0);
    const soloSin = S.qs('#f-sinalcohol') && S.qs('#f-sinalcohol').checked;

    let res = base.filter(r => {
      if (r.alcohol && (!mostrarAlcohol || soloSin)) return false;
      if (cats.length && !cats.includes(r.cat)) return false;
      if (sb.length && !sb.includes(r.sub)) return false;
      if (nv.length && !nv.includes(r.nivel)) return false;
      if (oc.length && !oc.some(o => r.ocasion.includes(o))) return false;
      if (tg.length && !tg.every(t => r.tags.includes(t))) return false;
      if (tiempo && S.total(r) > tiempo) return false;
      if (porc && r.porciones < porc) return false;
      const ings = r.ingredientes.map(i => S.norm(i.n));
      if (con.length && !con.every(c => ings.some(i => i.includes(c)))) return false;
      if (sin.length && sin.some(c => ings.some(i => i.includes(c)))) return false;
      if (q) { const txt = textoReceta(r); if (!q.split(/\s+/).every(p => txt.includes(p))) return false; }
      return true;
    });

    const orden = S.qs('#orden').value;
    const cmp = {
      relevancia: (a, b) => (b.destacada ? 1 : 0) - (a.destacada ? 1 : 0) || a.titulo.localeCompare(b.titulo, 'es'),
      rapidas: (a, b) => S.total(a) - S.total(b),
      nombre: (a, b) => a.titulo.localeCompare(b.titulo, 'es'),
      facil: (a, b) => S.NIVELES[a.nivel].orden - S.NIVELES[b.nivel].orden || S.total(a) - S.total(b),
      dificil: (a, b) => S.NIVELES[b.nivel].orden - S.NIVELES[a.nivel].orden
    }[orden];
    res.sort(cmp);

    const ocultas = base.filter(r => r.alcohol).length && !mostrarAlcohol;
    S.qs('#cantidad').innerHTML = res.length + (res.length === 1 ? ' receta' : ' recetas') +
      (ocultas ? ' · <button class="btn btn-chico btn-secundario" id="ver-18" type="button">Mostrar tragos con alcohol (18+)</button>' : '');
    S.qs('#resultados').innerHTML = res.length ? res.map(S.tarjeta).join('') :
      '<div class="vacio" style="grid-column:1/-1"><div class="vacio-icono">🥄</div><p><strong>No encontramos recetas con esos filtros.</strong></p><p>Probá sacar algún filtro o buscar con otra palabra.</p></div>';
    const v18 = S.qs('#ver-18');
    if (v18) v18.addEventListener('click', () => S.pedirEdad(() => { mostrarAlcohol = true; filtrar(); }));
  }

  f.addEventListener('change', filtrar);
  f.addEventListener('input', e => { if (e.target.matches('input[type=text], input[type=number]')) filtrar(); });
  S.qs('#buscar').addEventListener('input', filtrar);
  S.qs('#orden').addEventListener('change', filtrar);
  S.qs('#limpiar').addEventListener('click', () => {
    S.qsa('input', f).forEach(i => { if (i.type === 'checkbox' || i.type === 'radio') i.checked = i.value === '' && i.type === 'radio'; else i.value = ''; });
    S.qs('#buscar').value = ''; filtrar();
  });
  S.qs('.boton-filtros').addEventListener('click', () => f.classList.add('abierto'));
  S.qs('.cerrar-filtros', f).addEventListener('click', () => f.classList.remove('abierto'));

  // subcategorías rápidas en las páginas de categoría
  const sc = S.qs('#subcats');
  if (sc && catFija) {
    sc.innerHTML = subs.map(s => '<button type="button" class="chip chip-tag" data-sub="' + S.esc(s) + '">' + S.esc(s) + '</button>').join('');
    sc.addEventListener('click', e => {
      const b = e.target.closest('[data-sub]'); if (!b) return;
      const i = S.qs('input[name="sub"][value="' + CSS.escape(b.dataset.sub) + '"]', f);
      i.checked = !i.checked; b.classList.toggle('chip-nueva', i.checked); filtrar();
    });
  }

  // la página de cócteles pide confirmar la edad
  if (catFija === 'cocteles' && !mostrarAlcohol) {
    S.pedirEdad(() => { mostrarAlcohol = true; filtrar(); }, () => { if (S.qs('#f-sinalcohol')) S.qs('#f-sinalcohol').checked = true; filtrar(); });
  }
  if (location.hash === '#buscar') S.qs('#buscar').focus();
  filtrar();
});
