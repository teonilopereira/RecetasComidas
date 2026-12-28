/*
  Sabor en Casa · fotos de las recetas propias
  ---------------------------------------------
  Las fotos salen de los artículos de Wikipedia de cada plato (imágenes libres de
  Wikimedia Commons). El navegador las pide una sola vez y las guarda 30 días.
  Si una receta tiene su propio campo `imagen` (por ejemplo images/locro.jpg), se usa esa.
  Si no se encuentra foto, se muestra la ilustración con el emoji.
*/
(function () {
  'use strict';
  const S = window.Sabor;
  // id de receta -> artículos posibles, en orden de preferencia
  const ARTICULOS = {
    'milanesas-al-horno': { es: ['Milanesa'] },
    'empanadas-de-carne': { es: ['Empanada argentina', 'Empanada'] },
    'tortilla-de-papas': { es: ['Tortilla de patatas'] },
    'fideos-salsa-tomate': { es: ['Espagueti'], en: ['Spaghetti'] },
    'pollo-al-horno-papas': { es: ['Pollo asado'], en: ['Roast chicken'] },
    'ensalada-garbanzos': { en: ['Chickpea salad', 'Chana chaat'] },
    'pizza-casera': { es: ['Pizza'] },
    'noquis-de-papa': { es: ['Ñoqui'], en: ['Gnocchi'] },
    'salmon-al-horno': { en: ['Salmon as food'] },
    'locro': { es: ['Locro'] },
    'hamburguesas-caseras': { es: ['Hamburguesa'], en: ['Cheeseburger'] },
    'provoleta': { es: ['Provoleta'] },
    'limonada-menta-jengibre': { es: ['Limonada'], en: ['Lemonade'] },
    'licuado-banana': { en: ['Banana smoothie', 'Smoothie'] },
    'batido-frutilla': { en: ['Milkshake'], es: ['Batido'] },
    'cafe-frio-cold-brew': { en: ['Cold brew coffee', 'Iced coffee'] },
    'te-chai': { es: ['Masala chai'], en: ['Masala chai'] },
    'flan-casero': { es: ['Flan'], en: ['Crème caramel'] },
    'brownies': { es: ['Brownie'], en: ['Chocolate brownie'] },
    'budin-de-limon': { en: ['Lemon drizzle cake', 'Pound cake'] },
    'chocotorta': { es: ['Chocotorta'] },
    'alfajores-maicena': { es: ['Alfajor de maicena', 'Alfajor'] },
    'lemon-pie': { en: ['Lemon meringue pie'], es: ['Pay de limón'] },
    'medialunas-manteca': { es: ['Medialuna'], en: ['Croissant'] },
    'fernet-con-cola': { es: ['Fernet con coca'], en: ['Fernet con coca'] },
    'gin-tonic': { es: ['Gin tonic'], en: ['Gin and tonic'] },
    'mojito': { es: ['Mojito'], en: ['Mojito'] },
    'caipirinha': { es: ['Caipiriña'], en: ['Caipirinha'] },
    'negroni': { es: ['Negroni'], en: ['Negroni'] },
    'mojito-sin-alcohol': { en: ['Mojito'], es: ['Mojito'] }
  };
  const DURACION = 30 * 24 * 3600 * 1000;
  const VERSION = 1;

  function cache() { const c = S.store.get('fotos', {}); return c.v === VERSION && Date.now() - (c.fecha || 0) < DURACION ? c : null; }

  /* foto ya conocida para una receta: { src, pagina, archivo } o null */
  function de(id) { const c = cache(); return c && c.fotos[id] || null; }

  async function consultar(idioma, titulos) {
    if (!titulos.length) return {};
    const url = 'https://' + idioma + '.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail%7Cname&pithumbsize=900&titles=' +
      encodeURIComponent(titulos.join('|'));
    const r = await fetch(url);
    const j = await r.json();
    const q = j.query || {};
    const norm = {}, red = {}, paginas = {};
    (q.normalized || []).forEach(x => { norm[x.from] = x.to; });
    (q.redirects || []).forEach(x => { red[x.from] = x.to; });
    Object.values(q.pages || {}).forEach(p => { if (p.thumbnail) paginas[p.title] = p; });
    const out = {};
    titulos.forEach(t => {
      const n = norm[t] || t, final = red[n] || n, p = paginas[final];
      if (p) out[t] = { src: p.thumbnail.source, pagina: 'https://' + idioma + '.wikipedia.org/wiki/' + encodeURIComponent(p.title.replace(/ /g, '_')), archivo: p.pageimage || '' };
    });
    return out;
  }

  let promesa = null;
  function cargar() {
    if (cache()) return Promise.resolve(cache());
    if (promesa) return promesa;
    promesa = (async () => {
      const es = [...new Set(Object.values(ARTICULOS).flatMap(a => a.es || []))];
      const en = [...new Set(Object.values(ARTICULOS).flatMap(a => a.en || []))];
      const [res, ren] = await Promise.all([consultar('es', es).catch(() => ({})), consultar('en', en).catch(() => ({}))]);
      const fotos = {};
      Object.entries(ARTICULOS).forEach(([id, a]) => {
        const op = [];
        (a.es || []).forEach(t => op.push(res[t]));
        (a.en || []).forEach(t => op.push(ren[t]));
        const f = op.find(Boolean);
        if (f) fotos[id] = f;
      });
      const c = { v: VERSION, fecha: Date.now(), fotos };
      if (Object.keys(fotos).length) S.store.set('fotos', c);
      return c;
    })();
    return promesa;
  }

  /* reemplaza las ilustraciones por fotos en la página */
  function aplicar(raiz) {
    const c = cache(); if (!c) return;
    S.qsa('[data-foto-id]', raiz).forEach(el => {
      const f = c.fotos[el.dataset.fotoId];
      if (!f || el.querySelector('img')) return;
      const img = new Image();
      img.alt = el.getAttribute('aria-label') || '';
      img.loading = 'lazy'; img.decoding = 'async';
      img.onload = () => { el.classList.add('con-foto'); };
      img.onerror = () => img.remove();
      img.src = f.src;
      el.removeAttribute('role');
      el.prepend(img);
    });
  }

  S.Fotos = { de, cargar, aplicar, ARTICULOS };

  // carga en segundo plano y aplica cuando llegan; vuelve a aplicar si la página agrega tarjetas
  document.addEventListener('DOMContentLoaded', () => {
    cargar().then(() => aplicar()).catch(() => {});
    new MutationObserver(() => { if (cache()) aplicar(); }).observe(document.body, { childList: true, subtree: true });
  });
})();
