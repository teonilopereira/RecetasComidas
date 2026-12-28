/* Ficha individual de receta: receta.html?id=... */
document.addEventListener('DOMContentLoaded', () => {
  const S = window.Sabor;
  const main = S.qs('#principal');
  const idPedido = S.param('id') || '';
  let r = S.porId(idPedido);

  function noEncontrada(extra) {
    main.innerHTML = '<div class="contenedor seccion"><div class="vacio"><div class="vacio-icono">🍽</div><h1>No encontramos esa receta</h1><p>' + (extra || 'Puede que el enlace esté incompleto o que la receta se haya quitado.') + '</p><a class="btn btn-primario" href="recetas.html">Ver todas las recetas</a></div></div>';
  }

  function mostrar() {
    document.title = r.titulo + ' · Sabor en Casa';
    S.registrarVista(r.id);
    let porciones = Number(S.param('p')) || r.porciones;
    const factor = () => porciones / r.porciones;
    const cat = S.CATS[r.cat];
    const fav = S.favs.tiene(r.id);

    main.innerHTML =
      '<div class="contenedor">' +
      '<section class="ficha-cabecera">' +
        '<div>' +
          (r.externa ? '<nav class="migas" aria-label="Ubicación"><a href="index.html">Inicio</a> › <a href="mundo.html">Recetas del mundo</a> › ' + S.esc(r.fuente) + '</nav>' :
          '<nav class="migas" aria-label="Ubicación"><a href="index.html">Inicio</a> › <a href="' + cat.pagina + '">' + cat.nombre + '</a> › <a href="' + cat.pagina + '?sub=' + encodeURIComponent(r.sub) + '">' + S.esc(r.sub) + '</a></nav>') +
          '<h1>' + S.esc(r.titulo) + '</h1>' +
          '<p class="ficha-desc">' + S.esc(r.desc || '') + '</p>' +
          '<div class="tags">' +
            '<span class="chip chip-' + r.nivel + '">Dificultad: ' + S.NIVELES[r.nivel].nombre + (r.nivelEstimado ? ' (estimada)' : '') + '</span>' +
            (r.alcohol ? '<span class="chip chip-18">18+ · con alcohol</span>' : '') +
            '<span class="chip chip-tag">' + cat.nombre + '</span>' +
            '<span class="chip chip-tag">' + S.esc(r.sub) + '</span>' +
            r.tags.map(t => '<span class="chip chip-tag">' + S.esc(S.TAGS[t] || t) + '</span>').join('') +
            r.ocasion.map(o => '<span class="chip chip-tag">' + S.esc(S.OCASIONES[o] || o) + '</span>').join('') +
          '</div>' +
          (r.tiempoEstimado ? '<div class="datos-receta">' +
            '<div class="dato"><small>Ingredientes</small><strong>' + r.ingredientes.length + '</strong></div>' +
            '<div class="dato"><small>Pasos</small><strong>' + r.pasos.length + '</strong></div>' +
            '<div class="dato"><small>Tiempo</small><strong>' + (S.total(r) ? S.minutos(S.total(r)) + ' aprox.' : 'Sin dato') + '</strong></div>' +
            '<div class="dato"><small>Fuente</small><strong>' + S.esc(r.fuente) + '</strong></div>' +
          '</div>' :
          '<div class="datos-receta">' +
            '<div class="dato"><small>Preparación</small><strong>' + S.minutos(r.prep) + '</strong></div>' +
            '<div class="dato"><small>Cocción</small><strong>' + (r.coccion ? S.minutos(r.coccion) : 'Sin cocción') + '</strong></div>' +
            (r.reposo ? '<div class="dato"><small>Reposo / frío</small><strong>' + S.minutos(r.reposo) + '</strong></div>' : '<div class="dato"><small>Pasos</small><strong>' + r.pasos.length + '</strong></div>') +
            '<div class="dato"><small>Tiempo total</small><strong>' + S.minutos(S.total(r)) + '</strong></div>' +
          '</div>') +
          '<div class="acciones-receta">' +
            '<a class="btn btn-dorado" id="ir-modo" href="#">👩‍🍳 Cocinar paso a paso</a>' +
            '<button class="btn btn-secundario' + (fav ? ' activo' : '') + '" data-fav="' + S.esc(r.id) + '" data-texto="1" aria-pressed="' + fav + '">' + (fav ? '♥ En favoritos' : '♡ Guardar') + '</button>' +
            '<button class="btn btn-secundario" id="a-lista">🛒 A la lista de compras</button>' +
            '<button class="btn btn-secundario" onclick="window.print()">🖨 Imprimir</button>' +
          '</div>' +
        '</div>' +
        '<figure class="ficha-foto">' + S.imagenHTML(r.imagenGrande ? Object.assign({}, r, { imagen: r.imagenGrande }) : r, 'foto-grande') +
        '<figcaption class="credito-foto" id="credito-foto"></figcaption></figure>' +
      '</section>' +

      '<div class="ficha-cuerpo">' +
        '<aside>' +
          '<section class="panel panel-ingredientes" aria-labelledby="t-ing">' +
            '<h2 id="t-ing">Ingredientes</h2>' +
            '<div class="porciones-control" role="group" aria-label="Ajustar porciones">' +
              '<button type="button" id="menos" aria-label="Menos porciones">−</button><output id="porc" aria-live="polite"></output><button type="button" id="mas" aria-label="Más porciones">+</button>' +
            '</div>' +
            '<ul class="lista-ing" id="ingredientes"></ul>' +
            (r.utensilios.length ? '<h3 class="mini-titulo" style="margin-top:1.4rem">Utensilios</h3><ul class="utensilios">' + r.utensilios.map(u => '<li>' + S.esc(u) + '</li>').join('') + '</ul>' : '') +
          '</section>' +
        '</aside>' +
        '<div>' +
          (r.alcohol ? '<div class="aviso-18">Receta con alcohol, solo para mayores de 18 años. Beber con moderación. Si vas a manejar, no tomes.</div>' : '') +
          '<section class="panel" aria-labelledby="t-pasos"><h2 id="t-pasos">Paso a paso</h2><ol class="pasos">' +
            r.pasos.map(p => '<li><div>' + S.esc(p.t) +
              (p.min ? '<br><span class="paso-tiempo">⏱ ' + S.minutos(p.min) + '</span>' : '') +
              (p.tip ? '<div class="consejo">💡 ' + S.esc(p.tip) + '</div>' : '') + '</div></li>').join('') +
          '</ol></section>' +
          ((r.consejos.length || r.sustituciones.length || r.errores.length) ?
          '<section class="panel" aria-labelledby="t-tips"><h2 id="t-tips">Consejos para que salga bien</h2><div class="columnas-3">' +
            (r.consejos.length ? '<div><h3 class="mini-titulo">Consejos</h3><ul>' + r.consejos.map(x => '<li>' + S.esc(x) + '</li>').join('') + '</ul></div>' : '') +
            (r.sustituciones.length ? '<div><h3 class="mini-titulo">Podés reemplazar</h3><ul>' + r.sustituciones.map(x => '<li>' + S.esc(x) + '</li>').join('') + '</ul></div>' : '') +
            (r.errores.length ? '<div><h3 class="mini-titulo">Errores frecuentes</h3><ul>' + r.errores.map(x => '<li>' + S.esc(x) + '</li>').join('') + '</ul></div>' : '') +
          '</div></section>' : '') +
          ((r.conservacion || r.seguridad || r.tags.includes('sin-gluten')) ?
          '<section class="panel" aria-labelledby="t-cons"><h2 id="t-cons">Conservación y seguridad</h2>' +
            (r.conservacion ? '<p><strong>Conservación:</strong> ' + S.esc(r.conservacion) + '</p>' : '') +
            (r.seguridad ? '<div class="consejo consejo-alerta">⚠️ ' + S.esc(r.seguridad) + '</div>' : '') +
            (r.tags.includes('sin-gluten') ? '<p class="pequeno" style="margin-top:.8rem">Esta receta no lleva ingredientes con gluten, pero para celíacos hay que usar productos certificados sin TACC y evitar la contaminación cruzada en la cocina.</p>' : '') +
          '</section>' : '') +
          (r.externa ? panelFuente() : '') +
          '<section class="panel" id="notas-panel" aria-labelledby="t-notas"><h2 id="t-notas">Mis notas</h2>' +
            '<p class="pequeno">Tu valoración y tus notas quedan guardadas en este navegador.</p>' +
            '<div class="estrellas" role="radiogroup" aria-label="Tu valoración">' +
              [5, 4, 3, 2, 1].map(n => '<input type="radio" name="val" id="v' + n + '" value="' + n + '"><label for="v' + n + '" title="' + n + ' de 5">★</label>').join('') +
            '</div>' +
            '<div class="campo" style="margin-top:.8rem"><label for="nota-txt" class="visualmente-oculto">Notas</label><textarea id="nota-txt" placeholder="Ej.: la próxima vez, menos sal y 5 minutos más de horno."></textarea></div>' +
            '<button class="btn btn-primario btn-chico" id="guardar-nota" style="margin-top:.6rem">Guardar nota</button>' +
          '</section>' +
        '</div>' +
      '</div>' +
      '<section class="seccion" id="relacionadas" style="padding-top:0"><div class="seccion-titulo"><h2>También te puede gustar</h2><a href="' + cat.pagina + '">Ver más de ' + cat.nombre + ' →</a></div><div class="grilla" id="grilla-rel"></div></section>' +
      '</div>';

    if (r.externa) eventosFuente();
    // crédito de la foto
    const credito = () => {
      const c = S.qs('#credito-foto'); if (!c) return;
      if (r.externa && r.imagen) c.textContent = 'Foto: ' + r.fuente;
      else if (!r.imagen && S.Fotos && S.Fotos.de(r.id)) { const f = S.Fotos.de(r.id); c.innerHTML = 'Foto ilustrativa de <a href="' + S.esc(f.pagina) + '" target="_blank" rel="noopener noreferrer">Wikipedia</a>'; }
    };
    credito();
    if (S.Fotos) S.Fotos.cargar().then(() => { S.Fotos.aplicar(); credito(); }).catch(() => {});

    // ingredientes con ajuste de porciones
    const checks = new Set();
    function pintarIngredientes() {
      S.qs('#porc').textContent = porciones + ' ' + r.unidad + (r.porcionesEstimadas && porciones === r.porciones ? ' (aprox.)' : '');
      S.qs('#menos').disabled = porciones <= 1;
      let grupo = null, html = '';
      r.ingredientes.forEach((ing, i) => {
        if (ing.g && ing.g !== grupo) { grupo = ing.g; html += '<li class="grupo">' + S.esc(grupo) + '</li>'; }
        html += '<li><label><input type="checkbox" data-i="' + i + '"' + (checks.has(i) ? ' checked' : '') + '><span>' + S.textoIngrediente(ing, factor()) + '</span></label></li>';
      });
      S.qs('#ingredientes').innerHTML = html;
      S.qs('#ir-modo').href = 'modo-cocina.html?id=' + encodeURIComponent(r.id) + '&p=' + porciones;
    }
    S.qs('#ingredientes').addEventListener('change', e => { const i = Number(e.target.dataset.i); e.target.checked ? checks.add(i) : checks.delete(i); });
    S.qs('#menos').addEventListener('click', () => { if (porciones > 1) { porciones--; pintarIngredientes(); } });
    S.qs('#mas').addEventListener('click', () => { if (porciones < 100) { porciones++; pintarIngredientes(); } });
    pintarIngredientes();

    S.qs('#a-lista').addEventListener('click', () => { S.agregarALista(r, factor()); S.aviso('Ingredientes sumados a tu lista de compras'); });

    // notas
    const notas = S.store.get('notas', {});
    const mia = notas[r.id] || {};
    if (mia.val) S.qs('#v' + mia.val).checked = true;
    S.qs('#nota-txt').value = mia.texto || '';
    S.qs('#guardar-nota').addEventListener('click', () => {
      const n = S.store.get('notas', {});
      const v = S.qs('input[name="val"]:checked');
      n[r.id] = { val: v ? Number(v.value) : null, texto: S.qs('#nota-txt').value.trim(), fecha: Date.now() };
      S.store.set('notas', n); S.aviso('Nota guardada');
    });

    // relacionadas
    const resto = S.todas().filter(x => x.id !== r.id && x.cat === r.cat && (!x.alcohol || S.mayorDeEdad()));
    resto.sort((a, b) => (b.sub === r.sub) - (a.sub === r.sub) || (b.nivel === r.nivel) - (a.nivel === r.nivel));
    S.qs('#grilla-rel').innerHTML = resto.slice(0, 4).map(S.tarjeta).join('');
  }

  function panelFuente() {
    const url = S.urlSegura(r.fuenteUrl), video = S.urlSegura(r.video);
    const motor = r.motor === 'chrome' ? 'el traductor integrado de Chrome' : r.motor === 'mymemory' ? 'MyMemory' : '';
    return '<section class="panel" aria-labelledby="t-fuente"><h2 id="t-fuente">Sobre esta receta</h2>' +
      '<p>Receta tomada de <strong>' + S.esc(r.fuente) + '</strong>' + (r.credito ? ', con créditos de ' + S.esc(r.credito) : '') + '.' +
      (url ? ' <a href="' + S.esc(url) + '" target="_blank" rel="noopener noreferrer">Ver la receta original</a>.' : '') +
      (video ? ' <a href="' + S.esc(video) + '" target="_blank" rel="noopener noreferrer">Ver el video</a>.' : '') + '</p>' +
      (r.fuente === 'Spoonacular' ? '<p class="pequeno">Datos de <a href="https://spoonacular.com/food-api" target="_blank" rel="noopener noreferrer">spoonacular.com</a>.</p>' : '') +
      (r.pendiente ? '<div class="consejo consejo-alerta">No se pudo traducir esta receta ahora. Puede que se haya usado todo el cupo gratis de hoy o que no haya conexión. Probá con el traductor de Chrome o más tarde.</div>' :
        r.pasosEnEspanol ? '<p class="pequeno">Los pasos vienen en español desde la fuente; el resto se tradujo automáticamente' + (motor ? ' con ' + motor : '') + '.</p>' :
        '<p class="pequeno">Traducción automática' + (motor ? ' con ' + motor : '') + '. Revisá cantidades y temperaturas antes de cocinar.</p>') +
      (r.nivelEstimado ? '<p class="pequeno">La dificultad y el tiempo están estimados según la cantidad de ingredientes y pasos: la fuente no los indica.</p>' : '') +
      '<div style="display:flex;gap:.5rem;flex-wrap:wrap">' +
        ('Translator' in self ? '<button class="btn btn-chico btn-secundario" id="traducir-chrome" type="button">' + (r.pendiente ? 'Traducir con Chrome' : 'Volver a traducir con Chrome') + '</button>' : '') +
        '<button class="btn btn-chico btn-secundario" id="ver-original" type="button" aria-expanded="false" aria-controls="original">Ver el original en inglés</button>' +
      '</div>' +
      '<div id="original" hidden style="margin-top:1rem"><h3 class="mini-titulo">' + S.esc(r.tituloEn || '') + '</h3><ul>' +
        r.ingredientes.map(i => '<li>' + S.esc(i.original || i.nEn || i.n) + '</li>').join('') + '</ul><ol>' +
        r.pasos.map(p => '<li>' + S.esc(p.tEn || p.t) + '</li>').join('') + '</ol></div>' +
    '</section>';
  }
  function eventosFuente() {
    const b = S.qs('#ver-original');
    b.addEventListener('click', () => { const o = S.qs('#original'); o.hidden = !o.hidden; b.setAttribute('aria-expanded', !o.hidden); b.textContent = o.hidden ? 'Ver el original en inglés' : 'Ocultar el original'; });
    const c = S.qs('#traducir-chrome');
    if (c) c.addEventListener('click', async () => {
      c.disabled = true; c.textContent = 'Traduciendo…';
      const prev = S.store.get('perfil', {});
      S.store.set('perfil', Object.assign({}, prev, { traductor: 'chrome' }));
      try {
        const x = await S.Mundo.API.cargar(r.id, true);
        if (x && !x.pendiente) { location.reload(); return; }
        S.aviso('El traductor de Chrome no está disponible en este navegador');
      } catch (e) { S.aviso('No se pudo traducir ahora'); }
      finally { S.store.set('perfil', prev); }
      c.disabled = false; c.textContent = 'Traducir con Chrome';
    });
  }

  function arrancar() {
    if (!r) { noEncontrada(); return; }
    if (r.alcohol) {
    S.pedirEdad(mostrar, () => {
      main.innerHTML = '<div class="contenedor seccion"><div class="vacio"><div class="vacio-icono">🍃</div><h1>Esta receta es para mayores de 18</h1><p>Mirá las opciones sin alcohol de la sección de cócteles o las bebidas.</p><a class="btn btn-primario" href="cocteles.html?sinalcohol=1">Ver tragos sin alcohol</a> <a class="btn btn-secundario" href="bebidas.html">Ver bebidas</a></div></div>';
    });
  } else mostrar();
  }

  if (S.esExterna(idPedido) && (!r || r.pendiente) && S.Mundo) {
    main.innerHTML = '<div class="contenedor seccion"><div class="vacio" role="status"><div class="vacio-icono">🌍</div><p><strong>Trayendo la receta y traduciéndola al español…</strong></p><p class="pequeno">La primera vez puede tardar unos segundos.</p></div></div>';
    S.Mundo.API.cargar(idPedido).then(x => { if (x) r = S.prepararReceta(x); arrancar(); }).catch(e => {
      if (r) { arrancar(); return; }
      noEncontrada(e.sinClave ? 'Esta receta es de Spoonacular y necesita tu clave gratuita. Cargala en <a href="favoritos.html#perfil">Preferencias</a>.' : e.cupo ? 'Se usó todo el cupo gratis de Spoonacular de hoy. Se renueva cada día.' : 'No pudimos conectarnos con el servicio de recetas. Revisá tu conexión y probá de nuevo.');
    });
  } else arrancar();
});
