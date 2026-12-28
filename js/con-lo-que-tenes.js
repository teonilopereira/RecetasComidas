/* Cociná con lo que tenés */
document.addEventListener('DOMContentLoaded', () => {
  const S = window.Sabor;
  const BASICOS = ['sal', 'pimienta', 'aceite', 'agua', 'azucar', 'hielo'];
  let mios = S.store.get('heladera', []);
  const recetas = () => S.todas().filter(r => !r.alcohol || S.mayorDeEdad());

  const SUGERIDOS = ['huevos', 'papas', 'cebolla', 'tomate', 'harina', 'leche', 'manteca', 'limón', 'pollo', 'carne picada', 'queso', 'ajo', 'banana', 'dulce de leche', 'chocolate', 'arroz'];

  // ¿el ingrediente de la receta lo cubre algo que tengo?
  function lo(ingNombre) {
    const n = S.norm(ingNombre);
    return mios.some(m => {
      const x = S.norm(m);
      const raiz = x.length > 4 ? x.replace(/(es|s)$/, '') : x;
      return n.includes(raiz);
    });
  }
  const esBasico = n => BASICOS.some(b => S.norm(n).split(/[\s,]+/).includes(b) || S.norm(n).startsWith(b + ' '));

  function pintarFichas() {
    S.qs('#fichas').innerHTML = mios.length ? mios.map((m, i) =>
      '<span class="ficha-ing">' + S.esc(m) + '<button type="button" data-q="' + i + '" aria-label="Quitar ' + S.esc(m) + '">×</button></span>').join('') :
      '<span class="pequeno">Todavía no sumaste ingredientes.</span>';
    S.qs('#sugeridos').innerHTML = SUGERIDOS.filter(s => !mios.some(m => S.norm(m) === S.norm(s)))
      .map(s => '<button type="button" data-s="' + S.esc(s) + '">+ ' + S.esc(s) + '</button>').join('');
    S.store.set('heladera', mios);
  }

  function buscar() {
    pintarFichas();
    const asumir = S.qs('#basicos').checked;
    const todo = [], faltan = [];
    if (mios.length) {
      recetas().forEach(r => {
        const necesarios = r.ingredientes.filter(i => !i.opcional && !(asumir && esBasico(i.n)));
        const tengo = necesarios.filter(i => lo(i.n));
        if (!tengo.length) return;
        const falta = necesarios.filter(i => !lo(i.n));
        const item = { r, tengo, falta, pct: tengo.length / (necesarios.length || 1) };
        (falta.length ? faltan : todo).push(item);
      });
    }
    faltan.sort((a, b) => a.falta.length - b.falta.length || b.pct - a.pct);
    todo.sort((a, b) => b.tengo.length - a.tengo.length);

    const bloque = it => '<div>' + S.tarjeta(it.r) + '<p class="coincidencia">' +
      (it.falta.length ? '<span class="ok">Tenés ' + it.tengo.length + ' de ' + (it.tengo.length + it.falta.length) + '.</span> <span class="falta">Te falta: ' + it.falta.map(i => S.esc(i.n)).join(', ') + '</span>'
        : '<span class="ok">✓ Tenés todo lo necesario</span>') + '</p></div>';

    S.qs('#res-todo').innerHTML = todo.length ? todo.map(bloque).join('') : '<p class="pequeno" style="grid-column:1/-1">' + (mios.length ? 'Ninguna receta se completa solo con eso. Mirá abajo las que necesitan pocas compras.' : 'Sumá ingredientes para ver qué podés cocinar.') + '</p>';
    S.qs('#res-faltan').innerHTML = faltan.slice(0, 12).map(bloque).join('') || '<p class="pequeno" style="grid-column:1/-1">Sin resultados por ahora.</p>';
    S.qs('#cant-todo').textContent = todo.length;
    S.qs('#cant-faltan').textContent = faltan.length;
    mundo();
  }

  /* recetas del mundo con esos ingredientes (Spoonacular si hay clave, si no TheMealDB) */
  let tMundo, nMundo = 0;
  function mundo() {
    const caja = S.qs('#res-mundo'), nota = S.qs('#nota-mundo');
    if (!caja || !S.Mundo) return;
    clearTimeout(tMundo);
    if (!mios.length) { caja.innerHTML = ''; nota.textContent = 'Sumá ingredientes para buscar también en recetas del mundo.'; return; }
    nota.textContent = 'Buscando…';
    tMundo = setTimeout(async () => {
      const n = ++nMundo;
      try {
        const r = await S.Mundo.API.conIngredientes(mios.slice());
        if (n !== nMundo) return;
        nota.textContent = r.fuente === 'Spoonacular' ? 'Desde Spoonacular, ordenadas por las que menos compras necesitan.' :
          'Desde TheMealDB, que busca por un ingrediente principal por vez: recetas con ' + r.ingrediente + '. Con una clave de Spoonacular en Preferencias se combinan todos tus ingredientes.';
        caja.innerHTML = r.items.map(S.Mundo.tarjetaExterna).join('') || '<p class="pequeno" style="grid-column:1/-1">No hay resultados para esos ingredientes.</p>';
        await S.Mundo.API.traducirTitulos(r.items);
        if (n === nMundo) caja.innerHTML = r.items.map(S.Mundo.tarjetaExterna).join('');
      } catch (e) {
        if (n === nMundo) nota.textContent = e.cupo ? 'Se usó el cupo gratis de Spoonacular de hoy.' : e.clave ? 'Spoonacular no aceptó la clave: revisala en Preferencias.' : 'No pudimos conectarnos con las recetas del mundo.';
      }
    }, 700);
  }

  function sumar(txt) {
    txt.split(',').map(t => t.trim()).filter(Boolean).forEach(t => { if (!mios.some(m => S.norm(m) === S.norm(t))) mios.push(t); });
    buscar();
  }
  S.qs('#form-ing').addEventListener('submit', e => { e.preventDefault(); const i = S.qs('#ing'); sumar(i.value); i.value = ''; i.focus(); });
  S.qs('#fichas').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) { mios.splice(Number(b.dataset.q), 1); buscar(); } });
  S.qs('#sugeridos').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) sumar(b.dataset.s); });
  S.qs('#basicos').addEventListener('change', buscar);
  S.qs('#vaciar').addEventListener('click', () => { mios = []; buscar(); });
  buscar();
});
