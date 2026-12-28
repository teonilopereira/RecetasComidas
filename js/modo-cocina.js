/* Modo de cocina paso a paso: modo-cocina.html?id=...&p=porciones */
document.addEventListener('DOMContentLoaded', () => {
  const S = window.Sabor;
  const main = S.qs('#principal');
  const idPedido = S.param('id') || '';
  let r = S.porId(idPedido);
  const noEncontrada = () => { main.innerHTML = '<div class="contenedor seccion"><div class="vacio"><div class="vacio-icono">🍽</div><h1>No encontramos esa receta</h1><a class="btn btn-primario" href="recetas.html">Elegir una receta</a></div></div>'; };

  function iniciar() {
    document.title = 'Cocinando: ' + r.titulo + ' · Sabor en Casa';
    let porciones = Number(S.param('p')) || r.porciones;
    const factor = () => porciones / r.porciones;
    const clave = 'progreso_' + r.id;
    const guardado = S.store.get(clave, {});
    const ingListos = new Set(guardado.ing || []);
    const pasosHechos = new Set(guardado.pasos || []);
    // pantalla 0 = preparar ingredientes, 1..n = pasos, n+1 = final
    const N = r.pasos.length;
    let actual = Math.min(guardado.actual || 0, N + 1);
    const timers = {}; // índice de paso -> { total, restante, corriendo, fin }

    main.innerHTML =
      '<div class="modo">' +
        '<div class="modo-barra"><div class="contenedor"><div style="flex:1;min-width:240px">' +
          '<h1>' + S.esc(r.titulo) + '</h1>' +
          '<div class="progreso" role="progressbar" aria-label="Progreso de la receta" aria-valuemin="0" aria-valuemax="100"><div id="barra"></div></div>' +
          '<div class="progreso-texto"><span id="paso-txt"></span><span id="pct-txt"></span></div>' +
        '</div><a class="btn btn-secundario btn-chico" href="receta.html?id=' + encodeURIComponent(r.id) + '">Ver receta completa</a></div></div>' +
        '<div class="modo-paso"><div class="contenedor" id="pantalla" aria-live="polite"></div></div>' +
        '<div class="timers-activos" id="timers-activos" aria-live="polite"></div>' +
        '<div class="modo-nav"><div class="contenedor">' +
          '<button class="btn btn-secundario" id="ant">← Anterior</button>' +
          '<div class="modo-puntos" id="puntos"></div>' +
          '<button class="btn btn-primario" id="sig">Siguiente →</button>' +
        '</div></div>' +
      '</div>';

    function guardar() { S.store.set(clave, { actual, ing: [...ingListos], pasos: [...pasosHechos] }); }

    function progreso() {
      const pct = Math.round((pasosHechos.size / N) * 100);
      S.qs('#barra').style.width = pct + '%';
      S.qs('.progreso').setAttribute('aria-valuenow', pct);
      S.qs('#pct-txt').textContent = pct + '% completado';
      S.qs('#paso-txt').textContent = actual === 0 ? 'Antes de empezar' : actual > N ? '¡Terminaste!' : 'Paso ' + actual + ' de ' + N;
      S.qs('#puntos').innerHTML = Array.from({ length: N + 2 }, (_, i) =>
        '<button type="button" data-ir="' + i + '" class="' + (i === actual ? 'actual ' : '') + (pasosHechos.has(i) ? 'hecho' : '') + '" aria-label="' + (i === 0 ? 'Ingredientes' : i > N ? 'Final' : 'Paso ' + i) + '"' + (i === actual ? ' aria-current="step"' : '') + '></button>').join('');
      S.qs('#ant').disabled = actual === 0;
      S.qs('#sig').textContent = actual === 0 ? 'Empezar →' : actual === N ? 'Terminar ✓' : actual > N ? 'Volver al inicio' : 'Siguiente →';
    }

    const fmt = s => { s = Math.max(0, Math.ceil(s)); const m = Math.floor(s / 60), x = s % 60; return (m >= 60 ? Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };

    function pantallaIngredientes() {
      let grupo = null, html = '';
      r.ingredientes.forEach((ing, i) => {
        if (ing.g && ing.g !== grupo) { grupo = ing.g; html += '<li class="grupo">' + S.esc(grupo) + '</li>'; }
        html += '<li><label><input type="checkbox" data-ing="' + i + '"' + (ingListos.has(i) ? ' checked' : '') + '><span>' + S.textoIngrediente(ing, factor()) + '</span></label></li>';
      });
      return '<div class="modo-tarjeta"><div class="modo-numero">Antes de empezar</div>' +
        '<p class="modo-texto">Prepará y medí todos los ingredientes. Marcá cada uno cuando lo tengas listo.</p>' +
        '<div class="modo-grilla"><div>' +
          '<div class="porciones-control" role="group" aria-label="Ajustar porciones"><button type="button" id="menos" aria-label="Menos porciones">−</button><output>' + porciones + ' ' + S.esc(r.unidad) + '</output><button type="button" id="mas" aria-label="Más porciones">+</button></div>' +
          '<ul class="lista-ing">' + html + '</ul></div>' +
          '<div class="panel" style="margin:0">' + (r.utensilios.length ? '<h3 class="mini-titulo">Vas a necesitar</h3><ul class="utensilios">' + r.utensilios.map(u => '<li>' + S.esc(u) + '</li>').join('') + '</ul>' : '<h3 class="mini-titulo">Antes de empezar</h3><p class="pequeno">Leé todos los pasos una vez y tené a mano lo que vas a usar.</p>') +
          (S.total(r) ? '<p class="pequeno" style="margin-top:1rem">Tiempo total estimado: <strong>' + S.minutos(S.total(r)) + '</strong>' + (r.reposo ? ', con ' + S.minutos(r.reposo) + ' de reposo o frío.' : '.') + '</p>' : '') + '</div>' +
        '</div></div>';
    }

    function pantallaPaso(i) {
      const p = r.pasos[i - 1];
      const t = timers[i];
      const min = p.min || 0;
      return '<div class="modo-tarjeta"><div class="modo-numero">Paso ' + i + ' de ' + N + (min ? ' · ⏱ ' + S.minutos(min) : '') + '</div>' +
        '<div class="modo-grilla"><div>' +
          '<p class="modo-texto">' + S.esc(p.t) + '</p>' +
          (p.tip ? '<div class="consejo">💡 ' + S.esc(p.tip) + '</div>' : '') +
          (i === N && r.seguridad ? '<div class="consejo consejo-alerta">⚠️ ' + S.esc(r.seguridad) + '</div>' : '') +
          '<label class="marcar"><input type="checkbox" id="hecho"' + (pasosHechos.has(i) ? ' checked' : '') + '> Paso completado</label>' +
        '</div>' +
        '<div class="temporizador' + (t && t.restante <= 0 ? ' terminado' : '') + '" id="timer">' +
          '<div class="modo-numero" style="color:var(--dorado)">Temporizador</div>' +
          '<div class="reloj" id="reloj">' + fmt(t ? t.restante : min * 60) + '</div>' +
          '<label for="t-min">Minutos <input type="number" id="t-min" min="0.5" max="1440" step="0.5" value="' + (t ? t.total / 60 : (min || 5)) + '"' + (t && t.corriendo ? ' disabled' : '') + '></label>' +
          '<div class="fila"><button class="btn btn-dorado" id="t-play">' + (t && t.corriendo ? '⏸ Pausar' : '▶ ' + (t && t.restante > 0 && t.restante < t.total ? 'Seguir' : 'Iniciar')) + '</button>' +
          '<button class="btn btn-secundario" style="color:var(--crema);border-color:var(--crema)" id="t-reset">↺</button></div>' +
        '</div></div></div>';
    }

    function pantallaFinal() {
      return '<div class="modo-tarjeta" style="text-align:center"><div style="font-size:4rem">🎉</div><h2>¡Listo! Terminaste ' + S.esc(r.titulo) + '</h2>' +
        '<p>Completaste ' + pasosHechos.size + ' de ' + N + ' pasos. ¡Que lo disfrutes!</p>' +
        (r.conservacion ? '<p class="pequeno"><strong>Para guardar:</strong> ' + S.esc(r.conservacion) + '</p>' : '') +
        '<div class="modal-botones"><a class="btn btn-primario" href="receta.html?id=' + encodeURIComponent(r.id) + '#notas-panel">Dejar una nota</a>' +
        '<button class="btn btn-secundario" id="reiniciar">Empezar de nuevo</button></div></div>';
    }

    function pintar() {
      const pan = S.qs('#pantalla');
      pan.innerHTML = actual === 0 ? pantallaIngredientes() : actual > N ? pantallaFinal() : pantallaPaso(actual);
      progreso(); guardar(); activos();
      window.scrollTo({ top: 0 });
    }

    function ir(i) { actual = Math.max(0, Math.min(N + 1, i)); pintar(); }

    S.qs('#ant').addEventListener('click', () => ir(actual - 1));
    S.qs('#sig').addEventListener('click', () => {
      if (actual > 0 && actual <= N) pasosHechos.add(actual);
      if (actual > N) ir(0); else ir(actual + 1);
    });
    S.qs('#puntos').addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if (b) ir(Number(b.dataset.ir)); });
    document.addEventListener('keydown', e => {
      if (e.target.matches('input, textarea, select')) return;
      if (e.key === 'ArrowRight') S.qs('#sig').click();
      if (e.key === 'ArrowLeft' && actual > 0) S.qs('#ant').click();
    });

    S.qs('#pantalla').addEventListener('change', e => {
      if (e.target.dataset.ing != null) { const i = Number(e.target.dataset.ing); e.target.checked ? ingListos.add(i) : ingListos.delete(i); guardar(); }
      if (e.target.id === 'hecho') { e.target.checked ? pasosHechos.add(actual) : pasosHechos.delete(actual); progreso(); guardar(); }
    });
    S.qs('#pantalla').addEventListener('click', e => {
      const id = e.target.id;
      if (id === 'menos' && porciones > 1) { porciones--; pintar(); }
      if (id === 'mas' && porciones < 100) { porciones++; pintar(); }
      if (id === 'reiniciar') { pasosHechos.clear(); ingListos.clear(); Object.keys(timers).forEach(k => delete timers[k]); ir(0); }
      if (id === 't-play') {
        let t = timers[actual];
        if (!t || t.restante <= 0) {
          const m = Number(S.qs('#t-min').value) || 1;
          t = timers[actual] = { total: m * 60, restante: m * 60, corriendo: false };
        }
        if (t.corriendo) { t.restante = (t.fin - Date.now()) / 1000; t.corriendo = false; }
        else { t.fin = Date.now() + t.restante * 1000; t.corriendo = true; desbloquearAudio(); }
        pintar();
      }
      if (id === 't-reset') { delete timers[actual]; pintar(); }
    });

    // temporizadores que siguen corriendo aunque cambies de paso
    function activos() {
      const c = S.qs('#timers-activos');
      c.innerHTML = Object.entries(timers).filter(([i, t]) => Number(i) !== actual && (t.corriendo || t.restante <= 0)).map(([i, t]) =>
        '<button type="button" data-ir="' + i + '" class="' + (t.restante <= 0 ? 'terminado' : '') + '">⏱ Paso ' + i + ': ' + (t.restante <= 0 ? '¡terminó!' : fmt(t.restante)) + '</button>').join('');
    }
    S.qs('#timers-activos').addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if (b) ir(Number(b.dataset.ir)); });

    let audio;
    function desbloquearAudio() { try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch (e) {} }
    function sonar() {
      if (!audio) return;
      [0, .35, .7].forEach(d => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(audio.destination);
        g.gain.setValueAtTime(.25, audio.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, audio.currentTime + d + .3);
        o.start(audio.currentTime + d); o.stop(audio.currentTime + d + .3);
      });
      if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
    }
    setInterval(() => {
      let cambio = false;
      Object.entries(timers).forEach(([i, t]) => {
        if (!t.corriendo) return;
        t.restante = (t.fin - Date.now()) / 1000;
        if (t.restante <= 0) { t.restante = 0; t.corriendo = false; cambio = true; sonar(); S.aviso('⏰ Terminó el tiempo del paso ' + i); }
        if (Number(i) === actual && S.qs('#reloj')) S.qs('#reloj').textContent = fmt(t.restante);
      });
      if (cambio) pintar(); else activos();
    }, 250);

    // mantener la pantalla encendida mientras se cocina, si el navegador lo permite
    let lock = null;
    async function pedirLock() { try { if ('wakeLock' in navigator) lock = await navigator.wakeLock.request('screen'); } catch (e) {} }
    pedirLock();
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pedirLock(); });

    S.registrarVista(r.id);
    pintar();
  }

  function arrancar() {
    if (!r) { noEncontrada(); return; }
    if (r.alcohol) S.pedirEdad(iniciar, () => { location.href = 'cocteles.html?sinalcohol=1'; });
    else iniciar();
  }
  if (S.esExterna(idPedido) && !r && S.Mundo) {
    main.innerHTML = '<div class="contenedor seccion"><div class="vacio" role="status"><p><strong>Trayendo la receta…</strong></p></div></div>';
    S.Mundo.API.cargar(idPedido).then(x => { if (x) r = S.prepararReceta(x); arrancar(); }).catch(noEncontrada);
  } else arrancar();
});
