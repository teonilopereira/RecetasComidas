/* Recetas del mundo: TheMealDB, TheCocktailDB y Spoonacular, traducidas al español */
document.addEventListener('DOMContentLoaded', () => {
  const S = window.Sabor, M = S.Mundo;
  let fuente = ['mealdb', 'cocktaildb', 'spoon'].includes(S.param('fuente')) ? S.param('fuente') : 'mealdb';
  let pedido = 0; // para descartar respuestas viejas

  const tabs = S.qsa('[data-fuente]');
  const res = S.qs('#mundo-res'), estado = S.qs('#mundo-estado');

  function mensaje(html) { res.innerHTML = '<div class="vacio" style="grid-column:1/-1">' + html + '</div>'; }

  async function mostrar(items, titulo) {
    const n = ++pedido;
    if (fuente === 'cocktaildb' && !S.mayorDeEdad()) items = items.filter(i => i.alcohol === false);
    estado.textContent = titulo + ' · ' + items.length + (items.length === 1 ? ' receta' : ' recetas');
    if (!items.length) { mensaje('<div class="vacio-icono">🔎</div><p><strong>No encontramos recetas.</strong></p><p>Probá con otra palabra, por ejemplo un ingrediente: pollo, chocolate, limón.</p>'); return; }
    items = items.slice(0, 24);
    res.innerHTML = items.map(M.tarjetaExterna).join('');
    // traducir los títulos de a poco
    await M.API.traducirTitulos(items);
    if (n !== pedido) return;
    res.innerHTML = items.map(M.tarjetaExterna).join('');
    motor();
  }
  function error(e) {
    if (e.sinClave) return pedirClave();
    if (e.clave) return mensaje('<p><strong>Spoonacular no aceptó la clave.</strong></p><p>Revisala en Preferencias.</p><a class="btn btn-primario" href="favoritos.html#perfil">Ir a Preferencias</a>');
    if (e.cupo) return mensaje('<p><strong>Se usó todo el cupo gratis de Spoonacular de hoy.</strong></p><p>Se renueva todos los días. Mientras tanto podés usar TheMealDB y TheCocktailDB.</p>');
    mensaje('<div class="vacio-icono">📡</div><p><strong>No pudimos conectarnos con el servicio de recetas.</strong></p><p>Revisá tu conexión a internet y probá de nuevo.</p>');
  }
  async function cargando(promesa, titulo) {
    mensaje('<p role="status">Buscando recetas…</p>');
    try { await mostrar(await promesa, titulo); } catch (e) { error(e); }
  }

  function pedirClave() {
    estado.textContent = '';
    res.innerHTML = '<div class="panel" style="grid-column:1/-1;max-width:640px">' +
      '<h2>Conectá Spoonacular</h2>' +
      '<p>Spoonacular es gratis, pero pide crear una cuenta para darte una clave personal. El plan gratis da 50 puntos por día: alcanza para unas 30 o 40 recetas diarias.</p>' +
      '<ol><li>Creá tu cuenta gratis en <a href="https://spoonacular.com/food-api" target="_blank" rel="noopener noreferrer">spoonacular.com</a>.</li><li>Copiá tu clave (API Key) desde el panel.</li><li>Pegala acá abajo.</li></ol>' +
      '<form id="form-clave" class="ingresar"><label for="clave" class="visualmente-oculto">Clave de Spoonacular</label><input type="password" id="clave" placeholder="Tu clave de Spoonacular" autocomplete="off"><button class="btn btn-primario" type="submit">Guardar</button></form>' +
      '<p class="pequeno" style="margin-top:.8rem">La clave queda guardada solo en este navegador y no se sube al repositorio.</p></div>';
    S.qs('#form-clave').addEventListener('submit', e => {
      e.preventDefault();
      const v = S.qs('#clave').value.trim(); if (!v) return;
      S.store.set('perfil', Object.assign({}, S.store.get('perfil', {}), { spoonKey: v }));
      S.aviso('Clave guardada'); inicial();
    });
  }

  function chips() {
    const c = S.qs('#mundo-chips');
    if (fuente === 'mealdb') {
      c.innerHTML = Object.entries(M.CATEGORIAS).map(([en, es]) => '<button type="button" class="chip chip-tag" data-cat="' + en + '">' + es + '</button>').join('') +
        '<button type="button" class="chip chip-nueva" data-azar="1">🎲 Sorprendeme</button>';
    } else if (fuente === 'cocktaildb') {
      c.innerHTML = '<button type="button" class="chip chip-tag" data-sin="1">Sin alcohol</button>' +
        ['Margarita', 'Mojito', 'Daiquiri', 'Martini', 'Pina Colada', 'Spritz'].map(t => '<button type="button" class="chip chip-tag" data-q="' + t + '">' + t + '</button>').join('') +
        '<button type="button" class="chip chip-nueva" data-azar="1">🎲 Sorprendeme</button>';
    } else c.innerHTML = ['Pasta', 'Pollo', 'Sopa', 'Ensalada', 'Torta', 'Curry'].map(t => '<button type="button" class="chip chip-tag" data-q="' + t + '">' + t + '</button>').join('');
  }

  function inicial() {
    chips();
    S.qs('#mundo-q').value = '';
    if (fuente === 'mealdb') cargando(M.API.porCategoria('Chicken'), 'Pollo');
    else if (fuente === 'cocktaildb') {
      if (S.mayorDeEdad()) cargando(M.API.tragos(), 'Tragos');
      else S.pedirEdad(() => cargando(M.API.tragos(), 'Tragos'), () => cargando(M.API.sinAlcohol(), 'Sin alcohol'));
    } else if (!M.API.hayClave()) pedirClave();
    else cargando(M.API.buscar('spoon', 'pasta'), 'Pasta');
  }

  tabs.forEach(t => t.addEventListener('click', () => {
    fuente = t.dataset.fuente;
    tabs.forEach(x => x.setAttribute('aria-selected', x === t));
    try { history.replaceState(null, '', '?fuente=' + fuente); } catch (e) {}
    inicial();
  }));
  tabs.forEach(x => x.setAttribute('aria-selected', x.dataset.fuente === fuente));

  S.qs('#form-mundo').addEventListener('submit', e => {
    e.preventDefault();
    const q = S.qs('#mundo-q').value.trim(); if (!q) return;
    cargando(M.API.buscar(fuente, q), 'Resultados para “' + q + '”');
  });
  S.qs('#mundo-chips').addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.cat) cargando(M.API.porCategoria(b.dataset.cat), M.CATEGORIAS[b.dataset.cat]);
    if (b.dataset.sin) cargando(M.API.sinAlcohol(), 'Sin alcohol');
    if (b.dataset.q) { S.qs('#mundo-q').value = b.dataset.q; cargando(M.API.buscar(fuente, b.dataset.q), b.dataset.q); }
    if (b.dataset.azar) {
      mensaje('<p role="status">Eligiendo una receta…</p>');
      try {
        const r = await M.API.alAzar(fuente);
        if (r.alcohol && !S.mayorDeEdad()) return S.pedirEdad(() => { location.href = 'receta.html?id=' + encodeURIComponent(r.id); }, () => cargando(M.API.sinAlcohol(), 'Sin alcohol'));
        location.href = 'receta.html?id=' + encodeURIComponent(r.id);
      } catch (er) { error(er); }
    }
  });

  /* estado del traductor */
  async function motor() {
    const el = S.qs('#mundo-traductor');
    const est = await M.Trad.estadoChrome('en', 'es');
    if (est === 'available') { el.innerHTML = '✓ Traduce el traductor integrado de Chrome, en tu equipo y sin límite.'; return; }
    let txt = 'Traduce MyMemory, gratis y sin cuenta, con un límite de unos 5000 caracteres por día (alcanza para 2 o 3 recetas). Lo que ya se tradujo queda guardado.';
    if (M.Trad.cupoAgotado) txt = 'Se usó el cupo gratis de traducción de hoy. Las recetas nuevas se muestran en inglés hasta mañana.';
    if (est === 'downloadable' || est === 'downloading') txt += ' <button type="button" class="btn btn-chico btn-secundario" id="activar-chrome">Activar el traductor de Chrome</button>';
    else if (est === 'no-disponible') txt += ' Si usás Chrome 138 o más nuevo en la computadora, la traducción es ilimitada.';
    el.innerHTML = txt;
    const b = S.qs('#activar-chrome');
    if (b) b.addEventListener('click', async () => {
      b.disabled = true; b.textContent = 'Descargando el traductor…';
      const t = await M.Trad.chrome('en', 'es', true);
      if (t) { S.aviso('Traductor de Chrome listo'); motor(); } else { b.disabled = false; b.textContent = 'Activar el traductor de Chrome'; S.aviso('No se pudo activar el traductor de Chrome'); }
    });
  }

  motor();
  inicial();
});
