/* Contacto y sugerencias: al ser de uso personal, los mensajes quedan guardados en este navegador */
document.addEventListener('DOMContentLoaded', () => {
  const S = window.Sabor;
  const f = S.qs('#form-contacto');
  S.qs('#c-receta').innerHTML = '<option value="">Ninguna en particular</option>' + S.todas().map(r => '<option value="' + S.esc(r.id) + '">' + S.esc(r.titulo) + '</option>').join('');
  const pre = S.param('receta'); if (pre) S.qs('#c-receta').value = pre;

  const reglas = {
    'c-nombre': v => v.length >= 2,
    'c-email': v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    'c-mensaje': v => v.length >= 10
  };
  function validar(id) {
    const el = S.qs('#' + id); const ok = reglas[id](el.value.trim());
    el.closest('.campo').classList.toggle('con-error', !ok); el.setAttribute('aria-invalid', !ok);
    return ok;
  }
  Object.keys(reglas).forEach(id => S.qs('#' + id).addEventListener('blur', () => validar(id)));

  function pintar() {
    const m = S.store.get('mensajes', []);
    S.qs('#guardados').innerHTML = m.length ? m.map((x, i) => {
      const r = x.receta ? S.porId(x.receta) : null;
      return '<li class="panel" style="margin-bottom:.8rem"><div style="display:flex;justify-content:space-between;gap:1rem"><strong>' + S.esc(x.tipo) + (r ? ' · ' + S.esc(r.titulo) : '') + '</strong>' +
        '<button class="quitar" data-i="' + i + '" aria-label="Borrar mensaje">×</button></div>' +
        '<p style="margin:.4rem 0">' + S.esc(x.mensaje) + '</p><span class="pequeno">' + S.esc(x.nombre) + ' · ' + new Date(x.fecha).toLocaleString('es-AR') + '</span></li>';
    }).join('') : '<li class="pequeno">Todavía no hay mensajes guardados.</li>';
  }
  S.qs('#guardados').addEventListener('click', e => {
    const b = e.target.closest('[data-i]'); if (!b) return;
    const m = S.store.get('mensajes', []); m.splice(Number(b.dataset.i), 1); S.store.set('mensajes', m); pintar();
  });

  f.addEventListener('submit', e => {
    e.preventDefault();
    if (S.qs('#c-web').value) return; // campo trampa contra envíos automáticos
    const ok = Object.keys(reglas).map(validar).every(Boolean);
    if (!ok) { S.qs('.con-error input, .con-error textarea', f).focus(); return; }
    const m = S.store.get('mensajes', []);
    m.unshift({ nombre: S.qs('#c-nombre').value.trim(), email: S.qs('#c-email').value.trim(), tipo: S.qs('#c-tipo').value, receta: S.qs('#c-receta').value, mensaje: S.qs('#c-mensaje').value.trim(), fecha: Date.now() });
    S.store.set('mensajes', m);
    f.reset(); pintar(); S.aviso('Mensaje guardado');
  });
  pintar();
});
