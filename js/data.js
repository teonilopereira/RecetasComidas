/*
  Sabor en Casa · recetas de base
  ---------------------------------
  Cada receta tiene esta forma:

  {
    id: 'texto-unico-sin-espacios',
    titulo, desc, emoji,
    cat: 'cocina' | 'bebidas' | 'postres' | 'cocteles',
    sub: 'Subcategoría',
    nivel: 'facil' | 'intermedia' | 'dificil',
    prep, coccion, reposo: minutos,
    porciones: número base, unidad: 'porciones' | 'vasos' | 'unidades' ...,
    tags: ['vegetariana', 'sin-gluten', 'tradicional', ...],
    ocasion: ['desayuno','almuerzo','merienda','cena'],
    alcohol: true/false (solo cócteles con alcohol, sección 18+),
    imagen: 'images/archivo.jpg' (opcional; si no hay, se usa una ilustración),
    i: ingredientes  -> [cantidad, unidad, nombre, nota]   o un texto suelto = título de grupo
                        La nota 'opcional' hace que no cuente como faltante.
    utensilios: [...],
    pasos: [texto, minutos (opcional), consejo (opcional)],
    consejos, sustituciones, errores: [...],
    conservacion, seguridad: textos
  }

  Para sumar recetas propias sin tocar este archivo usá el Panel (admin.html).
*/
window.RECETAS_BASE = [
  /* ================= COCINA ================= */
  {
    id: 'milanesas-al-horno', titulo: 'Milanesas de carne al horno', emoji: '🥩',
    desc: 'Las clásicas de casa, crocantes y sin fritura. Ideales para acompañar con puré o ensalada.',
    cat: 'cocina', sub: 'Carnes', nivel: 'facil', prep: 25, coccion: 20, porciones: 4,
    tags: ['tradicional', 'argentina'], ocasion: ['almuerzo', 'cena'], destacada: true,
    i: [
      [800, 'g', 'nalga o bola de lomo en bifes finos'],
      [3, '', 'huevos'],
      [2, '', 'dientes de ajo'],
      [2, 'cda', 'perejil picado'],
      [250, 'g', 'pan rallado'],
      [2, 'cda', 'aceite'],
      [null, '', 'sal y pimienta', 'a gusto'],
      [1, '', 'limón', 'opcional']
    ],
    utensilios: ['Tabla y cuchillo', 'Bowl', 'Plato hondo', 'Placa para horno', 'Espátula'],
    pasos: [
      ['Batí los huevos en un bowl con el ajo picado bien fino, el perejil, sal y pimienta.'],
      ['Desgrasá los bifes y golpealos con el puño o un palote para que queden parejos, de unos 5 mm.', null, 'Un grosor parejo hace que se cocinen al mismo tiempo.'],
      ['Pasá cada bife por el huevo y después por el pan rallado, presionando con la mano para que se adhiera bien.'],
      ['Prendé el horno a 200 °C y aceitá la placa mientras se calienta.', 10],
      ['Acomodá las milanesas sin encimarlas, pincelalas con un hilo de aceite y horneá hasta que la base esté dorada.', 10],
      ['Dalas vuelta con la espátula y seguí hasta que estén doradas de los dos lados.', 9, 'Si las cortás, la carne no tiene que verse cruda.'],
      ['Serví enseguida con gajos de limón.']
    ],
    consejos: ['Para un empanado más grueso, repetí el paso por huevo y pan rallado.', 'Podés armarlas el día anterior y guardarlas en la heladera tapadas.'],
    sustituciones: ['Pollo: usá pechugas abiertas en dos, se cocinan en 15 a 18 minutos en total.', 'Pan rallado: se puede mezclar mitad con rebozador o con queso rallado.'],
    errores: ['Encimar las milanesas en la placa: se cocinan al vapor y no doran.', 'Horno sin precalentar: quedan secas por dentro y pálidas por fuera.'],
    conservacion: 'Crudas y empanadas se congelan hasta 3 meses, separadas con film. Cocidas, 2 a 3 días en heladera.',
    seguridad: 'Lavate las manos y los utensilios después de tocar carne y huevo crudos.'
  },
  {
    id: 'empanadas-de-carne', titulo: 'Empanadas de carne cortada a cuchillo', emoji: '🥟',
    desc: 'Relleno jugoso con cebolla, morrón, huevo y aceitunas. Un clásico de las reuniones.',
    cat: 'cocina', sub: 'Tradicionales argentinas', nivel: 'intermedia', prep: 60, coccion: 20, reposo: 120,
    porciones: 12, unidad: 'empanadas', tags: ['tradicional', 'argentina'], ocasion: ['almuerzo', 'cena'], destacada: true,
    i: [
      'Relleno',
      [500, 'g', 'carne picada especial o cortada a cuchillo'],
      [2, '', 'cebollas'],
      [1, '', 'morrón rojo'],
      [3, '', 'cebollas de verdeo'],
      [2, 'cda', 'aceite o grasa'],
      [1, 'cdita', 'comino'],
      [1, 'cda', 'pimentón dulce'],
      [1, 'cdita', 'ají molido'],
      [null, '', 'sal', 'a gusto'],
      'Armado',
      [12, '', 'tapas para empanadas de horno'],
      [2, '', 'huevos duros'],
      [100, 'g', 'aceitunas verdes descarozadas'],
      [1, '', 'huevo para pintar']
    ],
    utensilios: ['Sartén grande', 'Tabla y cuchillo', 'Recipiente para enfriar el relleno', 'Placa para horno', 'Pincel'],
    pasos: [
      ['Picá las cebollas y el morrón chiquitos y rehogalos en el aceite a fuego medio hasta que estén transparentes.', 10],
      ['Sumá la carne y cocinala revolviendo hasta que pierda el color rosado.', 8],
      ['Condimentá con comino, pimentón, ají molido y sal. Apagá el fuego y agregá el verdeo picado.'],
      ['Pasá el relleno a un recipiente y llevalo a la heladera hasta que esté bien frío.', 120, 'El relleno frío no rompe la masa y la grasa se solidifica, así quedan más jugosas.'],
      ['Poné una cucharada de relleno en cada tapa, con un poco de huevo duro y aceituna picados.'],
      ['Humedecé el borde con agua, cerrá y hacé el repulgue o apretá con un tenedor.'],
      ['Pintá con huevo batido y horneá a 220 °C hasta que estén doradas.', 18]
    ],
    consejos: ['Hacé el relleno el día anterior: gana sabor y se enfría bien.', 'Pinchá apenas la parte de arriba para que salga el vapor.'],
    sustituciones: ['Para hacerlas fritas, usá tapas para freír y aceite a 170 °C.', 'Podés sumar pasas de uva si te gustan agridulces.'],
    errores: ['Rellenarlas con el relleno caliente: la masa se ablanda y se rompe.', 'Ponerles demasiado relleno: se abren en el horno.'],
    conservacion: 'Crudas se congelan hasta 3 meses; se hornean sin descongelar, sumando unos minutos. Cocidas, 3 días en heladera.',
    seguridad: 'No dejes el relleno a temperatura ambiente más de 2 horas.'
  },
  {
    id: 'tortilla-de-papas', titulo: 'Tortilla de papas', emoji: '🍳',
    desc: 'Papas tiernas y huevo, con o sin cebolla. Jugosa por dentro y dorada por fuera.',
    cat: 'cocina', sub: 'Platos internacionales', nivel: 'intermedia', prep: 15, coccion: 35, porciones: 4,
    tags: ['vegetariana', 'sin-gluten'], ocasion: ['almuerzo', 'cena'],
    i: [
      [1, 'kg', 'papas'],
      [1, '', 'cebolla', 'opcional'],
      [6, '', 'huevos'],
      [250, 'ml', 'aceite para freír'],
      [null, '', 'sal', 'a gusto']
    ],
    utensilios: ['Sartén antiadherente de 24 a 26 cm', 'Bowl grande', 'Plato más grande que la sartén', 'Espumadera'],
    pasos: [
      ['Pelá las papas y cortalas en láminas finas o cubitos. Cortá la cebolla en pluma si la usás.'],
      ['Cociná las papas y la cebolla en el aceite a fuego medio bajo, moviendo cada tanto, hasta que estén tiernas sin dorarse demasiado.', 20, 'Tienen que romperse con la cuchara.'],
      ['Escurrí bien el aceite y guardalo para otra preparación.'],
      ['Batí los huevos con sal, mezclá con las papas y dejá reposar.', 5],
      ['Calentá la sartén con una cucharada de aceite a fuego medio, volcá la mezcla y cociná sin revolver.', 5],
      ['Tapá la sartén con el plato, dala vuelta de un golpe y deslizá la tortilla de nuevo a la sartén.', null, 'Hacelo sobre la pileta y con un repasador en la mano, por si chorrea.'],
      ['Cociná del otro lado hasta el punto que te guste.', 4]
    ],
    consejos: ['Para una tortilla más alta usá una sartén más chica.'],
    sustituciones: ['Podés sumar chorizo colorado o morrón asado.'],
    errores: ['Fuego muy fuerte: se quema por fuera y queda cruda adentro.', 'No escurrir el aceite: queda pesada.'],
    conservacion: '2 días en heladera, tapada.',
    seguridad: 'Si la servís jugosa, usá huevos frescos y comela en el momento. Para chicos, embarazadas y personas mayores, cocinala bien hasta el centro.'
  },
  {
    id: 'fideos-salsa-tomate', titulo: 'Fideos con salsa de tomate casera', emoji: '🍝',
    desc: 'Una salsa simple de tomate, ajo y albahaca que sale en el tiempo que hierve el agua.',
    cat: 'cocina', sub: 'Pastas', nivel: 'facil', prep: 10, coccion: 25, porciones: 4,
    tags: ['vegetariana'], ocasion: ['almuerzo', 'cena'], nueva: true,
    i: [
      [400, 'g', 'fideos secos tipo spaghetti'],
      [800, 'g', 'tomate perita en lata o tomates maduros'],
      [1, '', 'cebolla'],
      [2, '', 'dientes de ajo'],
      [3, 'cda', 'aceite de oliva'],
      [1, 'cdita', 'azúcar', 'opcional'],
      [null, '', 'hojas de albahaca', 'a gusto'],
      [null, '', 'sal', 'a gusto'],
      [null, '', 'queso rallado', 'opcional']
    ],
    utensilios: ['Olla grande', 'Sartén o cacerola', 'Colador', 'Cuchara de madera'],
    pasos: [
      ['Picá la cebolla y el ajo. Rehogalos en el aceite a fuego bajo hasta que estén tiernos.', 7],
      ['Agregá los tomates triturados y sal. Si están ácidos, sumá el azúcar. Cociná a fuego bajo.', 18, 'La salsa está lista cuando espesa y el aceite asoma por los costados.'],
      ['Mientras tanto, hervé 4 litros de agua con 40 g de sal.'],
      ['Cociná los fideos hasta que estén al dente, según el paquete.', 10],
      ['Antes de colar, guardá media taza del agua de cocción.'],
      ['Mezclá los fideos con la salsa y un chorrito del agua guardada. Terminá con albahaca y queso.']
    ],
    consejos: ['El agua de la pasta ayuda a que la salsa se pegue a los fideos.'],
    sustituciones: ['Para la versión sin gluten, usá fideos certificados sin TACC.', 'Sumá aceitunas y alcaparras para una salsa tipo puttanesca.'],
    errores: ['Agua sin sal: los fideos quedan sin gusto.', 'Pasar el tiempo de cocción: quedan blandos.'],
    conservacion: 'La salsa dura 4 días en heladera o 3 meses en el freezer.'
  },
  {
    id: 'pollo-al-horno-papas', titulo: 'Pollo al horno con papas', emoji: '🍗',
    desc: 'Una sola fuente, pocos ingredientes y mucho sabor a limón, ajo y pimentón.',
    cat: 'cocina', sub: 'Pollo', nivel: 'facil', prep: 15, coccion: 60, porciones: 4,
    tags: ['sin-gluten'], ocasion: ['almuerzo', 'cena'], destacada: true,
    i: [
      [1.8, 'kg', 'pollo trozado o 4 cuartos'],
      [1, 'kg', 'papas'],
      [1, '', 'cebolla'],
      [4, '', 'dientes de ajo'],
      [1, '', 'limón'],
      [2, 'cdita', 'pimentón'],
      [1, 'cdita', 'romero u orégano'],
      [4, 'cda', 'aceite'],
      [null, '', 'sal y pimienta', 'a gusto']
    ],
    utensilios: ['Fuente para horno', 'Bowl', 'Tabla y cuchillo', 'Termómetro de cocina (opcional)'],
    pasos: [
      ['Prendé el horno a 200 °C.', 10],
      ['Mezclá el pollo con el jugo de limón, el ajo machacado, el pimentón, las hierbas, la mitad del aceite, sal y pimienta.'],
      ['Cortá las papas en gajos y la cebolla en cuartos. Condimentalas con el resto del aceite y sal.'],
      ['Acomodá las papas en la fuente y el pollo arriba, con la piel hacia arriba.'],
      ['Horneá, dando vuelta las papas a mitad de cocción.', 55, 'El pollo está listo cuando los jugos salen claros o el termómetro marca 74 °C en la parte más gruesa.'],
      ['Dejalo reposar unos minutos antes de servir.', 5]
    ],
    consejos: ['Si la piel no doró, terminá con 5 minutos de grill.'],
    sustituciones: ['Podés sumar batatas o zanahorias junto con las papas.'],
    errores: ['Fuente muy llena: las papas se cuecen al vapor y no doran.'],
    conservacion: '3 días en heladera.',
    seguridad: 'No laves el pollo crudo: salpica bacterias por la cocina. Usá una tabla aparte y cociná siempre hasta 74 °C.'
  },
  {
    id: 'ensalada-garbanzos', titulo: 'Ensalada de garbanzos', emoji: '🥗',
    desc: 'Fresca, completa y sin cocción. Rinde como plato principal o acompañamiento.',
    cat: 'cocina', sub: 'Ensaladas', nivel: 'facil', prep: 15, coccion: 0, reposo: 10, porciones: 4,
    tags: ['vegetariana', 'vegana', 'sin-gluten'], ocasion: ['almuerzo', 'cena'], nueva: true,
    i: [
      [480, 'g', 'garbanzos cocidos o en lata, escurridos'],
      [2, '', 'tomates'],
      [1, '', 'pepino'],
      [0.5, '', 'cebolla morada'],
      [1, '', 'morrón'],
      [null, '', 'perejil fresco', 'a gusto'],
      [1, '', 'limón (el jugo)'],
      [4, 'cda', 'aceite de oliva'],
      [1, 'cdita', 'comino'],
      [null, '', 'sal', 'a gusto']
    ],
    utensilios: ['Bowl grande', 'Tabla y cuchillo', 'Colador', 'Frasco o batidor para el aliño'],
    pasos: [
      ['Enjuagá los garbanzos en el colador y dejalos escurrir.'],
      ['Cortá la cebolla en pluma fina y dejala en agua fría para suavizarla.', 5],
      ['Cortá tomate, pepino y morrón en cubos parecidos.'],
      ['Mezclá el jugo de limón, el aceite, el comino y la sal.'],
      ['Uní todo, sumá el perejil picado y dejá reposar para que tome sabor.', 10]
    ],
    consejos: ['Al día siguiente está todavía más rica.'],
    sustituciones: ['Podés sumar queso feta, palta o huevo duro.'],
    errores: ['No escurrir bien los garbanzos: la ensalada queda aguada.'],
    conservacion: '2 días en heladera, en recipiente cerrado.'
  },
  {
    id: 'pizza-casera', titulo: 'Pizza casera de muzzarella', emoji: '🍕',
    desc: 'Masa esponjosa a la piedra de tu horno, salsa simple y muzza que se estira.',
    cat: 'cocina', sub: 'Pizzas', nivel: 'intermedia', prep: 20, reposo: 60, coccion: 15, porciones: 2, unidad: 'pizzas',
    tags: ['vegetariana'], ocasion: ['cena'], destacada: true,
    i: [
      'Masa',
      [500, 'g', 'harina 000'],
      [300, 'ml', 'agua tibia'],
      [10, 'g', 'levadura seca (o 25 g de fresca)'],
      [10, 'g', 'sal'],
      [2, 'cda', 'aceite de oliva'],
      [1, 'cdita', 'azúcar'],
      'Cubierta',
      [200, 'g', 'tomate triturado'],
      [400, 'g', 'muzzarella'],
      [null, '', 'orégano', 'a gusto'],
      [null, '', 'aceitunas', 'opcional']
    ],
    utensilios: ['Bowl grande', 'Repasador o film', '2 asaderas o pizzeras', 'Cuchillo'],
    pasos: [
      ['Mezclá la levadura con el azúcar y el agua tibia y dejala espumar.', 5],
      ['En un bowl poné la harina con la sal. Sumá el agua con levadura y el aceite, y uní.'],
      ['Amasá sobre la mesada hasta que la masa esté lisa y elástica.', 10],
      ['Dejala levar tapada en un lugar templado hasta que duplique su volumen.', 60],
      ['Prendé el horno al máximo.', 15],
      ['Dividí la masa en dos, estirala en las asaderas aceitadas y cubrí con tomate condimentado con sal y orégano.'],
      ['Prehorneá hasta que la base esté firme.', 8],
      ['Sumá la muzzarella cortada y horneá hasta que se derrita y burbujee.', 7, 'Terminá con aceitunas y un hilo de aceite.']
    ],
    consejos: ['Si estirás la masa y se encoge, dejala descansar 10 minutos y volvé a intentar.'],
    sustituciones: ['Fugazzeta: reemplazá la salsa por cebolla en pluma fina.'],
    errores: ['Poner la muzzarella desde el principio: se quema antes de que se cocine la masa.'],
    conservacion: 'La masa cruda dura 2 días en heladera o 2 meses congelada.'
  },
  {
    id: 'noquis-de-papa', titulo: 'Ñoquis de papa', emoji: '🥔',
    desc: 'Los del 29, livianos y suaves. Van con cualquier salsa.',
    cat: 'cocina', sub: 'Pastas', nivel: 'intermedia', prep: 40, coccion: 35, porciones: 4,
    tags: ['vegetariana', 'tradicional', 'argentina'], ocasion: ['almuerzo', 'cena'],
    i: [
      [1, 'kg', 'papas harinosas'],
      [1, '', 'huevo'],
      [250, 'g', 'harina 0000, aproximadamente'],
      [null, '', 'sal', 'a gusto'],
      [null, '', 'nuez moscada', 'una pizca']
    ],
    utensilios: ['Olla', 'Pisapapas o prensapuré', 'Mesada enharinada', 'Espumadera', 'Tenedor'],
    pasos: [
      ['Hervé las papas con cáscara hasta que estén tiernas.', 30, 'Con cáscara absorben menos agua y la masa necesita menos harina.'],
      ['Pelalas en caliente y pisalas hasta lograr un puré sin grumos. Dejalo entibiar.', 10],
      ['Sumá el huevo, sal, nuez moscada y la harina de a poco, uniendo sin amasar de más.', null, 'La masa está lista cuando ya no se pega en las manos.'],
      ['Formá cilindros de 2 cm de grosor y cortalos en trozos de 2 cm. Si querés, pasalos por un tenedor.'],
      ['Hervilos en abundante agua con sal. Cuando suben a la superficie, esperá un minuto y sacalos.', 3],
      ['Serví enseguida con la salsa que prefieras.']
    ],
    consejos: ['Probá cocinar un ñoqui antes: si se desarma, sumá un poco más de harina.'],
    sustituciones: ['Ñoquis de calabaza: reemplazá la mitad de la papa por calabaza asada.'],
    errores: ['Ponerle demasiada harina: quedan duros.', 'Amasar mucho: quedan gomosos.'],
    conservacion: 'Crudos se congelan en una placa separados y después se pasan a una bolsa, hasta 2 meses. Se hierven sin descongelar.'
  },
  {
    id: 'salmon-al-horno', titulo: 'Salmón al horno con limón', emoji: '🐟',
    desc: 'Una cena rápida y elegante: 15 minutos de horno y listo.',
    cat: 'cocina', sub: 'Pescados', nivel: 'facil', prep: 10, coccion: 15, porciones: 2,
    tags: ['sin-gluten'], ocasion: ['cena'], nueva: true,
    i: [
      [2, '', 'filetes de salmón de 180 g'],
      [1, '', 'limón'],
      [1, '', 'diente de ajo'],
      [2, 'cda', 'aceite de oliva'],
      [null, '', 'eneldo o perejil', 'a gusto'],
      [null, '', 'sal y pimienta', 'a gusto']
    ],
    utensilios: ['Fuente para horno', 'Papel manteca', 'Rallador'],
    pasos: [
      ['Prendé el horno a 200 °C.', 10],
      ['Acomodá el salmón sobre papel manteca, con la piel hacia abajo.'],
      ['Mezclá el aceite con el ajo rallado, la ralladura de medio limón, sal y pimienta, y pincelá el pescado.'],
      ['Sumá rodajas de limón alrededor y horneá.', 13, 'Está listo cuando se separa en láminas con un tenedor y el centro apenas perdió el brillo.'],
      ['Terminá con hierbas frescas y un chorrito de jugo de limón.']
    ],
    consejos: ['Sacalo un minuto antes de lo que creés: sigue cocinándose fuera del horno.'],
    sustituciones: ['Sirve igual con merluza o trucha; ajustá el tiempo al grosor.'],
    errores: ['Cocinarlo de más: queda seco y fibroso.'],
    conservacion: 'Consumilo en el día. Cocido dura 1 día en heladera.',
    seguridad: 'Guardá el pescado crudo en la parte más fría de la heladera y cocinalo dentro de 1 o 2 días de comprado.'
  },
  {
    id: 'locro', titulo: 'Locro criollo', emoji: '🍲',
    desc: 'El guiso de las fechas patrias: maíz, porotos, zapallo y carnes, con su salsita picante.',
    cat: 'cocina', sub: 'Tradicionales argentinas', nivel: 'dificil', prep: 40, reposo: 720, coccion: 180, porciones: 8,
    tags: ['tradicional', 'argentina'], ocasion: ['almuerzo'], destacada: true,
    i: [
      'Guiso',
      [500, 'g', 'maíz blanco partido'],
      [250, 'g', 'porotos alubia o pallares'],
      [500, 'g', 'falda o osobuco'],
      [250, 'g', 'panceta'],
      [300, 'g', 'pechito o carne de cerdo'],
      [2, '', 'chorizos colorados'],
      [1, 'kg', 'zapallo anco o criollo'],
      [2, '', 'cebollas'],
      [1, '', 'puerro'],
      [3, 'l', 'agua, aproximadamente'],
      [2, 'cdita', 'pimentón'],
      [1, 'cdita', 'comino'],
      [null, '', 'sal', 'a gusto'],
      'Salsa (quiquirimichi)',
      [4, 'cda', 'grasa o aceite'],
      [3, '', 'cebollas de verdeo'],
      [1, 'cda', 'pimentón'],
      [1, 'cdita', 'ají molido']
    ],
    utensilios: ['Olla grande de fondo grueso (6 litros o más)', 'Cuchara de madera larga', 'Espumadera', 'Sartén chica'],
    pasos: [
      ['La noche anterior, dejá el maíz y los porotos en remojo con agua fría, por separado.', 720],
      ['Escurrí el maíz, cubrilo con agua en la olla y cociná a fuego bajo, sacando la espuma.', 60],
      ['Sumá los porotos escurridos y las carnes cortadas en cubos. Seguí a fuego bajo, revolviendo cada tanto.', 60, 'Agregá agua caliente si se seca: tiene que quedar siempre cubierto.'],
      ['Agregá el zapallo en cubos, la cebolla y el puerro picados y el chorizo en rodajas.'],
      ['Cociná hasta que el zapallo se deshaga y el locro espese, revolviendo seguido desde el fondo.', 60, 'Desde acá se pega fácil: no te alejes mucho de la olla.'],
      ['Condimentá con pimentón, comino y sal.'],
      ['Para la salsa, calentá la grasa con el verdeo picado. Fuera del fuego sumá el pimentón y el ají.', 3, 'El pimentón se quema enseguida y amarga: siempre fuera del fuego.'],
      ['Serví el locro bien caliente con una cucharada de salsa por encima.']
    ],
    consejos: ['Como todo guiso, al día siguiente es todavía mejor.', 'Si querés, sumá una pata de cerdo al principio para más cuerpo.'],
    sustituciones: ['Versión vegetariana: sin carnes, con más zapallo, batata y choclo, y caldo de verduras.'],
    errores: ['No remojar el maíz: tarda horas más y queda duro.', 'Fuego fuerte al final: se pega y se quema el fondo.'],
    conservacion: '4 días en heladera o 3 meses congelado en porciones.',
    seguridad: 'Enfriá rápido lo que sobre (en recipientes chicos) y guardalo en heladera antes de 2 horas.'
  },
  {
    id: 'hamburguesas-caseras', titulo: 'Hamburguesas caseras', emoji: '🍔',
    desc: 'Medallones de carne simple, con queso derretido y pan tostado.',
    cat: 'cocina', sub: 'Hamburguesas', nivel: 'facil', prep: 15, coccion: 10, porciones: 4,
    tags: [], ocasion: ['almuerzo', 'cena'],
    i: [
      [600, 'g', 'carne picada con algo de grasa (roast beef o bola de lomo)'],
      [1, 'cdita', 'sal'],
      [null, '', 'pimienta', 'a gusto'],
      [4, '', 'panes de hamburguesa'],
      [4, '', 'fetas de queso cheddar o tybo'],
      [null, '', 'lechuga, tomate y cebolla', 'opcional']
    ],
    utensilios: ['Plancha o sartén de hierro', 'Espátula', 'Tapa'],
    pasos: [
      ['Dividí la carne en 4 bollos sin amasarla mucho y aplastalos en medallones de 1,5 cm. Hacé un hueco suave en el centro.', null, 'El hueco evita que se inflen en el medio.'],
      ['Calentá la plancha a fuego fuerte. Salá los medallones justo antes de cocinarlos.'],
      ['Cociná el primer lado sin moverlos.', 4],
      ['Dalos vuelta, poné el queso arriba y tapá hasta que se derrita y la carne esté cocida.', 4],
      ['Tostá los panes en la misma plancha y armá con los vegetales.']
    ],
    consejos: ['No las aplastes con la espátula: pierden el jugo.'],
    sustituciones: ['Para versión vegetariana, usá medallones de lentejas o garbanzos.'],
    errores: ['Salar la carne con anticipación: se pone seca y compacta.'],
    conservacion: 'Crudas, 1 día en heladera o 3 meses congeladas.',
    seguridad: 'La carne picada tiene que cocinarse bien, sin centro rosado (71 °C), sobre todo para chicos: así se previene el síndrome urémico hemolítico.'
  },
  {
    id: 'provoleta', titulo: 'Provoleta a la plancha', emoji: '🧀',
    desc: 'La entrada infaltable del asado: costra dorada y centro derretido.',
    cat: 'cocina', sub: 'Entradas y aperitivos', nivel: 'facil', prep: 5, reposo: 30, coccion: 10, porciones: 4,
    tags: ['vegetariana', 'sin-gluten', 'argentina'], ocasion: ['almuerzo', 'cena'],
    i: [
      [1, '', 'provoleta de 300 g y 2 cm de alto'],
      [1, 'cdita', 'orégano'],
      [0.5, 'cdita', 'ají molido'],
      [1, 'cda', 'aceite de oliva']
    ],
    utensilios: ['Sartén de hierro o provoletera', 'Espátula fina'],
    pasos: [
      ['Dejá la provoleta en el freezer para que esté bien fría y no se desarme.', 30],
      ['Condimentala de los dos lados con orégano y ají.'],
      ['Calentá la sartén a fuego medio y cociná hasta que se forme una costra dorada.', 5],
      ['Dala vuelta con la espátula de un solo movimiento y cociná del otro lado.', 4],
      ['Terminá con un hilo de aceite de oliva y serví en la misma sartén.']
    ],
    consejos: ['Acompañá con pan tostado y tomates asados.'],
    sustituciones: ['Sumá tomates cherry y rúcula al final.'],
    errores: ['Darla vuelta antes de que haga costra: se pega y se rompe.'],
    conservacion: 'Comela en el momento.'
  },

  /* ================= BEBIDAS ================= */
  {
    id: 'limonada-menta-jengibre', titulo: 'Limonada con menta y jengibre', emoji: '🍋',
    desc: 'Refrescante, con un toque picante del jengibre. Perfecta para el verano.',
    cat: 'bebidas', sub: 'Limonadas', nivel: 'facil', prep: 10, coccion: 0, porciones: 4, unidad: 'vasos',
    tags: ['vegana', 'vegetariana', 'sin-gluten'], ocasion: ['almuerzo', 'merienda'], destacada: true,
    i: [
      [4, '', 'limones'],
      [1, 'l', 'agua fría'],
      [4, 'cda', 'azúcar o miel'],
      [2, 'cm', 'jengibre fresco'],
      [null, '', 'hojas de menta', 'un puñado'],
      [null, '', 'hielo', 'a gusto']
    ],
    utensilios: ['Licuadora', 'Exprimidor', 'Colador', 'Jarra'],
    pasos: [
      ['Exprimí los limones.'],
      ['Licuá el jugo con el agua, el azúcar, el jengibre pelado y la menta.', 1],
      ['Colá y probá: ajustá el dulzor si hace falta.'],
      ['Serví en vasos con hielo y una hoja de menta.']
    ],
    consejos: ['Si la licuás con la cáscara de un limón queda más intensa, pero también más amarga.'],
    sustituciones: ['Usá soda en lugar de agua para una versión con burbujas.'],
    errores: ['Licuar mucho tiempo la menta: se pone amarga.'],
    conservacion: '1 día en heladera, en jarra tapada.'
  },
  {
    id: 'licuado-banana', titulo: 'Licuado de banana', emoji: '🍌',
    desc: 'El de toda la vida: banana madura, leche fría y un toque de canela.',
    cat: 'bebidas', sub: 'Licuados', nivel: 'facil', prep: 5, coccion: 0, porciones: 2, unidad: 'vasos',
    tags: ['vegetariana', 'sin-gluten'], ocasion: ['desayuno', 'merienda'],
    i: [
      [2, '', 'bananas maduras'],
      [500, 'ml', 'leche fría'],
      [2, 'cdita', 'azúcar o miel', 'opcional'],
      [null, '', 'canela', 'opcional'],
      [null, '', 'hielo', 'opcional']
    ],
    utensilios: ['Licuadora'],
    pasos: [
      ['Pelá las bananas y cortalas en trozos.'],
      ['Licuá con la leche, el endulzante y la canela hasta que esté espumoso.', 1],
      ['Serví enseguida.', null, 'La banana se oxida rápido y el licuado se pone oscuro.']
    ],
    consejos: ['Con bananas congeladas queda bien frío y cremoso sin hielo.'],
    sustituciones: ['Usá bebida de almendras o avena para una versión sin lactosa.'],
    errores: ['Bananas verdes: queda sin dulzor y con gusto a almidón.'],
    conservacion: 'Tomalo en el momento.'
  },
  {
    id: 'batido-frutilla', titulo: 'Batido de frutilla', emoji: '🍓',
    desc: 'Cremoso y bien rosado, con yogur o helado de vainilla.',
    cat: 'bebidas', sub: 'Batidos', nivel: 'facil', prep: 5, coccion: 0, porciones: 2, unidad: 'vasos',
    tags: ['vegetariana', 'sin-gluten'], ocasion: ['desayuno', 'merienda'], nueva: true,
    i: [
      [250, 'g', 'frutillas'],
      [300, 'ml', 'leche fría'],
      [150, 'g', 'yogur natural o 2 bochas de helado de vainilla'],
      [2, 'cda', 'azúcar', 'opcional']
    ],
    utensilios: ['Licuadora', 'Cuchillo'],
    pasos: [
      ['Lavá las frutillas y sacales el cabito.'],
      ['Licuá todo hasta que quede liso.', 1],
      ['Serví con una frutilla en el borde del vaso.']
    ],
    consejos: ['Con frutillas congeladas queda más espeso, como un smoothie.'],
    sustituciones: ['Probá mitad frutilla y mitad banana.'],
    errores: ['Lavar las frutillas sin cabito: absorben agua y pierden sabor.'],
    conservacion: 'Tomalo en el momento.'
  },
  {
    id: 'cafe-frio-cold-brew', titulo: 'Café frío (cold brew)', emoji: '🧊',
    desc: 'Café infusionado en frío durante horas: suave, poco ácido y listo para la semana.',
    cat: 'bebidas', sub: 'Café', nivel: 'facil', prep: 10, reposo: 720, coccion: 0, porciones: 4, unidad: 'tazas',
    tags: ['vegana', 'vegetariana', 'sin-gluten'], ocasion: ['desayuno', 'merienda'],
    i: [
      [80, 'g', 'café molido grueso'],
      [1, 'l', 'agua fría filtrada'],
      [null, '', 'hielo', 'a gusto'],
      [null, '', 'leche', 'opcional']
    ],
    utensilios: ['Frasco grande con tapa', 'Filtro de papel o de tela', 'Colador'],
    pasos: [
      ['Poné el café en el frasco, sumá el agua y revolvé para que se moje todo.'],
      ['Tapá y dejá en la heladera entre 12 y 18 horas.', 720, 'Más tiempo da un concentrado más fuerte.'],
      ['Colá con el filtro, sin apretar el café.'],
      ['Serví mitad concentrado y mitad agua o leche, con hielo.']
    ],
    consejos: ['Congelá un poco de café en la cubetera: así el hielo no lo aguada.'],
    sustituciones: ['Endulzalo con almíbar simple, que se disuelve mejor en frío.'],
    errores: ['Café molido fino: queda turbio y amargo.'],
    conservacion: 'El concentrado dura 1 semana en heladera.'
  },
  {
    id: 'te-chai', titulo: 'Té chai casero', emoji: '🫖',
    desc: 'Té negro con canela, cardamomo, clavo y jengibre, hervido con leche.',
    cat: 'bebidas', sub: 'Té', nivel: 'facil', prep: 5, coccion: 15, porciones: 2, unidad: 'tazas',
    tags: ['vegetariana', 'sin-gluten'], ocasion: ['desayuno', 'merienda'],
    i: [
      [400, 'ml', 'agua'],
      [200, 'ml', 'leche'],
      [2, '', 'saquitos de té negro (o 2 cdita de hebras)'],
      [1, '', 'rama de canela'],
      [4, '', 'vainas de cardamomo'],
      [3, '', 'clavos de olor'],
      [2, '', 'rodajas de jengibre'],
      [2, 'cdita', 'azúcar o miel']
    ],
    utensilios: ['Jarrito o cacerola chica', 'Colador'],
    pasos: [
      ['Machacá apenas el cardamomo y ponelo con el resto de las especias y el agua en el jarrito.'],
      ['Hervilo a fuego bajo para que las especias suelten sabor.', 9],
      ['Sumá el té y dejalo infusionar a fuego mínimo.', 4],
      ['Agregá la leche y calentá sin que hierva.', 2],
      ['Colá, endulzá y serví.']
    ],
    consejos: ['Para un chai frío, dejalo enfriar y serví con hielo.'],
    sustituciones: ['Con bebida de avena queda muy cremoso.'],
    errores: ['Dejar el té mucho tiempo: se pone amargo.'],
    conservacion: '2 días en heladera, sin la leche.'
  },

  /* ================= POSTRES ================= */
  {
    id: 'flan-casero', titulo: 'Flan casero con dulce de leche', emoji: '🍮',
    desc: 'Cremoso, sin agujeritos y con caramelo dorado. El postre de la abuela.',
    cat: 'postres', sub: 'Flanes', nivel: 'intermedia', prep: 15, coccion: 60, reposo: 240, porciones: 8,
    tags: ['vegetariana', 'tradicional', 'argentina'], ocasion: ['almuerzo', 'cena'], destacada: true,
    i: [
      'Caramelo',
      [150, 'g', 'azúcar'],
      'Flan',
      [1, 'l', 'leche'],
      [8, '', 'huevos'],
      [200, 'g', 'azúcar'],
      [1, 'cdita', 'esencia de vainilla'],
      'Para servir',
      [null, '', 'dulce de leche', 'a gusto']
    ],
    utensilios: ['Flanera o budinera de 24 cm', 'Fuente más grande para baño María', 'Bowl', 'Batidor de mano', 'Colador', 'Cacerola'],
    pasos: [
      ['Poné el azúcar del caramelo en la flanera a fuego medio, sin revolver, hasta que tome color ámbar. Movela para cubrir las paredes.', 6, 'Usá guantes o un repasador: el caramelo quema mucho.'],
      ['Prendé el horno a 160 °C.', 10],
      ['Calentá la leche con la vainilla sin que hierva.', 4],
      ['Batí los huevos con el azúcar sin hacer espuma.'],
      ['Sumá la leche tibia de a poco, sin dejar de mezclar, y colá la mezcla sobre el caramelo.'],
      ['Poné la flanera en la fuente con agua caliente hasta la mitad y horneá a baño María.', 55, 'Está listo cuando al pinchar con un cuchillo sale limpio y el centro tiembla apenas.'],
      ['Dejalo enfriar y llevalo a la heladera.', 240],
      ['Pasá un cuchillo por el borde y desmoldá sobre un plato. Serví con dulce de leche.']
    ],
    consejos: ['Hacelo el día anterior: firme y frío se desmolda mucho mejor.'],
    sustituciones: ['Flan de dulce de leche: reemplazá 100 g del azúcar por 200 g de dulce de leche disuelto en la leche.'],
    errores: ['Horno muy fuerte o agua hirviendo: aparecen agujeritos.', 'Caramelo muy oscuro: queda amargo.'],
    conservacion: '4 días en heladera, tapado.',
    seguridad: 'Revisá la etiqueta del dulce de leche si alguien es celíaco.'
  },
  {
    id: 'brownies', titulo: 'Brownies húmedos', emoji: '🍫',
    desc: 'Mucho chocolate, centro húmedo y costrita brillante arriba.',
    cat: 'postres', sub: 'Brownies', nivel: 'facil', prep: 15, coccion: 25, porciones: 16, unidad: 'cuadrados',
    tags: ['vegetariana'], ocasion: ['merienda'], destacada: true,
    i: [
      [200, 'g', 'chocolate semiamargo'],
      [150, 'g', 'manteca'],
      [200, 'g', 'azúcar'],
      [3, '', 'huevos'],
      [100, 'g', 'harina 0000'],
      [1, 'cdita', 'esencia de vainilla'],
      [null, '', 'sal', 'una pizca'],
      [100, 'g', 'nueces picadas', 'opcional']
    ],
    utensilios: ['Molde cuadrado de 20 x 20 cm', 'Papel manteca', 'Bowl apto para baño María', 'Espátula'],
    pasos: [
      ['Prendé el horno a 180 °C y forrá el molde con papel manteca.', 10],
      ['Derretí el chocolate con la manteca a baño María, revolviendo.', 5],
      ['Fuera del fuego, sumá el azúcar y después los huevos de a uno, mezclando bien entre cada uno.'],
      ['Agregá la vainilla, la harina tamizada y la sal. Mezclá apenas lo justo y sumá las nueces.', null, 'Si batís de más, queda tipo bizcochuelo.'],
      ['Volcá en el molde y horneá.', 22, 'Está listo cuando los bordes están firmes y el centro todavía se ve húmedo.'],
      ['Dejalo enfriar en el molde antes de cortar en cuadrados.', 30]
    ],
    consejos: ['Para cortes prolijos, enfrialo en la heladera y limpiá el cuchillo entre corte y corte.'],
    sustituciones: ['Sin gluten: usá premezcla certificada sin TACC en lugar de harina.'],
    errores: ['Hornearlo de más: queda seco.', 'Chocolate muy caliente con los huevos: se cocinan.'],
    conservacion: '4 días en recipiente cerrado, o 2 meses congelado.'
  },
  {
    id: 'budin-de-limon', titulo: 'Budín de limón', emoji: '🍋',
    desc: 'Esponjoso, perfumado y con glasé. Para el mate de la tarde.',
    cat: 'postres', sub: 'Budines', nivel: 'facil', prep: 15, coccion: 45, porciones: 8,
    tags: ['vegetariana'], ocasion: ['desayuno', 'merienda'], nueva: true,
    i: [
      'Budín',
      [3, '', 'huevos'],
      [200, 'g', 'azúcar'],
      [2, '', 'limones (la ralladura)'],
      [100, 'ml', 'aceite neutro'],
      [150, 'ml', 'yogur natural o leche'],
      [250, 'g', 'harina leudante'],
      [1, '', 'limón (el jugo)'],
      'Glasé',
      [150, 'g', 'azúcar impalpable'],
      [2, 'cda', 'jugo de limón']
    ],
    utensilios: ['Budinera de 25 cm', 'Batidora o batidor de mano', 'Rallador', 'Palillo'],
    pasos: [
      ['Prendé el horno a 180 °C y enmantecá y enhariná la budinera.', 10],
      ['Batí los huevos con el azúcar y la ralladura hasta que la mezcla esté clara y espumosa.', 5],
      ['Sumá el aceite, el yogur y el jugo de limón.'],
      ['Agregá la harina tamizada en dos veces, con movimientos envolventes.'],
      ['Volcá en la budinera y horneá.', 45, 'Está listo cuando un palillo sale seco.'],
      ['Dejalo enfriar y cubrilo con el glasé hecho con azúcar impalpable y jugo de limón.']
    ],
    consejos: ['Rallá solo la parte amarilla del limón: lo blanco amarga.'],
    sustituciones: ['Con harina 0000, sumá 10 g de polvo de hornear.', 'Probalo de naranja con la misma receta.'],
    errores: ['Abrir el horno antes de los 30 minutos: se baja.'],
    conservacion: '4 días envuelto en film.'
  },
  {
    id: 'chocotorta', titulo: 'Chocotorta', emoji: '🎂',
    desc: 'La torta sin horno más querida: galletitas de chocolate, dulce de leche y queso crema.',
    cat: 'postres', sub: 'Tortas', nivel: 'facil', prep: 25, coccion: 0, reposo: 360, porciones: 10,
    tags: ['vegetariana', 'argentina'], ocasion: ['merienda', 'cena'], destacada: true,
    i: [
      [510, 'g', 'galletitas de chocolate'],
      [500, 'g', 'queso crema'],
      [500, 'g', 'dulce de leche repostero'],
      [400, 'ml', 'café o leche chocolatada para mojar'],
      [null, '', 'cacao amargo o chocolate rallado', 'para decorar']
    ],
    utensilios: ['Fuente rectangular de 20 x 30 cm', 'Bowl', 'Plato hondo', 'Espátula'],
    pasos: [
      ['Mezclá el queso crema con el dulce de leche hasta que quede una crema lisa.'],
      ['Mojá las galletitas de a una en el café, apenas un segundo, y armá una capa en la fuente.', null, 'Si las dejás mucho se desarman.'],
      ['Cubrí con una capa de crema y repetí hasta terminar, cerrando con crema.'],
      ['Llevá a la heladera para que las galletitas se ablanden.', 360],
      ['Antes de servir, espolvoreá con cacao o chocolate rallado.']
    ],
    consejos: ['Guardá un poco de crema para la última capa: es la que se ve.'],
    sustituciones: ['Para chicos, mojá las galletitas en leche chocolatada en lugar de café.'],
    errores: ['Servirla antes de tiempo: las galletitas siguen duras.'],
    conservacion: '3 días en heladera, tapada.'
  },
  {
    id: 'alfajores-maicena', titulo: 'Alfajores de maicena', emoji: '🍪',
    desc: 'Tapitas que se deshacen en la boca, dulce de leche y coco rallado.',
    cat: 'postres', sub: 'Galletitas y alfajores', nivel: 'intermedia', prep: 40, reposo: 30, coccion: 12, porciones: 20, unidad: 'alfajores',
    tags: ['vegetariana', 'tradicional', 'argentina'], ocasion: ['merienda'],
    i: [
      'Tapitas',
      [200, 'g', 'manteca a temperatura ambiente'],
      [150, 'g', 'azúcar'],
      [3, '', 'yemas'],
      [1, 'cdita', 'esencia de vainilla'],
      [1, '', 'limón (la ralladura)'],
      [300, 'g', 'fécula de maíz (maicena)'],
      [200, 'g', 'harina 0000'],
      [1, 'cdita', 'bicarbonato de sodio'],
      [2, 'cdita', 'polvo de hornear'],
      'Relleno',
      [400, 'g', 'dulce de leche repostero'],
      [100, 'g', 'coco rallado']
    ],
    utensilios: ['Batidora o batidor', 'Tamiz', 'Palote', 'Cortante redondo de 5 cm', 'Placas para horno'],
    pasos: [
      ['Batí la manteca con el azúcar hasta que esté cremosa.', 5],
      ['Sumá las yemas de a una, la vainilla y la ralladura.'],
      ['Agregá los secos tamizados y uní sin amasar, solo hasta formar un bollo.', null, 'Amasar de más le quita lo arenoso.'],
      ['Envolvé en film y llevá a la heladera.', 30],
      ['Prendé el horno a 170 °C.', 10],
      ['Estirá la masa a 5 mm, cortá las tapitas y acomodalas en placas.'],
      ['Horneá hasta que estén firmes pero blancas, con la base apenas dorada.', 11],
      ['Dejalas enfriar del todo: recién salidas se rompen.', 20],
      ['Uní de a dos con dulce de leche y pasá el borde por coco rallado.']
    ],
    consejos: ['Si la masa se pone blanda mientras trabajás, volvé a enfriarla unos minutos.'],
    sustituciones: ['Sin TACC: usá premezcla certificada en lugar de harina y revisá que la fécula sea apta.'],
    errores: ['Hornearlas de más: quedan duras y doradas.'],
    conservacion: '1 semana en lata o recipiente hermético.'
  },
  {
    id: 'lemon-pie', titulo: 'Lemon pie', emoji: '🥧',
    desc: 'Masa sablée, crema de limón bien ácida y merengue italiano dorado.',
    cat: 'postres', sub: 'Tartas', nivel: 'dificil', prep: 60, coccion: 45, reposo: 120, porciones: 8,
    tags: ['vegetariana'], ocasion: ['merienda', 'cena'],
    i: [
      'Masa sablée',
      [200, 'g', 'harina 0000'],
      [100, 'g', 'manteca fría en cubos'],
      [50, 'g', 'azúcar impalpable'],
      [1, '', 'huevo'],
      [null, '', 'sal', 'una pizca'],
      'Crema de limón',
      [200, 'ml', 'jugo de limón (unos 5 limones)'],
      [2, '', 'limones (la ralladura)'],
      [300, 'ml', 'agua'],
      [150, 'g', 'azúcar'],
      [40, 'g', 'fécula de maíz'],
      [4, '', 'yemas'],
      [30, 'g', 'manteca'],
      'Merengue italiano',
      [4, '', 'claras'],
      [200, 'g', 'azúcar'],
      [60, 'ml', 'agua']
    ],
    utensilios: ['Tartera desmontable de 24 cm', 'Porotos o garbanzos para hornear en blanco', 'Cacerola', 'Batidora eléctrica', 'Termómetro de azúcar (recomendado)', 'Soplete (opcional)'],
    pasos: [
      ['Arená la harina con la manteca fría, la sal y el azúcar. Sumá el huevo y uní sin amasar. Envolvé y llevá a la heladera.', 30],
      ['Estirá la masa a 3 o 4 mm, forrá la tartera, pinchá el fondo y volvé a enfriar.', 15, 'La masa fría se encoge menos en el horno.'],
      ['Horneá en blanco a 180 °C con papel y porotos encima.', 15],
      ['Sacá los porotos y seguí hasta que la masa esté dorada. Dejala enfriar.', 10],
      ['Para la crema, disolvé la fécula en el agua y el jugo. Sumá azúcar y ralladura y cociná revolviendo hasta que hierva y espese.', 6],
      ['Templá las yemas con un poco de crema caliente, volcalas en la cacerola y cociná 1 o 2 minutos más. Fuera del fuego, sumá la manteca.', 2],
      ['Volcá la crema sobre la masa y alisá.'],
      ['Para el merengue, hervé el azúcar con el agua hasta 118 °C (punto bolita blanda). Mientras, empezá a batir las claras.', 8, 'Sin termómetro: una gota en agua fría tiene que formar una bolita blanda.'],
      ['Con la batidora al máximo, sumá el almíbar en hilo sobre las claras y seguí batiendo hasta que el merengue esté brillante y tibio.', 9],
      ['Cubrí la tarta con el merengue y doralo con soplete o unos minutos de grill.', 3],
      ['Llevá a la heladera antes de cortar.', 120]
    ],
    consejos: ['Poné el merengue sobre la crema todavía tibia: así no se separa.'],
    sustituciones: ['Para un merengue más simple, usá merengue suizo: claras y azúcar a baño María hasta 60 °C y después batir.'],
    errores: ['Volcar el almíbar sobre las aspas: salpica y se cristaliza.', 'Masa sin enfriar: se encoge en el horno.'],
    conservacion: '2 a 3 días en heladera.',
    seguridad: 'El almíbar a 118 °C quema muchísimo: trabajá con cuidado y lejos de los chicos. Las claras quedan cocidas por el almíbar caliente.'
  },
  {
    id: 'medialunas-manteca', titulo: 'Medialunas de manteca', emoji: '🥐',
    desc: 'Masa hojaldrada y levada, con almíbar arriba. Un proyecto de fin de semana que vale la pena.',
    cat: 'postres', sub: 'Facturas y pastelería', nivel: 'dificil', prep: 120, reposo: 210, coccion: 15, porciones: 18, unidad: 'medialunas',
    tags: ['vegetariana', 'tradicional', 'argentina'], ocasion: ['desayuno', 'merienda'], nueva: true,
    i: [
      'Masa',
      [500, 'g', 'harina 0000'],
      [60, 'g', 'azúcar'],
      [10, 'g', 'sal'],
      [25, 'g', 'levadura fresca'],
      [1, '', 'huevo'],
      [220, 'ml', 'leche fría'],
      [50, 'g', 'manteca blanda'],
      'Empaste',
      [250, 'g', 'manteca fría'],
      'Para terminar',
      [1, '', 'huevo para pintar'],
      [100, 'g', 'azúcar para el almíbar'],
      [100, 'ml', 'agua para el almíbar']
    ],
    utensilios: ['Bowl grande', 'Palote', 'Papel manteca', 'Cuchillo filoso o cortapizza', 'Placas para horno', 'Pincel'],
    pasos: [
      ['Mezclá la harina, el azúcar y la sal. Sumá la levadura disuelta en la leche, el huevo y la manteca blanda.'],
      ['Amasá hasta lograr una masa lisa y suave.', 10],
      ['Envolvé en film y llevá a la heladera.', 60],
      ['Aplaná la manteca del empaste entre dos papeles hasta formar un cuadrado de 1 cm. Tiene que estar fría pero flexible.'],
      ['Estirá la masa en un rectángulo, poné la manteca en el centro y cerrala como un sobre.'],
      ['Estirá en un rectángulo largo y doblá en tres (pliegue simple). Llevá a la heladera.', 30, 'Si la manteca se ablanda y asoma, frená y enfriá antes de seguir.'],
      ['Repetí el estirado y el pliegue y volvé a enfriar.', 30],
      ['Hacé el tercer pliegue y enfriá por última vez.', 30],
      ['Estirá a 4 mm, cortá triángulos de 10 cm de base y enrollalos desde la base hacia la punta.'],
      ['Acomodalos en placas, tapalos y dejalos levar en un lugar templado hasta que casi dupliquen.', 90, 'No los pongas cerca del horno: la manteca se derrite y pierden las capas.'],
      ['Prendé el horno a 200 °C. Hervé el azúcar con el agua para hacer el almíbar.', 10],
      ['Pintá las medialunas con huevo y horneá hasta que estén doradas.', 14],
      ['Pincelalas con almíbar apenas salen del horno.']
    ],
    consejos: ['Trabajá en el momento más fresco del día o con la cocina fresca.'],
    sustituciones: ['Para medialunas de grasa, reemplazá la manteca del empaste por grasa vacuna y usá menos azúcar.'],
    errores: ['Manteca muy blanda: se mezcla con la masa y no hay capas.', 'Levarlas en un lugar caliente: chorrean manteca en el horno.'],
    conservacion: 'Se congelan crudas ya armadas hasta 1 mes. Cocidas, mejor en el día.'
  },

  /* ================= CÓCTELES ================= */
  {
    id: 'fernet-con-cola', titulo: 'Fernet con cola', emoji: '🥃',
    desc: 'El trago argentino por excelencia. La clave está en la espuma y el hielo.',
    cat: 'cocteles', sub: 'Aperitivos', nivel: 'facil', prep: 3, coccion: 0, porciones: 1, unidad: 'vaso',
    tags: ['argentina'], ocasion: ['cena'], alcohol: true,
    i: [
      [60, 'ml', 'fernet'],
      [200, 'ml', 'bebida cola bien fría'],
      [null, '', 'hielo', 'abundante']
    ],
    utensilios: ['Vaso alto', 'Cuchara larga'],
    pasos: [
      ['Llená el vaso de hielo.'],
      ['Sumá el fernet.'],
      ['Agregá la cola de a poco, con el vaso inclinado, para controlar la espuma.'],
      ['Esperá que baje la espuma, completá y revolvé apenas.']
    ],
    consejos: ['La proporción clásica es 30 % fernet y 70 % cola, ajustala a tu gusto.'],
    sustituciones: [],
    errores: ['Poco hielo: se aguada rápido.'],
    conservacion: 'Se prepara en el momento.'
  },
  {
    id: 'gin-tonic', titulo: 'Gin tonic', emoji: '🍸',
    desc: 'Gin, tónica y un buen cítrico. Simple y elegante.',
    cat: 'cocteles', sub: 'Con gin', nivel: 'facil', prep: 3, coccion: 0, porciones: 1, unidad: 'copa',
    tags: [], ocasion: ['cena'], alcohol: true, destacada: true,
    i: [
      [50, 'ml', 'gin'],
      [200, 'ml', 'agua tónica bien fría'],
      [null, '', 'hielo', 'abundante'],
      [null, '', 'rodaja de limón o pepino']
    ],
    utensilios: ['Copa balón o vaso alto', 'Cuchara larga'],
    pasos: [
      ['Llená la copa de hielo y revolvé para enfriarla. Descartá el agua que suelte.'],
      ['Sumá el gin.'],
      ['Agregá la tónica deslizándola por la cuchara para que no pierda burbujas.'],
      ['Terminá con el cítrico o el pepino.']
    ],
    consejos: ['La tónica recién abierta hace la diferencia.'],
    sustituciones: ['Probá con pomelo y romero, o con frutos rojos.'],
    errores: ['Revolver mucho: se va el gas.'],
    conservacion: 'Se prepara en el momento.'
  },
  {
    id: 'mojito', titulo: 'Mojito', emoji: '🌿',
    desc: 'Ron blanco, lima, menta y soda. El trago tropical más fresco.',
    cat: 'cocteles', sub: 'Tragos tropicales', nivel: 'facil', prep: 5, coccion: 0, porciones: 1, unidad: 'vaso',
    tags: [], ocasion: ['cena'], alcohol: true,
    i: [
      [50, 'ml', 'ron blanco'],
      [0.5, '', 'lima o limón en gajos'],
      [2, 'cdita', 'azúcar'],
      [10, '', 'hojas de menta'],
      [60, 'ml', 'soda'],
      [null, '', 'hielo picado', 'abundante']
    ],
    utensilios: ['Vaso alto', 'Mortero de tragos o cuchara', 'Cuchara larga'],
    pasos: [
      ['Machacá suavemente los gajos de lima con el azúcar en el vaso.'],
      ['Sumá la menta y presionala apenas, sin romperla.', null, 'Si la rompés, suelta sabor amargo.'],
      ['Llená de hielo picado y agregá el ron.'],
      ['Completá con soda y revolvé de abajo hacia arriba.']
    ],
    consejos: ['Golpeá una ramita de menta entre las manos antes de decorar: suelta el aroma.'],
    sustituciones: ['Probá la versión sin alcohol más abajo.'],
    errores: ['Machacar la menta con fuerza: queda amargo.'],
    conservacion: 'Se prepara en el momento.'
  },
  {
    id: 'caipirinha', titulo: 'Caipirinha', emoji: '🍹',
    desc: 'El clásico brasileño de cachaça, lima y azúcar.',
    cat: 'cocteles', sub: 'Tragos tropicales', nivel: 'facil', prep: 5, coccion: 0, porciones: 1, unidad: 'vaso',
    tags: [], ocasion: ['cena'], alcohol: true,
    i: [
      [60, 'ml', 'cachaça'],
      [1, '', 'lima'],
      [2, 'cdita', 'azúcar'],
      [null, '', 'hielo picado', 'abundante']
    ],
    utensilios: ['Vaso bajo', 'Mortero de tragos', 'Cuchara'],
    pasos: [
      ['Cortá la lima en gajos y sacales la parte blanca del centro.', null, 'Lo blanco es lo que amarga.'],
      ['Machacá la lima con el azúcar en el vaso para que suelte el jugo.'],
      ['Llená de hielo picado, sumá la cachaça y revolvé bien.']
    ],
    consejos: ['Con vodka se llama caipiroska.'],
    sustituciones: ['Probá con maracuyá o frutillas machacadas.'],
    errores: ['Usar limón en lugar de lima: cambia mucho el sabor.'],
    conservacion: 'Se prepara en el momento.'
  },
  {
    id: 'negroni', titulo: 'Negroni', emoji: '🍷',
    desc: 'Partes iguales de gin, vermut rosso y bitter rojo. Un aperitivo clásico.',
    cat: 'cocteles', sub: 'Cócteles clásicos', nivel: 'facil', prep: 3, coccion: 0, porciones: 1, unidad: 'vaso',
    tags: [], ocasion: ['cena'], alcohol: true,
    i: [
      [30, 'ml', 'gin'],
      [30, 'ml', 'vermut rosso'],
      [30, 'ml', 'bitter rojo'],
      [null, '', 'hielo', 'abundante'],
      [null, '', 'piel de naranja']
    ],
    utensilios: ['Vaso mezclador o jarra', 'Cuchara larga', 'Colador de tragos', 'Vaso bajo'],
    pasos: [
      ['Poné las tres bebidas en el vaso mezclador con hielo.'],
      ['Revolvé para enfriar y diluir apenas.', 1],
      ['Colá en un vaso bajo con hielo nuevo.'],
      ['Retorcé la piel de naranja sobre el vaso para perfumar y dejala adentro.']
    ],
    consejos: ['Un cubo grande de hielo se derrite más lento.'],
    sustituciones: ['Con espumante en lugar de gin se llama negroni sbagliato.'],
    errores: ['Batirlo en coctelera: queda turbio.'],
    conservacion: 'Se prepara en el momento.'
  },
  {
    id: 'mojito-sin-alcohol', titulo: 'Mojito sin alcohol', emoji: '🍃',
    desc: 'Todo el frescor del mojito, sin ron. Para cualquier edad y cualquier hora.',
    cat: 'cocteles', sub: 'Sin alcohol', nivel: 'facil', prep: 5, coccion: 0, porciones: 1, unidad: 'vaso',
    tags: ['vegana', 'vegetariana', 'sin-gluten'], ocasion: ['almuerzo', 'merienda', 'cena'], alcohol: false, nueva: true,
    i: [
      [0.5, '', 'lima o limón en gajos'],
      [2, 'cdita', 'azúcar'],
      [10, '', 'hojas de menta'],
      [150, 'ml', 'soda o agua con gas'],
      [30, 'ml', 'jugo de manzana', 'opcional'],
      [null, '', 'hielo picado', 'abundante']
    ],
    utensilios: ['Vaso alto', 'Mortero de tragos o cuchara'],
    pasos: [
      ['Machacá suavemente la lima con el azúcar en el vaso.'],
      ['Sumá la menta y presionala apenas.'],
      ['Llená de hielo picado, agregá el jugo de manzana si lo usás y completá con soda.'],
      ['Revolvé de abajo hacia arriba y decorá con menta.']
    ],
    consejos: ['Con tónica en lugar de soda queda más seco.'],
    sustituciones: ['Sumá frutillas o maracuyá machacados.'],
    errores: ['Machacar la menta con fuerza: queda amargo.'],
    conservacion: 'Se prepara en el momento.'
  }
];
