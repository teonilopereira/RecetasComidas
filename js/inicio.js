/* Página de inicio */
document.addEventListener('DOMContentLoaded', () => {
  const S = window.Sabor;
  const recetas = S.todas();

  // cantidades en la portada
  S.qs('#dato-recetas').textContent = recetas.length;
  S.qs('#dato-pasos').textContent = recetas.reduce((a, r) => a + r.pasos.length, 0);

  // mosaico de fotos de la portada
  const mos = ['pizza-casera', 'flan-casero', 'empanadas-de-carne', 'limonada-menta-jengibre'].map(S.porId).filter(Boolean);
  S.qs('#mosaico').innerHTML = mos.map((r, i) => '<a href="receta.html?id=' + r.id + '" tabindex="-1" class="mosaico-' + i + '">' + S.imagenHTML(r) + '<span>' + S.esc(r.titulo) + '</span></a>').join('');

  // categorías, cada una con la foto de una receta
  const FOTO_CAT = { cocina: 'locro', bebidas: 'limonada-menta-jengibre', postres: 'chocotorta', cocteles: 'mojito-sin-alcohol' };
  S.qs('#categorias').innerHTML = Object.entries(S.CATS).map(([k, c]) => {
    const n = recetas.filter(r => r.cat === k).length;
    const rf = S.porId(FOTO_CAT[k]);
    return '<a class="categoria cat-' + k + '" href="' + c.pagina + '">' + (rf ? S.imagenHTML(rf, 'categoria-foto') : '') +
      '<span class="cat-emoji" aria-hidden="true">' + c.emoji + '</span>' +
      '<span class="cat-cant">' + n + ' recetas</span><h3>' + c.nombre + '</h3><p>' + c.desc + '</p></a>';
  }).join('');

  // destacadas (los cócteles con alcohol no aparecen en la portada)
  const sinAlcohol = recetas.filter(r => !r.alcohol);
  const destacadas = sinAlcohol.filter(r => r.destacada).slice(0, 8);
  S.qs('#destacadas').innerHTML = destacadas.map(S.tarjeta).join('');

  const nuevas = sinAlcohol.filter(r => r.nueva || r.origen === 'propia').slice(0, 4);
  S.qs('#novedades').innerHTML = nuevas.map(S.tarjeta).join('');

  // niveles
  S.qs('#niveles').innerHTML = Object.entries(S.NIVELES).map(([k, n]) => {
    const cant = recetas.filter(r => r.nivel === k).length;
    return '<a class="nivel-caja ' + k + '" href="recetas.html?nivel=' + k + '">' +
      '<div class="nivel-puntos" aria-hidden="true">' + '●'.repeat(n.orden) + '○'.repeat(3 - n.orden) + '</div>' +
      '<h3>' + n.nombre + '</h3><p>' + n.desc + '</p><strong>Ver ' + cant + ' recetas →</strong></a>';
  }).join('');

  // vistas recientes
  const hist = S.store.get('historial', []).map(h => S.porId(h.id)).filter(r => r && !r.oculta).slice(0, 4);
  if (hist.length) {
    S.qs('#recientes-seccion').hidden = false;
    S.qs('#recientes').innerHTML = hist.map(S.tarjeta).join('');
  }

  // buscador
  S.qs('#form-buscar').addEventListener('submit', e => {
    e.preventDefault();
    const q = S.qs('#q').value.trim();
    location.href = 'recetas.html' + (q ? '?q=' + encodeURIComponent(q) : '');
  });
});
