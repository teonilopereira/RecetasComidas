/* Panel de recetas (uso personal, guarda en este navegador) */
document.addEventListener('DOMContentLoaded', () => {
  const S = window.Sabor;
  const UNIDADES = ['g', 'kg', 'ml', 'l', 'cda', 'cdita', 'taza', 'tazas', 'pizca', 'cm', 'u'];
  const propias = () => S.store.get('propias', []);
  const ajustes = () => S.store.get('ajustes', {});

  /* ---------- resumen ---------- */
  function resumen() {
    const t = S.todas(true);
    const vistas = S.store.get('vistas', {});
    S.qs('#m-total').textContent = t.length;
    S.qs('#m-propias').textContent = t.filter(r => r.origen !== 'base').length;
    S.qs('#m-ocultas').textContent = t.filter(r => r.oculta).length;
    S.qs('#m-favs').textContent = S.favs.lista().length;
    const top = Object.entries(vistas).map(([id, n]) => ({ r: S.porId(id), n })).filter(x => x.r).sort((a, b) => b.n - a.n).slice(0, 6);
    const max = top.length ? top[0].n : 1;
    S.qs('#top').innerHTML = top.length ? top.map(x => '<div class="barra-dato"><span>' + S.esc(x.r.titulo) + '</span><div class="b"><div style="width:' + (x.n / max * 100) + '%"></div></div><span>' + x.n + '</span></div>').join('')
      : '<p class="pequeno">Todavía no hay visitas registradas en este navegador.</p>';
    const porCat = Object.entries(S.CATS).map(([k, c]) => ({ c, n: t.filter(r => r.cat === k).length }));
    const mx = Math.max(...porCat.map(x => x.n), 1);
    S.qs('#por-cat').innerHTML = porCat.map(x => '<div class="barra-dato"><span>' + x.c.emoji + ' ' + x.c.nombre + '</span><div class="b"><div style="width:' + (x.n / mx * 100) + '%;background:var(--verde)"></div></div><span>' + x.n + '</span></div>').join('');
  }

  /* ---------- tabla ---------- */
  function tabla() {
    const q = S.norm(S.qs('#buscar-admin').value);
    const cat = S.qs('#cat-admin').value;
    const t = S.todas(true).filter(r => (!cat || r.cat === cat) && (!q || S.norm(r.titulo).includes(q))).sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
    S.qs('#tabla-recetas').innerHTML = t.map(r =>
      '<tr class="' + (r.oculta ? 'oculta' : '') + '">' +
      '<td>' + S.esc(r.emoji || '') + ' <a href="receta.html?id=' + encodeURIComponent(r.id) + '">' + S.esc(r.titulo) + '</a><br><span class="pequeno">' +
        (r.origen === 'base' ? 'Receta de base' : r.origen === 'editada' ? 'De base, editada por vos' : 'Creada por vos') + '</span></td>' +
      '<td>' + S.CATS[r.cat].nombre + '<br><span class="pequeno">' + S.esc(r.sub) + '</span></td>' +
      '<td><span class="chip chip-' + r.nivel + '">' + S.NIVELES[r.nivel].nombre + '</span></td>' +
      '<td>' + (r.oculta ? 'Despublicada' : 'Publicada') + (r.destacada ? '<br><span class="pequeno">★ Destacada</span>' : '') + '</td>' +
      '<td><div class="acciones">' +
        '<button class="btn btn-chico btn-secundario" data-acc="editar" data-id="' + S.esc(r.id) + '">Editar</button>' +
        '<button class="btn btn-chico btn-secundario" data-acc="publicar" data-id="' + S.esc(r.id) + '">' + (r.oculta ? 'Publicar' : 'Despublicar') + '</button>' +
        '<button class="btn btn-chico btn-secundario" data-acc="destacar" data-id="' + S.esc(r.id) + '">' + (r.destacada ? 'Quitar destacado' : 'Destacar') + '</button>' +
        (r.origen === 'propia' ? '<button class="btn btn-chico btn-peligro" data-acc="borrar" data-id="' + S.esc(r.id) + '">Eliminar</button>' : '') +
        (r.origen === 'editada' ? '<button class="btn btn-chico btn-peligro" data-acc="restaurar" data-id="' + S.esc(r.id) + '">Volver al original</button>' : '') +
      '</div></td></tr>').join('');
  }
  S.qs('#buscar-admin').addEventListener('input', tabla);
  S.qs('#cat-admin').addEventListener('change', tabla);
  S.qs('#tabla-recetas').addEventListener('click', e => {
    const b = e.target.closest('[data-acc]'); if (!b) return;
    const id = b.dataset.id, a = ajustes();
    const r = S.porId(id);
    if (b.dataset.acc === 'editar') return cargarFormulario(id);
    if (b.dataset.acc === 'publicar') { a[id] = Object.assign({}, a[id], { oculta: !r.oculta }); S.store.set('ajustes', a); }
    if (b.dataset.acc === 'destacar') { a[id] = Object.assign({}, a[id], { destacada: !r.destacada }); S.store.set('ajustes', a); }
    if (b.dataset.acc === 'borrar') { if (!confirm('¿Eliminar “' + r.titulo + '”? No se puede deshacer.')) return; S.store.set('propias', propias().filter(x => x.id !== id)); }
    if (b.dataset.acc === 'restaurar') { if (!confirm('¿Descartar tus cambios y volver a la receta original?')) return; S.store.set('propias', propias().filter(x => x.id !== id)); }
    tabla(); resumen(); S.aviso('Cambios guardados');
  });

  /* ---------- formulario ---------- */
  const f = S.qs('#form-receta');
  S.qs('#r-cat').innerHTML = Object.entries(S.CATS).map(([k, c]) => '<option value="' + k + '">' + c.nombre + '</option>').join('');
  S.qs('#r-nivel').innerHTML = Object.entries(S.NIVELES).map(([k, n]) => '<option value="' + k + '">' + n.nombre + '</option>').join('');
  S.qs('#subs-lista').innerHTML = [...new Set(S.todas(true).map(r => r.sub))].map(s => '<option value="' + S.esc(s) + '">').join('');
  S.qs('#r-tags').innerHTML = Object.entries(S.TAGS).map(([k, t]) => '<label class="opcion"><input type="checkbox" name="tags" value="' + k + '"><span>' + t + '</span></label>').join('');
  S.qs('#r-ocasion').innerHTML = Object.entries(S.OCASIONES).map(([k, t]) => '<label class="opcion"><input type="checkbox" name="ocasion" value="' + k + '"><span>' + t + '</span></label>').join('');

  const slug = t => S.norm(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'receta';

  function ingATexto(r) {
    let g = null;
    return r.ingredientes.map(i => {
      let pre = '';
      if (i.g && i.g !== g) { g = i.g; pre = '## ' + g + '\n'; }
      const c = i.c == null ? '' : String(i.c).replace('.', ',') + ' ';
      return pre + c + (i.u ? i.u + ' ' : '') + i.n + (i.nota ? ' - ' + i.nota : '');
    }).join('\n');
  }
  function textoAIng(txt) {
    const res = [];
    txt.split('\n').map(l => l.trim()).filter(Boolean).forEach(l => {
      if (l.startsWith('##')) { res.push(l.replace(/^#+\s*/, '')); return; }
      let nota = '';
      const sep = l.lastIndexOf(' - ');
      if (sep > 0) { nota = l.slice(sep + 3).trim(); l = l.slice(0, sep).trim(); }
      const m = l.match(/^(\d+(?:[.,]\d+)?|\d+\/\d+)\s+(.*)$/);
      let c = null, u = '', n = l;
      if (m) {
        c = m[1].includes('/') ? m[1].split('/').reduce((a, b) => a / b) : Number(m[1].replace(',', '.'));
        n = m[2];
        const p = n.split(/\s+/);
        if (UNIDADES.includes(p[0].toLowerCase())) { u = p.shift().toLowerCase(); if (u === 'u') u = ''; n = p.join(' '); }
        if (n.startsWith('de ')) n = n.slice(3);
      }
      res.push([c, u, n, nota]);
    });
    return res;
  }
  const pasosATexto = r => r.pasos.map(p => p.t + (p.min || p.tip ? ' | ' + (p.min || '') : '') + (p.tip ? ' | ' + p.tip : '')).join('\n');
  const textoAPasos = txt => txt.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const [t, m, tip] = l.split('|').map(x => (x || '').trim());
    return [t, m ? Number(m.replace(',', '.')) || null : null, tip || ''];
  });
  const lineas = txt => txt.split('\n').map(l => l.trim()).filter(Boolean);

  function cargarFormulario(id) {
    f.reset(); S.qsa('.con-error', f).forEach(c => c.classList.remove('con-error'));
    const r = id ? S.porId(id) : null;
    S.qs('#t-form').textContent = r ? 'Editar: ' + r.titulo : 'Nueva receta';
    S.qs('#r-id').value = r ? r.id : '';
    if (r) {
      S.qs('#r-titulo').value = r.titulo; S.qs('#r-emoji').value = r.emoji || ''; S.qs('#r-desc').value = r.desc || '';
      S.qs('#r-cat').value = r.cat; S.qs('#r-sub').value = r.sub; S.qs('#r-nivel').value = r.nivel;
      S.qs('#r-prep').value = r.prep || 0; S.qs('#r-coccion').value = r.coccion || 0; S.qs('#r-reposo').value = r.reposo || 0;
      S.qs('#r-porciones').value = r.porciones; S.qs('#r-unidad').value = r.unidad || 'porciones'; S.qs('#r-imagen').value = r.imagen || '';
      S.qs('#r-alcohol').checked = !!r.alcohol;
      S.qsa('input[name=tags]', f).forEach(i => i.checked = r.tags.includes(i.value));
      S.qsa('input[name=ocasion]', f).forEach(i => i.checked = r.ocasion.includes(i.value));
      S.qs('#r-ing').value = ingATexto(r); S.qs('#r-pasos').value = pasosATexto(r);
      S.qs('#r-uten').value = r.utensilios.join('\n'); S.qs('#r-consejos').value = r.consejos.join('\n');
      S.qs('#r-sust').value = r.sustituciones.join('\n'); S.qs('#r-errores').value = r.errores.join('\n');
      S.qs('#r-cons').value = r.conservacion || ''; S.qs('#r-seg').value = r.seguridad || '';
    }
    S.qs('#editor').hidden = false;
    S.qs('#editor').scrollIntoView({ behavior: 'smooth' });
    S.qs('#r-titulo').focus({ preventScroll: true });
  }
  S.qs('#nueva').addEventListener('click', () => cargarFormulario(null));
  S.qs('#cancelar').addEventListener('click', () => { S.qs('#editor').hidden = true; });

  f.addEventListener('submit', e => {
    e.preventDefault();
    const req = [['#r-titulo', v => v.length >= 3], ['#r-sub', v => v.length >= 2], ['#r-porciones', v => Number(v) >= 1], ['#r-ing', v => lineas(v).length >= 1], ['#r-pasos', v => lineas(v).length >= 1]];
    let ok = true;
    req.forEach(([sel, test]) => { const el = S.qs(sel); const bien = test(el.value.trim()); el.closest('.campo').classList.toggle('con-error', !bien); if (!bien) ok = false; });
    if (!ok) { S.qs('.con-error input, .con-error textarea', f).focus(); return; }

    const idPrevio = S.qs('#r-id').value;
    let id = idPrevio || slug(S.qs('#r-titulo').value);
    if (!idPrevio) { let n = 2; const base = id; while (S.porId(id)) id = base + '-' + n++; }
    const receta = {
      id, titulo: S.qs('#r-titulo').value.trim(), emoji: S.qs('#r-emoji').value.trim() || S.CATS[S.qs('#r-cat').value].emoji,
      desc: S.qs('#r-desc').value.trim(), cat: S.qs('#r-cat').value, sub: S.qs('#r-sub').value.trim(), nivel: S.qs('#r-nivel').value,
      prep: Number(S.qs('#r-prep').value) || 0, coccion: Number(S.qs('#r-coccion').value) || 0, reposo: Number(S.qs('#r-reposo').value) || 0,
      porciones: Number(S.qs('#r-porciones').value), unidad: S.qs('#r-unidad').value.trim() || 'porciones',
      imagen: S.qs('#r-imagen').value.trim() || undefined,
      alcohol: S.qs('#r-cat').value === 'cocteles' && S.qs('#r-alcohol').checked,
      tags: S.qsa('input[name=tags]:checked', f).map(i => i.value), ocasion: S.qsa('input[name=ocasion]:checked', f).map(i => i.value),
      i: textoAIng(S.qs('#r-ing').value), pasos: textoAPasos(S.qs('#r-pasos').value),
      utensilios: lineas(S.qs('#r-uten').value), consejos: lineas(S.qs('#r-consejos').value),
      sustituciones: lineas(S.qs('#r-sust').value), errores: lineas(S.qs('#r-errores').value),
      conservacion: S.qs('#r-cons').value.trim(), seguridad: S.qs('#r-seg').value.trim(),
      nueva: !idPrevio, creada: Date.now()
    };
    const ex = S.porId(id);
    if (ex && ex.destacada) receta.destacada = true;
    const l = propias().filter(x => x.id !== id); l.push(receta); S.store.set('propias', l);
    S.qs('#editor').hidden = true; tabla(); resumen();
    S.aviso('Receta guardada');
  });

  /* ---------- copia de seguridad ---------- */
  S.qs('#exportar').addEventListener('click', () => {
    const datos = { version: 1, propias: propias(), ajustes: ajustes() };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' }));
    a.download = 'sabor-en-casa-recetas.json'; a.click();
  });
  S.qs('#importar').addEventListener('change', e => {
    const file = e.target.files[0]; if (!file) return;
    file.text().then(t => {
      const d = JSON.parse(t);
      if (!Array.isArray(d.propias)) throw new Error('formato');
      const mapa = new Map(propias().map(r => [r.id, r]));
      d.propias.forEach(r => { if (r && r.id && r.titulo && S.CATS[r.cat]) mapa.set(String(r.id), r); });
      S.store.set('propias', [...mapa.values()]);
      S.store.set('ajustes', Object.assign(ajustes(), d.ajustes || {}));
      tabla(); resumen(); S.aviso('Recetas importadas');
    }).catch(() => S.aviso('El archivo no tiene el formato esperado'));
    e.target.value = '';
  });

  resumen(); tabla();
});
