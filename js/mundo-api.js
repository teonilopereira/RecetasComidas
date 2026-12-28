/*
  Sabor en Casa · recetas del mundo
  ----------------------------------
  Trae recetas de TheMealDB, TheCocktailDB y Spoonacular, las pasa al formato del sitio
  y las traduce al español.

  Traducción (gratis):
   1. Traductor integrado de Chrome (funciona en tu equipo, sin límite). Chrome 138 o posterior.
   2. Si no está, MyMemory (api.mymemory.translated.net), sin cuenta, con un límite diario
      aproximado de 5000 caracteres por conexión.
   Todo lo traducido queda guardado en el navegador para no volver a gastar el cupo.

  Spoonacular necesita una clave personal gratuita: se carga en Preferencias y queda
  guardada solo en este navegador. Nunca la pongas en el código: el repositorio es público.
*/
(function () {
  'use strict';
  const S = window.Sabor;
  const MEALDB = 'https://www.themealdb.com/api/json/v1/1/';
  const COCKTAILDB = 'https://www.thecocktaildb.com/api/json/v1/1/';
  const SPOON = 'https://api.spoonacular.com/';
  const MYMEMORY = 'https://api.mymemory.translated.net/get';

  /* ================= diccionarios fijos (no gastan cupo de traducción) ================= */
  const DIC = {
    // ingredientes frecuentes
    'chicken': 'pollo', 'chicken breast': 'pechuga de pollo', 'chicken breasts': 'pechugas de pollo', 'chicken thighs': 'muslos de pollo', 'chicken stock': 'caldo de pollo',
    'beef': 'carne vacuna', 'minced beef': 'carne picada', 'ground beef': 'carne picada', 'beef stock': 'caldo de carne', 'pork': 'cerdo', 'bacon': 'panceta', 'lamb': 'cordero', 'sausages': 'salchichas',
    'salmon': 'salmón', 'tuna': 'atún', 'prawns': 'langostinos', 'shrimp': 'camarones', 'white fish': 'pescado blanco', 'cod': 'bacalao',
    'egg': 'huevo', 'eggs': 'huevos', 'egg yolks': 'yemas', 'egg white': 'clara', 'egg whites': 'claras',
    'milk': 'leche', 'butter': 'manteca', 'unsalted butter': 'manteca sin sal', 'cream': 'crema', 'double cream': 'crema de leche', 'heavy cream': 'crema de leche', 'sour cream': 'crema ácida', 'yogurt': 'yogur', 'greek yogurt': 'yogur griego',
    'cheese': 'queso', 'parmesan': 'queso parmesano', 'parmesan cheese': 'queso parmesano', 'mozzarella': 'muzzarella', 'cheddar cheese': 'queso cheddar', 'cream cheese': 'queso crema', 'feta': 'queso feta',
    'flour': 'harina', 'plain flour': 'harina común', 'all-purpose flour': 'harina común', 'self-raising flour': 'harina leudante', 'bread': 'pan', 'breadcrumbs': 'pan rallado', 'rice': 'arroz', 'basmati rice': 'arroz basmati', 'pasta': 'pasta', 'spaghetti': 'spaghetti', 'noodles': 'fideos',
    'sugar': 'azúcar', 'caster sugar': 'azúcar fina', 'brown sugar': 'azúcar mascabo', 'icing sugar': 'azúcar impalpable', 'powdered sugar': 'azúcar impalpable', 'honey': 'miel', 'salt': 'sal', 'black pepper': 'pimienta negra', 'pepper': 'pimienta', 'sea salt': 'sal marina',
    'olive oil': 'aceite de oliva', 'vegetable oil': 'aceite vegetal', 'oil': 'aceite', 'sunflower oil': 'aceite de girasol', 'vinegar': 'vinagre', 'soy sauce': 'salsa de soja', 'water': 'agua', 'ice': 'hielo',
    'onion': 'cebolla', 'onions': 'cebollas', 'red onion': 'cebolla morada', 'spring onions': 'cebollas de verdeo', 'garlic': 'ajo', 'garlic clove': 'diente de ajo', 'garlic cloves': 'dientes de ajo', 'ginger': 'jengibre',
    'tomato': 'tomate', 'tomatoes': 'tomates', 'chopped tomatoes': 'tomates en cubos', 'tomato puree': 'puré de tomate', 'tomato paste': 'extracto de tomate', 'potato': 'papa', 'potatoes': 'papas', 'carrot': 'zanahoria', 'carrots': 'zanahorias',
    'celery': 'apio', 'mushrooms': 'hongos', 'spinach': 'espinaca', 'lettuce': 'lechuga', 'cucumber': 'pepino', 'red pepper': 'morrón rojo', 'green pepper': 'morrón verde', 'zucchini': 'zucchini', 'courgettes': 'zucchinis', 'aubergine': 'berenjena', 'eggplant': 'berenjena', 'peas': 'arvejas', 'sweetcorn': 'choclo', 'corn': 'choclo', 'chickpeas': 'garbanzos', 'lentils': 'lentejas', 'beans': 'porotos', 'avocado': 'palta', 'pumpkin': 'zapallo', 'cabbage': 'repollo', 'broccoli': 'brócoli',
    'lemon': 'limón', 'lemons': 'limones', 'lemon juice': 'jugo de limón', 'lime': 'lima', 'lime juice': 'jugo de lima', 'orange': 'naranja', 'orange juice': 'jugo de naranja', 'apple': 'manzana', 'apples': 'manzanas', 'banana': 'banana', 'bananas': 'bananas', 'strawberries': 'frutillas', 'raspberries': 'frambuesas', 'blueberries': 'arándanos', 'pineapple': 'ananá', 'pineapple juice': 'jugo de ananá', 'coconut milk': 'leche de coco', 'mango': 'mango',
    'parsley': 'perejil', 'basil': 'albahaca', 'coriander': 'cilantro', 'cilantro': 'cilantro', 'mint': 'menta', 'thyme': 'tomillo', 'rosemary': 'romero', 'oregano': 'orégano', 'bay leaf': 'laurel', 'bay leaves': 'hojas de laurel', 'dill': 'eneldo',
    'cumin': 'comino', 'paprika': 'pimentón', 'cinnamon': 'canela', 'nutmeg': 'nuez moscada', 'chilli powder': 'ají molido', 'chili powder': 'ají molido', 'curry powder': 'curry en polvo', 'turmeric': 'cúrcuma', 'vanilla extract': 'esencia de vainilla', 'baking powder': 'polvo de hornear', 'bicarbonate of soda': 'bicarbonato de sodio', 'baking soda': 'bicarbonato de sodio', 'yeast': 'levadura', 'cocoa': 'cacao', 'cocoa powder': 'cacao en polvo', 'dark chocolate': 'chocolate amargo', 'chocolate': 'chocolate', 'walnuts': 'nueces', 'almonds': 'almendras', 'peanuts': 'maníes', 'raisins': 'pasas de uva',
    // bebidas y tragos
    'vodka': 'vodka', 'gin': 'gin', 'rum': 'ron', 'light rum': 'ron blanco', 'white rum': 'ron blanco', 'dark rum': 'ron oscuro', 'tequila': 'tequila', 'whiskey': 'whisky', 'whisky': 'whisky', 'bourbon': 'bourbon', 'scotch': 'whisky escocés', 'brandy': 'brandy', 'triple sec': 'triple sec', 'sweet vermouth': 'vermut rosso', 'dry vermouth': 'vermut seco', 'campari': 'bitter rojo', 'champagne': 'champaña', 'prosecco': 'prosecco', 'red wine': 'vino tinto', 'white wine': 'vino blanco', 'beer': 'cerveza', 'cachaca': 'cachaça',
    'sugar syrup': 'almíbar simple', 'simple syrup': 'almíbar simple', 'grenadine': 'granadina', 'soda water': 'soda', 'carbonated water': 'agua con gas', 'club soda': 'soda', 'tonic water': 'agua tónica', 'ginger ale': 'ginger ale', 'cola': 'bebida cola', 'coca-cola': 'bebida cola', 'cranberry juice': 'jugo de arándanos', 'apple juice': 'jugo de manzana', 'coffee': 'café', 'espresso': 'café espresso', 'tea': 'té', 'bitters': 'amargo', 'angostura bitters': 'amargo de angostura', 'cherry': 'cereza', 'maraschino cherry': 'cereza al marrasquino', 'egg white ': 'clara', 'nutella': 'crema de avellanas'
  };
  const CATEGORIAS = { Beef: 'Carnes', Chicken: 'Pollo', Dessert: 'Postres', Lamb: 'Cordero', Miscellaneous: 'Varios', Pasta: 'Pastas', Pork: 'Cerdo', Seafood: 'Pescados y mariscos', Side: 'Guarniciones', Starter: 'Entradas y aperitivos', Vegan: 'Veganas', Vegetarian: 'Vegetarianas', Breakfast: 'Desayunos', Goat: 'Cabrito' };
  const COCINAS = { American: 'estadounidense', British: 'británica', Canadian: 'canadiense', Chinese: 'china', Croatian: 'croata', Dutch: 'neerlandesa', Egyptian: 'egipcia', Filipino: 'filipina', French: 'francesa', Greek: 'griega', Indian: 'india', Irish: 'irlandesa', Italian: 'italiana', Jamaican: 'jamaiquina', Japanese: 'japonesa', Kenyan: 'keniana', Malaysian: 'malaya', Mexican: 'mexicana', Moroccan: 'marroquí', Polish: 'polaca', Portuguese: 'portuguesa', Russian: 'rusa', Spanish: 'española', Thai: 'tailandesa', Tunisian: 'tunecina', Turkish: 'turca', Ukrainian: 'ucraniana', Vietnamese: 'vietnamita', Argentinian: 'argentina', Australian: 'australiana', Algerian: 'argelina', Norwegian: 'noruega', Saudi: 'saudí', Slovakian: 'eslovaca', Syrian: 'siria', Uruguayan: 'uruguaya', Venezulan: 'venezolana', Venezuelan: 'venezolana' };
  const TRAGOS = { 'Ordinary Drink': 'Tragos clásicos', 'Cocktail': 'Cócteles clásicos', 'Shake': 'Batidos', 'Other / Unknown': 'Otros', 'Other/Unknown': 'Otros', 'Cocoa': 'Chocolate caliente', 'Shot': 'Shots', 'Coffee / Tea': 'Café y té', 'Homemade Liqueur': 'Licores caseros', 'Punch / Party Drink': 'Ponches y tragos para fiestas', 'Beer': 'Con cerveza', 'Soft Drink': 'Refrescos' };
  const VASOS = { 'Highball glass': 'Vaso alto', 'Cocktail glass': 'Copa de cóctel', 'Old-fashioned glass': 'Vaso bajo', 'Collins glass': 'Vaso Collins', 'Whiskey Glass': 'Vaso de whisky', 'Champagne flute': 'Copa flauta', 'Wine Glass': 'Copa de vino', 'Shot glass': 'Vaso de shot', 'Coffee mug': 'Taza', 'Margarita glass': 'Copa margarita', 'Martini Glass': 'Copa martini', 'Hurricane glass': 'Copa hurricane', 'Beer mug': 'Chopp', 'Beer Glass': 'Vaso de cerveza', 'Mason jar': 'Frasco', 'Punch bowl': 'Bowl de ponche', 'Copper Mug': 'Taza de cobre' };
  const PLATOS = { 'main course': 'Plato principal', 'main dish': 'Plato principal', 'dinner': 'Plato principal', 'lunch': 'Plato principal', 'side dish': 'Guarniciones', 'dessert': 'Postres', 'appetizer': 'Entradas y aperitivos', 'starter': 'Entradas y aperitivos', 'salad': 'Ensaladas', 'bread': 'Panes', 'breakfast': 'Desayunos', 'soup': 'Sopas', 'beverage': 'Bebidas', 'drink': 'Bebidas', 'sauce': 'Salsas', 'snack': 'Snacks', 'fingerfood': 'Para picar', 'marinade': 'Marinadas' };
  const UNIDADES = [
    [/^(cups?|c)\b/i, 'taza'], [/^(tablespoons?|tbsp?s?|tbls?|tbs)\b\.?/i, 'cda'], [/^(teaspoons?|tsps?|t)\b\.?/i, 'cdita'],
    [/^(grams?|g|gr)\b/i, 'g'], [/^(kilograms?|kg)\b/i, 'kg'], [/^(millilit(er|re)s?|ml)\b/i, 'ml'], [/^(lit(er|re)s?|l)\b/i, 'l'], [/^(cl)\b/i, 'cl'],
    [/^(pinch(es)?)\b/i, 'pizca'], [/^(dash(es)?)\b/i, 'chorrito'], [/^(splash(es)?)\b/i, 'chorrito'], [/^(shots?)\b/i, 'medida'], [/^(cloves?)\b/i, 'dientes'], [/^(slices?)\b/i, 'rodajas'], [/^(cans?|tins?)\b/i, 'lata']
  ];
  const ES_EN = { 'pollo': 'chicken', 'carne': 'beef', 'carne picada': 'minced beef', 'cerdo': 'pork', 'pescado': 'fish', 'salmon': 'salmon', 'atun': 'tuna', 'huevo': 'egg', 'huevos': 'eggs', 'papa': 'potato', 'papas': 'potatoes', 'cebolla': 'onion', 'tomate': 'tomato', 'arroz': 'rice', 'pasta': 'pasta', 'fideos': 'pasta', 'queso': 'cheese', 'leche': 'milk', 'manteca': 'butter', 'harina': 'flour', 'limon': 'lemon', 'chocolate': 'chocolate', 'banana': 'banana', 'manzana': 'apple', 'ajo': 'garlic', 'zanahoria': 'carrot', 'hongos': 'mushrooms', 'champiñones': 'mushrooms', 'espinaca': 'spinach', 'palta': 'avocado', 'garbanzos': 'chickpeas', 'lentejas': 'lentils', 'langostinos': 'prawns', 'camarones': 'shrimp', 'cordero': 'lamb', 'torta': 'cake', 'tarta': 'pie', 'sopa': 'soup', 'ensalada': 'salad', 'guiso': 'stew', 'curry': 'curry', 'pizza': 'pizza', 'hamburguesa': 'burger', 'postre': 'dessert', 'galletitas': 'cookies', 'pan': 'bread', 'vodka': 'vodka', 'ron': 'rum', 'gin': 'gin', 'tequila': 'tequila', 'whisky': 'whiskey', 'cafe': 'coffee', 'te': 'tea', 'frutilla': 'strawberry', 'naranja': 'orange', 'ananá': 'pineapple', 'anana': 'pineapple', 'coco': 'coconut', 'menta': 'mint' };

  /* ================= traducción ================= */
  const Trad = {
    motorUsado: '',
    cupoAgotado: false,
    cache() { return S.store.get('trad', {}); },
    guardar(c) { const k = Object.keys(c); if (k.length > 4000) k.slice(0, k.length - 4000).forEach(x => delete c[x]); S.store.set('trad', c); },
    preferencia() { return (S.store.get('perfil', {}).traductor) || 'auto'; },
    _chrome: {},
    async estadoChrome(de, a) {
      if (!('Translator' in self)) return 'no-disponible';
      try { return await self.Translator.availability({ sourceLanguage: de, targetLanguage: a }); } catch (e) { return 'no-disponible'; }
    },
    async chrome(de, a, conGesto) {
      const k = de + a;
      if (this._chrome[k]) return this._chrome[k];
      const est = await this.estadoChrome(de, a);
      if (est === 'available' || (conGesto && (est === 'downloadable' || est === 'downloading'))) {
        try { this._chrome[k] = await self.Translator.create({ sourceLanguage: de, targetLanguage: a }); return this._chrome[k]; } catch (e) { return null; }
      }
      return null;
    },
    hoy() { return new Date().toISOString().slice(0, 10); },
    async mymemory(texto, de, a) {
      if (S.store.get('mymemory_agotado', '') === this.hoy()) { this.cupoAgotado = true; return null; }
      const partes = [];
      // MyMemory acepta hasta 500 bytes por consulta: se parte por oraciones
      let actual = '';
      texto.split(/(?<=[.!?;])\s+/).forEach(o => {
        while (new TextEncoder().encode(o).length > 450) { partes.push(o.slice(0, 300)); o = o.slice(300); }
        if (new TextEncoder().encode(actual + ' ' + o).length > 450) { if (actual) partes.push(actual); actual = o; } else actual = actual ? actual + ' ' + o : o;
      });
      if (actual) partes.push(actual);
      const out = [];
      for (const p of partes) {
        const r = await fetch(MYMEMORY + '?q=' + encodeURIComponent(p) + '&langpair=' + de + '|' + a);
        const j = await r.json();
        const t = j && j.responseData && j.responseData.translatedText;
        if (!t || Number(j.responseStatus) !== 200 || /MYMEMORY WARNING|QUOTA/i.test(t)) {
          if (/MYMEMORY WARNING|QUOTA|LIMIT/i.test((t || '') + ' ' + (j.responseDetails || '')) || Number(j.responseStatus) === 429) { S.store.set('mymemory_agotado', this.hoy()); this.cupoAgotado = true; }
          return null;
        }
        out.push(decodificar(t));
      }
      return out.join(' ');
    },
    /* Traduce una lista de textos. Devuelve la lista traducida (o el original si no se pudo). */
    async lista(textos, de = 'en', a = 'es', conGesto = false) {
      const pref = this.preferencia();
      const c = this.cache();
      const res = textos.slice();
      const pendientes = [];
      textos.forEach((t, i) => {
        if (!t || !String(t).trim()) return;
        const key = de + a + ':' + t;
        const dic = de === 'en' ? DIC[t.toLowerCase().trim()] : ES_EN[S.norm(t)];
        if (dic) res[i] = conMayuscula(t, dic);
        else if (c[key] != null) res[i] = c[key];
        else pendientes.push(i);
      });
      if (!pendientes.length || pref === 'nunca') return res;
      const tr = pref === 'mymemory' ? null : await this.chrome(de, a, conGesto);
      if (tr) this.motorUsado = 'chrome';
      let hechas = 0;
      const tarea = async i => {
        const t = textos[i];
        let out = null;
        try { out = tr ? await tr.translate(t) : (pref === 'chrome' ? null : await this.mymemory(t, de, a)); } catch (e) { out = null; }
        if (out) { res[i] = out; c[de + a + ':' + t] = out; hechas++; if (!tr) this.motorUsado = 'mymemory'; }
      };
      // de a dos por vez para no saturar el servicio
      for (let k = 0; k < pendientes.length; k += 2) await Promise.all(pendientes.slice(k, k + 2).map(tarea));
      if (hechas) this.guardar(c);
      return res;
    },
    async uno(t, de, a, g) { return (await this.lista([t], de, a, g))[0]; }
  };
  function decodificar(t) { const d = document.createElement('textarea'); d.innerHTML = t; return d.value; }
  function conMayuscula(orig, tr) { return /^[A-Z]/.test(orig) ? tr.charAt(0).toUpperCase() + tr.slice(1) : tr; }

  /* ================= utilidades de formato ================= */
  function numero(txt) {
    const m = txt.match(/^\s*(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:[.,]\d+)?)(?:\s*-\s*\d+(?:[.,]\d+)?)?\s*/);
    if (!m) return [null, txt.trim()];
    let v = m[1].trim();
    let n;
    if (/\s/.test(v)) { const [e, f] = v.split(/\s+/); const [a, b] = f.split('/'); n = Number(e) + a / b; }
    else if (v.includes('/')) { const [a, b] = v.split('/'); n = a / b; }
    else n = Number(v.replace(',', '.'));
    return [n, txt.slice(m[0].length).trim()];
  }
  /* "1 1/2 oz" -> {c: 45, u: 'ml'} ; "2 tbsp" -> {c:2, u:'cda'} ; "to taste" -> nota */
  function medida(txt) {
    txt = (txt || '').trim();
    if (!txt) return { c: null, u: '', nota: '' };
    if (/to taste|as needed|garnish|to serve|for frying|top up|fill|top/i.test(txt)) return { c: null, u: '', nota: /garnish/i.test(txt) ? 'para decorar' : /top|fill/i.test(txt) ? 'para completar' : 'a gusto' };
    let [c, resto] = numero(txt);
    if (c == null) return { c: null, u: '', nota: txt };
    if (/^oz\b/i.test(resto)) return { c: Math.round(c * 30), u: 'ml', nota: '' };
    if (/^(lbs?|pounds?)\b/i.test(resto)) return { c: Math.round(c * 454), u: 'g', nota: '' };
    if (/^(cl)\b/i.test(resto)) return { c: Math.round(c * 10), u: 'ml', nota: '' };
    for (const [re, u] of UNIDADES) { if (re.test(resto)) { const r = resto.replace(re, '').trim(); return { c: ['g', 'ml'].includes(u) ? Math.round(c) : c, u, nota: r && r.length < 30 ? r : '' }; } }
    return { c, u: '', nota: resto && resto.length < 30 ? resto : '' };
  }
  function partirPasos(txt) {
    let lineas = String(txt || '').replace(/\r/g, '').split(/\n+/).map(l => l.trim()).filter(l => l && !/^(step\s*)?\d+[.):]?$/i.test(l));
    lineas = lineas.map(l => l.replace(/^(step\s*\d+[.:)]?\s*|\d+[.)]\s+)/i, ''));
    if (lineas.length <= 1) {
      const oraciones = (lineas[0] || '').split(/(?<=[.!?])\s+(?=[A-Z])/);
      lineas = [];
      for (let i = 0; i < oraciones.length; i += 2) lineas.push(oraciones.slice(i, i + 2).join(' '));
    }
    return lineas.filter(Boolean);
  }
  function minutosDelTexto(t) {
    const m = t.match(/(\d+)\s*(?:-|to)?\s*(\d+)?\s*(minutes?|mins?|hours?|hrs?)\b/i);
    if (!m) return null;
    const v = Number(m[2] || m[1]);
    return /h/i.test(m[3]) ? v * 60 : v;
  }
  function estimarNivel(nIng, nPasos, min) {
    const p = nIng + nPasos * 1.5 + (min || 0) / 30;
    return p <= 14 ? 'facil' : p <= 24 ? 'intermedia' : 'dificil';
  }

  /* ================= adaptadores ================= */
  function desdeMealDB(m) {
    const ing = [];
    for (let i = 1; i <= 20; i++) {
      const n = (m['strIngredient' + i] || '').trim();
      if (!n) continue;
      const md = medida(m['strMeasure' + i]);
      ing.push({ c: md.c, u: md.u, n, nota: md.nota, original: ((m['strMeasure' + i] || '') + ' ' + n).trim() });
    }
    const pasos = partirPasos(m.strInstructions).map(t => ({ t, min: minutosDelTexto(t), tip: '' }));
    const minPasos = pasos.reduce((a, p) => a + (p.min || 0), 0);
    const tags = [];
    if (m.strCategory === 'Vegetarian' || m.strCategory === 'Vegan') tags.push('vegetariana');
    if (m.strCategory === 'Vegan') tags.push('vegana');
    return {
      id: 'mealdb-' + m.idMeal, externa: true, fuente: 'TheMealDB', fuenteUrl: m.strSource || '', video: m.strYoutube || '',
      tituloEn: m.strMeal, titulo: m.strMeal,
      desc: 'Receta de la cocina ' + (COCINAS[m.strArea] || m.strArea || 'internacional').toLowerCase() + (CATEGORIAS[m.strCategory] ? ' · ' + CATEGORIAS[m.strCategory] : '') + '.',
      cat: m.strCategory === 'Dessert' ? 'postres' : 'cocina', sub: CATEGORIAS[m.strCategory] || m.strCategory || 'Del mundo',
      nivel: estimarNivel(ing.length, pasos.length, minPasos), nivelEstimado: true,
      prep: 0, coccion: minPasos, reposo: 0, tiempoEstimado: true,
      porciones: 4, porcionesEstimadas: true, unidad: 'porciones',
      tags, ocasion: m.strCategory === 'Breakfast' ? ['desayuno'] : m.strCategory === 'Dessert' ? ['merienda'] : ['almuerzo', 'cena'],
      imagen: m.strMealThumb ? m.strMealThumb + '/medium' : '', imagenGrande: m.strMealThumb || '',
      emoji: m.strCategory === 'Dessert' ? '🍰' : '🍽',
      ingredientes: ing, pasos, utensilios: [], consejos: [], sustituciones: [], errores: [], conservacion: '', seguridad: ''
    };
  }
  function desdeCocktailDB(d) {
    const ing = [];
    for (let i = 1; i <= 15; i++) {
      const n = (d['strIngredient' + i] || '').trim();
      if (!n) continue;
      const md = medida(d['strMeasure' + i]);
      ing.push({ c: md.c, u: md.u, n, nota: md.nota, original: ((d['strMeasure' + i] || '') + ' ' + n).trim() });
    }
    const es = (d.strInstructionsES || '').trim();
    const pasos = partirPasos(es || d.strInstructions).map(t => ({ t, min: null, tip: '', yaEnEspanol: !!es }));
    const alcohol = !/^non/i.test(d.strAlcoholic || '');
    return {
      id: 'cocktaildb-' + d.idDrink, externa: true, fuente: 'TheCocktailDB', fuenteUrl: '', pasosEnEspanol: !!es,
      tituloEn: d.strDrink, titulo: d.strDrink,
      desc: (alcohol ? 'Trago con alcohol' : 'Trago sin alcohol') + (TRAGOS[d.strCategory] ? ' · ' + TRAGOS[d.strCategory] : '') + '.',
      cat: 'cocteles', sub: alcohol ? (TRAGOS[d.strCategory] || 'Del mundo') : 'Sin alcohol', alcohol,
      nivel: estimarNivel(ing.length, pasos.length, 0), nivelEstimado: true,
      prep: 5, coccion: 0, reposo: 0, tiempoEstimado: true, porciones: 1, unidad: 'vaso',
      tags: [], ocasion: ['cena'],
      imagen: d.strDrinkThumb ? d.strDrinkThumb + '/medium' : '', imagenGrande: d.strDrinkThumb || '', emoji: alcohol ? '🍸' : '🍹',
      ingredientes: ing, pasos, utensilios: d.strGlass ? [VASOS[d.strGlass] || d.strGlass] : [],
      consejos: [], sustituciones: [], errores: [], conservacion: 'Se prepara en el momento.', seguridad: ''
    };
  }
  function desdeSpoonacular(r) {
    const ing = (r.extendedIngredients || []).map(x => {
      const met = x.measures && x.measures.metric;
      const amount = met ? met.amount : x.amount;
      let unit = (met ? met.unitShort : x.unit) || '';
      const md = medida(String(Math.round(amount * 100) / 100) + ' ' + unit);
      return { c: md.c, u: md.u, n: x.nameClean || x.name, nota: md.nota && !/^\d/.test(md.nota) ? md.nota : '', original: x.original || '' };
    });
    const pasos = [];
    (r.analyzedInstructions || []).forEach(bloque => (bloque.steps || []).forEach(s => pasos.push({ t: s.step, min: s.length && s.length.unit && /min/i.test(s.length.unit) ? s.length.number : null, tip: '' })));
    if (!pasos.length && r.instructions) partirPasos(r.instructions.replace(/<[^>]+>/g, '\n')).forEach(t => pasos.push({ t, min: minutosDelTexto(t), tip: '' }));
    const tipos = (r.dishTypes || []).map(t => t.toLowerCase());
    const cat = tipos.includes('dessert') ? 'postres' : (tipos.includes('beverage') || tipos.includes('drink')) ? 'bebidas' : 'cocina';
    const prep = r.preparationMinutes > 0 ? r.preparationMinutes : 0, coc = r.cookingMinutes > 0 ? r.cookingMinutes : 0;
    const tags = [];
    if (r.vegetarian) tags.push('vegetariana');
    if (r.vegan) tags.push('vegana');
    if (r.glutenFree) tags.push('sin-gluten');
    const oc = [];
    if (tipos.includes('breakfast')) oc.push('desayuno');
    if (tipos.some(t => /lunch|main/.test(t))) oc.push('almuerzo');
    if (tipos.some(t => /dinner|main/.test(t))) oc.push('cena');
    if (cat === 'postres') oc.push('merienda');
    return {
      id: 'spoon-' + r.id, externa: true, fuente: 'Spoonacular', fuenteUrl: r.sourceUrl || r.spoonacularSourceUrl || '', credito: r.creditsText || '',
      tituloEn: r.title, titulo: r.title,
      desc: 'Receta de ' + (r.creditsText || 'Spoonacular') + (r.readyInMinutes ? ', lista en ' + S.minutos(r.readyInMinutes) : '') + '.',
      cat, sub: (tipos.map(t => PLATOS[t]).find(Boolean)) || 'Del mundo',
      nivel: estimarNivel(ing.length, pasos.length, r.readyInMinutes), nivelEstimado: true,
      prep: prep || (!coc ? r.readyInMinutes || 0 : 0), coccion: coc, reposo: 0, tiempoEstimado: !prep && !coc,
      porciones: r.servings || 4, unidad: 'porciones', tags, ocasion: oc,
      imagen: r.image || '', imagenGrande: r.image || '', emoji: cat === 'postres' ? '🍰' : '🍽',
      ingredientes: ing, pasos, utensilios: [], consejos: [], sustituciones: [], errores: [], conservacion: '', seguridad: ''
    };
  }

  /* Traduce título, ingredientes, pasos y utensilios de una receta ya adaptada */
  async function traducirReceta(r, conGesto) {
    const notaEs = n => !n || ['a gusto', 'para decorar', 'para completar'].includes(n);
    const textos = [r.tituloEn].concat(r.ingredientes.map(i => i.n), r.ingredientes.map(i => notaEs(i.nota) ? '' : i.nota), r.pasosEnEspanol ? [] : r.pasos.map(p => p.t), r.utensilios.map(u => /[áéíóúñ]/i.test(u) || Object.values(VASOS).includes(u) ? '' : u));
    const t = await Trad.lista(textos, 'en', 'es', conGesto);
    let k = 0;
    const x = Object.assign({}, r);
    x.titulo = t[k++];
    x.ingredientes = r.ingredientes.map(i => Object.assign({}, i, { nEn: i.n, n: t[k++] }));
    x.ingredientes.forEach((i, n) => { const v = t[k++]; i.nota = v || r.ingredientes[n].nota || ''; });
    if (!r.pasosEnEspanol) x.pasos = r.pasos.map(p => Object.assign({}, p, { tEn: p.t, t: t[k++] }));
    x.utensilios = r.utensilios.map((u, n) => t[k++] || u);
    x.traducida = r.pasosEnEspanol || x.titulo !== r.tituloEn || x.pasos.some((p, i) => p.t !== r.pasos[i].t);
    x.motor = Trad.motorUsado;
    x.pendiente = !x.traducida;
    return x;
  }

  /* ================= consultas ================= */
  async function json(url) {
    const r = await fetch(url);
    if (r.status === 402) { const e = new Error('cupo'); e.cupo = true; throw e; }
    if (r.status === 401 || r.status === 403) { const e = new Error('clave'); e.clave = true; throw e; }
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }
  const clave = () => (S.store.get('perfil', {}).spoonKey || '').trim();

  const API = {
    hayClave: () => !!clave(),
    /* resúmenes para tarjetas: {id, tituloEn, imagen, fuente, cat, alcohol?} */
    async buscar(fuente, qEs, opciones = {}) {
      const q = qEs ? await Trad.uno(qEs.trim(), 'es', 'en') : '';
      if (fuente === 'mealdb') {
        const [a, b] = await Promise.all([
          json(MEALDB + 'search.php?s=' + encodeURIComponent(q)),
          q ? json(MEALDB + 'filter.php?i=' + encodeURIComponent(q.replace(/\s+/g, '_'))).catch(() => ({ meals: null })) : { meals: null }
        ]);
        const mapa = new Map();
        (a.meals || []).concat(b.meals || []).forEach(m => mapa.set(m.idMeal, { id: 'mealdb-' + m.idMeal, tituloEn: m.strMeal, imagen: m.strMealThumb + '/medium', fuente: 'TheMealDB', cat: m.strCategory === 'Dessert' ? 'postres' : 'cocina', sub: CATEGORIAS[m.strCategory] || '' }));
        return [...mapa.values()];
      }
      if (fuente === 'cocktaildb') {
        const [a, b] = await Promise.all([
          json(COCKTAILDB + 'search.php?s=' + encodeURIComponent(q)),
          q ? json(COCKTAILDB + 'filter.php?i=' + encodeURIComponent(q)).catch(() => ({ drinks: null })) : { drinks: null }
        ]);
        const mapa = new Map();
        (a.drinks || []).concat(Array.isArray(b.drinks) ? b.drinks : []).forEach(d => mapa.set(d.idDrink, { id: 'cocktaildb-' + d.idDrink, tituloEn: d.strDrink, imagen: d.strDrinkThumb + '/medium', fuente: 'TheCocktailDB', cat: 'cocteles', alcohol: d.strAlcoholic ? !/^non/i.test(d.strAlcoholic) : null }));
        return [...mapa.values()];
      }
      if (fuente === 'spoon') {
        if (!clave()) { const e = new Error('sin clave'); e.sinClave = true; throw e; }
        const j = await json(SPOON + 'recipes/complexSearch?number=12&query=' + encodeURIComponent(q) + '&apiKey=' + encodeURIComponent(clave()));
        return (j.results || []).map(r => ({ id: 'spoon-' + r.id, tituloEn: r.title, imagen: r.image, fuente: 'Spoonacular', cat: 'cocina' }));
      }
      return [];
    },
    async porCategoria(cat) {
      const j = await json(MEALDB + 'filter.php?c=' + encodeURIComponent(cat));
      return (j.meals || []).map(m => ({ id: 'mealdb-' + m.idMeal, tituloEn: m.strMeal, imagen: m.strMealThumb + '/medium', fuente: 'TheMealDB', cat: cat === 'Dessert' ? 'postres' : 'cocina', sub: CATEGORIAS[cat] }));
    },
    async tragos() {
      const j = await json(COCKTAILDB + 'search.php?f=m');
      return (j.drinks || []).map(d => ({ id: 'cocktaildb-' + d.idDrink, tituloEn: d.strDrink, imagen: d.strDrinkThumb + '/medium', fuente: 'TheCocktailDB', cat: 'cocteles', alcohol: !/^non/i.test(d.strAlcoholic || '') }));
    },
    async sinAlcohol() {
      const j = await json(COCKTAILDB + 'filter.php?a=Non_Alcoholic');
      return (j.drinks || []).map(d => ({ id: 'cocktaildb-' + d.idDrink, tituloEn: d.strDrink, imagen: d.strDrinkThumb + '/medium', fuente: 'TheCocktailDB', cat: 'cocteles', alcohol: false }));
    },
    async alAzar(fuente) {
      if (fuente === 'cocktaildb') { const j = await json(COCKTAILDB + 'random.php'); return desdeCocktailDB(j.drinks[0]); }
      const j = await json(MEALDB + 'random.php'); return desdeMealDB(j.meals[0]);
    },
    /* receta completa, adaptada y traducida; queda guardada en el navegador */
    async cargar(id, conGesto) {
      const guardadas = S.store.get('externas', {});
      if (guardadas[id] && !guardadas[id].pendiente && !conGesto) return guardadas[id];
      let base;
      const [fuente, num] = [id.slice(0, id.indexOf('-')), id.slice(id.indexOf('-') + 1)];
      if (fuente === 'mealdb') { const j = await json(MEALDB + 'lookup.php?i=' + encodeURIComponent(num)); if (!j.meals) return null; base = desdeMealDB(j.meals[0]); }
      else if (fuente === 'cocktaildb') { const j = await json(COCKTAILDB + 'lookup.php?i=' + encodeURIComponent(num)); if (!j.drinks) return null; base = desdeCocktailDB(j.drinks[0]); }
      else if (fuente === 'spoon') {
        if (!clave()) { if (guardadas[id]) return guardadas[id]; const e = new Error('sin clave'); e.sinClave = true; throw e; }
        base = desdeSpoonacular(await json(SPOON + 'recipes/' + encodeURIComponent(num) + '/information?apiKey=' + encodeURIComponent(clave())));
      } else return null;
      const r = await traducirReceta(base, conGesto);
      guardar(r);
      return r;
    },
    async traducirTitulos(items) {
      const t = await Trad.lista(items.map(i => i.tituloEn));
      items.forEach((it, i) => { it.titulo = t[i]; });
      return items;
    },
    /* Para "Cociná con lo que tenés" */
    async conIngredientes(listaEs) {
      const en = await Trad.lista(listaEs, 'es', 'en');
      if (clave()) {
        const j = await json(SPOON + 'recipes/findByIngredients?number=12&ranking=2&ignorePantry=true&ingredients=' + encodeURIComponent(en.join(',')) + '&apiKey=' + encodeURIComponent(clave()));
        return { fuente: 'Spoonacular', items: j.map(r => ({ id: 'spoon-' + r.id, tituloEn: r.title, imagen: r.image, fuente: 'Spoonacular', cat: 'cocina', usados: r.usedIngredientCount, faltan: (r.missedIngredients || []).map(m => m.name) })) };
      }
      // sin clave: TheMealDB filtra por un ingrediente principal por vez
      const j = await json(MEALDB + 'filter.php?i=' + encodeURIComponent(en[0].replace(/\s+/g, '_')));
      return { fuente: 'TheMealDB', ingrediente: listaEs[0], items: (j.meals || []).slice(0, 12).map(m => ({ id: 'mealdb-' + m.idMeal, tituloEn: m.strMeal, imagen: m.strMealThumb + '/medium', fuente: 'TheMealDB', cat: 'cocina' })) };
    }
  };
  function guardar(r) {
    const g = S.store.get('externas', {});
    g[r.id] = Object.assign({}, r, { guardada: Date.now() });
    const ids = Object.keys(g).sort((a, b) => (g[b].guardada || 0) - (g[a].guardada || 0));
    const fav = new Set(S.favs.lista());
    ids.slice(80).forEach(id => { if (!fav.has(id)) delete g[id]; });
    S.store.set('externas', g);
  }

  /* Tarjeta para un resultado externo (antes de abrirlo) */
  function tarjetaExterna(it) {
    const fav = S.favs.tiene(it.id);
    const cat = S.CATS[it.cat] || S.CATS.cocina;
    const ilus = '<span class="foto-emoji" aria-hidden="true">' + cat.emoji + '</span>';
    return '<article class="tarjeta">' +
      '<a class="tarjeta-link" href="receta.html?id=' + encodeURIComponent(it.id) + '">' +
        '<div class="tarjeta-media"><div class="foto foto-' + it.cat + (it.imagen ? ' con-foto' : '') + '">' + (it.imagen ? '<img src="' + S.esc(it.imagen) + '" alt="" loading="lazy" decoding="async" onerror="this.remove()">' : '') + ilus + '</div>' +
          '<div class="tarjeta-sobre"><span class="chip chip-vidrio">' + S.esc(it.fuente) + '</span>' + (it.alcohol ? '<span class="chip chip-18">18+</span>' : '') + '</div>' +
          (it.faltan ? '<span class="tarjeta-tiempo">' + (it.faltan.length ? 'Faltan ' + it.faltan.length : '✓ Tenés todo') + '</span>' : '') +
        '</div>' +
        '<div class="tarjeta-cuerpo">' +
          '<p class="tarjeta-cat">' + cat.nombre + (it.sub ? ' · ' + S.esc(it.sub) : ' del mundo') + '</p>' +
          '<h3>' + S.esc(it.titulo || it.tituloEn) + '</h3>' +
          (it.titulo && it.titulo !== it.tituloEn ? '<p>' + S.esc(it.tituloEn) + '</p>' : '') +
          (it.faltan ? '<div class="tarjeta-datos"><span>✓ Usa ' + it.usados + ' de tus ingredientes</span></div>' : '') +
        '</div>' +
      '</a>' +
      '<button class="btn-fav' + (fav ? ' activo' : '') + '" data-fav="' + S.esc(it.id) + '" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Quitar de favoritos' : 'Guardar en favoritos') + '">' + (fav ? '♥' : '♡') + '</button>' +
    '</article>';
  }

  S.Mundo = { API, Trad, tarjetaExterna, CATEGORIAS, guardadas: () => S.store.get('externas', {}), _medida: medida, _partirPasos: partirPasos, _desdeMealDB: desdeMealDB, _desdeCocktailDB: desdeCocktailDB, _desdeSpoonacular: desdeSpoonacular };
})();
