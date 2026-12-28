# Sabor en Casa 🍳

Recetario personal de comidas, bebidas, postres y cócteles, hecho con HTML, CSS y JavaScript, sin instalar nada.
Sigue el documento de planificación *Sabor en Casa · Proyecto web gastronómico*: identidad visual verde, dorado, crema y terracota, recetas por nivel y un modo de cocina paso a paso.

## Cómo usarlo

1. Descargá el repositorio (botón **Code → Download ZIP**) o clonalo.
2. Abrí `index.html` con doble clic. Funciona directo desde la computadora o el celular, sin servidor.

Todo lo que guardás (favoritos, lista de compras, historial, notas y recetas propias) queda en el navegador que usás. Desde **Favoritos → Preferencias** o desde el **Panel** podés descargar una copia y cargarla en otro dispositivo.

## Páginas

| Página | Qué tiene |
| --- | --- |
| `index.html` | Portada con “Cociná algo delicioso hoy”, buscador, categorías, destacadas, novedades y recetas por nivel |
| `recetas.html` | Catálogo completo con buscador, filtros (categoría, subcategoría, nivel, tiempo, ocasión, alimentación, ingredientes que querés o no querés, porciones) y orden |
| `cocina.html`, `bebidas.html`, `postres.html`, `cocteles.html` | Cada categoría con sus subcategorías. Cócteles pide confirmar 18+ y separa las opciones sin alcohol |
| `mundo.html` | Recetas del mundo de TheMealDB, TheCocktailDB y Spoonacular, buscadas en español y traducidas |
| `niveles.html` | Recetas fáciles, intermedias y difíciles, con el criterio de cada nivel |
| `receta.html?id=…` | Ficha completa: tiempos separados, porciones ajustables, ingredientes, utensilios, pasos, consejos, sustituciones, errores frecuentes, conservación, seguridad, notas y relacionadas |
| `modo-cocina.html?id=…` | Un paso por pantalla, progreso en %, temporizadores con aviso sonoro, casillas de ingredientes y pasos, ajuste de porciones y pantalla siempre encendida si el navegador lo permite |
| `con-lo-que-tenes.html` | Ingresás lo que tenés y separa las recetas que podés hacer ya de las que necesitan alguna compra |
| `favoritos.html` | Favoritos, lista de compras, historial, notas y preferencias |
| `contacto.html` | Consultas, sugerencias y reportes, guardados en el navegador |
| `admin.html` | Panel para crear, editar, publicar o despublicar, destacar y eliminar recetas, con resumen de visitas |
| `privacidad.html` | Qué se guarda y cómo |

## Recetas del mundo

`mundo.html` busca en tres servicios gratuitos y pasa cada receta al formato del sitio, así funcionan la ficha, las porciones, el modo cocina y los favoritos.

| Servicio | Qué trae | Qué necesita |
| --- | --- | --- |
| [TheMealDB](https://www.themealdb.com) | Comidas y postres con foto | Nada: usa la clave pública de prueba, pensada para proyectos personales |
| [TheCocktailDB](https://www.thecocktaildb.com) | Tragos con y sin alcohol | Nada. Algunos tragos ya traen los pasos en español |
| [Spoonacular](https://spoonacular.com/food-api) | Recetas con tiempos, porciones y búsqueda por varios ingredientes | Una clave gratis (hay que crear cuenta). El plan gratis da 50 puntos por día |

Las tres devuelven las recetas en inglés. La traducción al español es gratis y sale de:

1. **El traductor integrado de Chrome** (Chrome 138 o más nuevo en la computadora): funciona en tu equipo y no tiene límite.
2. **MyMemory**, si el navegador no trae traductor: no pide cuenta, pero tiene un límite de unos 5000 caracteres por día, que alcanza para 2 o 3 recetas.

Lo traducido queda guardado en el navegador, así cada receta se traduce una sola vez. La dificultad y el tiempo de estas recetas son estimados, porque las fuentes no los indican.

La clave de Spoonacular se carga en **Favoritos → Preferencias** y queda solo en tu navegador. **No la pongas en el código**: este repositorio es público.

## Agregar recetas

- **Desde el Panel** (`admin.html`): cargás la receta en un formulario y queda en tu navegador.
- **En el código**: sumá un objeto a `js/data.js`. Arriba del archivo está explicado cada campo.
- **Fotos**: las 30 recetas de base muestran la foto del artículo de Wikipedia de cada plato (imágenes libres de Wikimedia Commons, con el crédito en la ficha). La lista de artículos está en `js/fotos.js`. Para usar una foto tuya, guardala en `images/` y poné la ruta en el campo `imagen` (por ejemplo `images/locro.jpg`): esa tiene prioridad. Si no hay foto, se ve una ilustración con el emoji de la receta.

## Estructura

```
index.html, recetas.html, … páginas
css/estilos.css           estilos y diseño adaptable
js/data.js                las 30 recetas de base
js/app.js                 encabezado, pie, tarjetas, favoritos, 18+ y utilidades
js/fotos.js               fotos de Wikipedia para las recetas de base
js/mundo-api.js           conexión con TheMealDB, TheCocktailDB, Spoonacular y la traducción
js/*.js                   la lógica de cada página
images/                   tus fotos
icons/                    ícono del sitio
```

## Más adelante

El documento propone pasar a Next.js, Tailwind y Supabase para tener cuentas, comentarios con moderación y favoritos sincronizados entre dispositivos. Esta versión es la base visual y funcional para uso personal, y las recetas de `js/data.js` se pueden pasar tal cual a una base de datos.

> Las etiquetas “vegetariana” o “sin gluten en sus ingredientes” son orientativas: si tenés celiaquía o alergias, revisá cada etiqueta y cuidá la contaminación cruzada. Beber con moderación; prohibida la venta de alcohol a menores de 18 años.
