# ARQUITECTURA

App personal de estudio de idiomas (inglés B1-B2, chino HSK2). Una sola persona,
sin cuentas, sin backend, sin servidor. Este documento basta para continuarla:
si algo de aquí no coincide con el código, el error está en el código.

Contenido:

1. [Cómo se abre y cómo se construye](#1-cómo-se-abre-y-cómo-se-construye)
2. [Organización del proyecto](#2-organización-del-proyecto)
3. [Cómo arranca](#3-cómo-arranca)
4. [Cómo se registra una actividad nueva](#4-cómo-se-registra-una-actividad-nueva)
5. [Contenido: formato y procedimiento](#5-contenido-formato-y-procedimiento)
6. [Piezas compartidas](#6-piezas-compartidas)
7. [Qué se guarda y dónde](#7-qué-se-guarda-y-dónde)
8. [Reglas que hay que respetar](#8-reglas-que-hay-que-respetar)
9. [Decisiones y por qué](#9-decisiones-y-por-qué)
10. [Comprobación manual](#10-comprobación-manual)

---

## 1. Cómo se abre y cómo se construye

**Abrir:** doble clic en `index.html`. Funciona desde `file://`, sin internet y sin
instalar nada. En el teléfono: copia la carpeta completa y abre `index.html` con
el navegador (Chrome en Android abre archivos locales desde «Archivos» o con
`file:///sdcard/...`).

**Construir:** no hay paso de construcción. No hay `npm`, ni empaquetador, ni nada
que regenerar. Lo que está en la carpeta es lo que corre. Editar un archivo y
recargar la página es todo el ciclo.

Por qué: desde `file://` los navegadores bloquean `import` de módulos ES y
`fetch()` de archivos locales. Por eso:

- todo el JavaScript se carga con `<script src="...">` clásicos (sin `type="module"`);
- el contenido no es JSON: son archivos `.js` que llaman a `App.contenido(...)`;
- todo cuelga de un único objeto global, `window.App`.

No hay librerías externas. Las fuentes son del sistema (ver §6.6). El proyecto
completo pesa decenas de KB, muy por debajo del límite de ~1,5 MB.

---

## 2. Organización del proyecto

```
index.html                  cromo HTML + lista de <script> (el único "registro" físico)
ARQUITECTURA.md             este documento
css/app.css                 una sola hoja: tokens, cromo, piezas compartidas, vistas
js/
  nucleo/
    dom.js                  App.dom.h(), marcado [[ ]], App.ui.encabezado, App.ui.vacio
    validar.js              App.validar(valor, esquema)
    app.js                  registro de actividades y contenido, almacén, avisos,
                            enrutador por hash, conmutador de idioma, navegación
  ui/                       PIEZAS COMPARTIDAS (no saben qué actividad las usa)
    recuadro.js             recuadro de escritura + prompt de revisión (App.ui.recuadro, App.prompt)
    ficha.js                ficha lateral de 5 bloques + su esquema (App.ui.ficha)
    nube3d.js               lienzo de nube 3D con respaldo en lista (App.ui.nube3d)
  vistas/
    nube.js                 fábrica App.vistas.nube(config) -> definición de actividad
  actividades/              UNA ARCHIVO POR ACTIVIDAD
    escritura.js            1 · Escritura (vista propia)
    chunks.js               2 · Chunks (solo configuración de nube)
    phrasal.js              3 · Phrasal verbs (solo configuración de nube)
    gramatica-zh.js         4 · Gramática china (vista propia + medidor)
    frases-zh.js            5 · Frases de chino (solo configuración de nube)
contenido/                  UN ARCHIVO DE CONTENIDO POR ACTIVIDAD
  escritura.js  chunks.js  phrasal.js  gramatica-zh.js  frases-zh.js
```

Capas y dependencias (cada capa solo usa las de arriba):

```
nucleo  ->  ui  ->  vistas  ->  actividades  ->  contenido
```

Una actividad **nunca** usa otra actividad. Las piezas de `ui/` **nunca** mencionan
una actividad por nombre.

Estado del esqueleto:

| # | Actividad | id | Idioma | Vista | Contenido |
|---|-----------|----|--------|-------|-----------|
| 1 | Escritura | `escritura` | en | propia | vacío |
| 2 | Chunks | `chunks` | en | nube | **8 entradas de prueba** |
| 3 | Phrasal verbs | `phrasal` | en | nube | vacío |
| 4 | Gramática | `gramatica-zh` | zh | propia | vacío |
| 5 | Frases | `frases-zh` | zh | nube | vacío |

Las cinco están registradas, aparecen en la navegación y validan su contenido.
Las vacías muestran un estado vacío que dice qué archivo leen. Las vistas de
Escritura y Gramática están completas: en cuanto su archivo de contenido tenga
entradas válidas, se muestran sin tocar código.

---

## 3. Cómo arranca

1. El navegador ejecuta los `<script>` en el orden de `index.html`:
   núcleo → piezas → actividades → contenido.
2. Cada archivo de actividad llama a `App.registrarActividad({...})`.
   Cada archivo de contenido llama a `App.contenido('id', [...])`.
   **Ninguno hace nada más**: solo se apuntan en listas.
3. En `DOMContentLoaded`, `app.js`:
   - valida cada entrada contra el `esquema` de su actividad; las válidas van a
     `actividad.entradas`, las inválidas generan un **aviso visible** y no se cargan;
   - ejecuta `validarConjunto` si la actividad lo define (referencias cruzadas);
   - pinta conmutador de idioma, navegación y avisos;
   - lee el hash (`#/chunks`) y monta esa actividad.
4. Cambiar de actividad = cambiar el hash. Se llama a `desmontar()` de la
   actividad anterior, se vacía `<main>` y se llama a `montar()` de la nueva.

Como todo ocurre en `DOMContentLoaded`, el orden entre archivos de actividad y
de contenido no importa; lo único fijo es que el núcleo y las piezas van antes.

---

## 4. Cómo se registra una actividad nueva

Añadir una actividad **no toca ningún archivo de otra actividad**. Se tocan
exactamente tres cosas:

1. **Crear** `js/actividades/<id>.js`.
2. **Crear** `contenido/<id>.js`.
3. **Añadir dos líneas** en `index.html`: una en el bloque «3 · Actividades» y
   otra en el bloque «4 · Contenido».

Opcional: estilos propios al final de `css/app.css` bajo `[data-actividad="<id>"]`.

### 4.1 El contrato

```js
App.registrarActividad({
  id: 'mi-actividad',     // obligatorio. Minúsculas y guiones. Va en la URL (#/mi-actividad)
                          // y es el prefijo de todo lo que guarda.
  idioma: 'en',           // obligatorio. Clave de App.IDIOMAS ('en' o 'zh').
  titulo: 'Mi actividad', // obligatorio. Texto de la navegación y del <h1>.
  descripcion: '...',     // una frase bajo el título.
  orden: 40,              // posición en la navegación dentro de su idioma (menor = antes).
  esquema: { ... },       // esquema de UNA entrada (ver §5.6). Sin esquema no se valida nada:
                          // no lo omitas.
  validarConjunto: function (entradas) { return ['mensaje', ...]; },  // opcional
  montar: function (raiz, ctx) {         // obligatorio
    // Pinta dentro de `raiz` (un <section> vacío). Nunca fuera.
    // Devuelve { desmontar() } si deja algo vivo (animaciones, listeners en window).
  }
});
```

`ctx` que recibe `montar`:

| Campo | Qué es |
|-------|--------|
| `ctx.actividad` | la definición registrada (con `entradas`, `rechazadas`, `archivo`) |
| `ctx.entradas` | copia de las entradas **ya validadas** |
| `ctx.clave('x')` | `'<id>:x'`, para pasar a `App.ui.recuadro({ clave })` |
| `ctx.leer('x', defecto)` / `ctx.guardar('x', valor)` | almacén con el prefijo de la actividad |

Si `montar` lanza una excepción, la app la atrapa y muestra un aviso en la
página con el mensaje y el archivo; el resto de la app sigue funcionando.

### 4.2 Receta A — actividad de nube (sin escribir vista)

Si la actividad es «explorar entradas en una nube y abrir su ficha», no
escribes vista. Ejemplo completo de un archivo `js/actividades/idioms.js`:

```js
(function () {
  'use strict';
  var App = window.App;
  App.registrarActividad(App.vistas.nube({
    id: 'idioms',
    idioma: 'en',
    titulo: 'Idioms',
    descripcion: 'Modismos del inglés.',
    orden: 40,
    unidad: ['idiom', 'idioms'],
    agrupaciones: [                       // botones "Agrupar por"; el primero es el de inicio
      { campo: 'tema', etiqueta: 'Tema' },
      { campo: 'nivel', etiqueta: 'Nivel' }
    ],
    campos: {                             // se SUMAN al esquema base de la ficha (§5.2)
      tema: { tipo: 'texto' },
      nivel: { tipo: 'opcion', valores: ['A2', 'B1', 'B2', 'C1'] }
    },
    vacio: 'Esta actividad lee contenido/idioms.js y ese archivo todavía no tiene entradas.'
  }));
})();
```

y `contenido/idioms.js`:

```js
App.contenido('idioms', [
  // entradas con el formato de §5.2 + los campos tema y nivel
]);
```

Reglas de la fábrica: todo campo de `agrupaciones` debe existir en `campos` (o
en el esquema base); si no, sale un aviso y esa agrupación se omite. Si el campo
es `opcion`, los grupos salen en el orden de `valores`; si es `texto`, en orden
alfabético. Para una actividad en chino, haz obligatorios `pinyin` y
`descomposicion` redefiniéndolos en `campos` (ver `js/actividades/frases-zh.js`).

### 4.3 Receta B — actividad con vista propia

Si la actividad no es una nube, escribe su `montar`. Esqueleto mínimo que ya
respeta todas las reglas:

```js
(function () {
  'use strict';
  var App = window.App;
  var h = App.dom.h;
  var T = { tipo: 'texto' };

  App.registrarActividad({
    id: 'dictado',
    idioma: 'en',
    titulo: 'Dictado',
    descripcion: 'Escucha mentalmente y escribe.',
    orden: 50,
    esquema: { tipo: 'objeto', campos: { id: { tipo: 'id' }, frase: T, pista: T } },
    montar: function (raiz, ctx) {
      var n = ctx.entradas.length;
      raiz.appendChild(App.ui.encabezado(ctx, n + (n === 1 ? ' frase' : ' frases')));
      if (!n) {
        raiz.appendChild(App.ui.vacio(ctx, 'Esta actividad lee contenido/dictado.js y ese archivo todavía no tiene entradas.'));
        return null;
      }
      ctx.entradas.forEach(function (e) {
        raiz.appendChild(h('article', { class: 'tarea' },
          h('h2', { class: 'tarea-consigna' }, e.pista),
          App.ui.recuadro({
            clave: ctx.clave('borrador:' + e.id),
            idioma: 'en',
            estructura: 'Una frase completa.',
            tarea: e.pista,
            modelos: [{ texto: e.frase }],
            modelosTrasEscribir: true
          })));
      });
      return null;   // no deja nada vivo
    }
  });
})();
```

Qué usar y qué no:

- Crea elementos con `App.dom.h()`; no uses `innerHTML` con contenido (rompe con
  comillas y permite inyectar HTML).
- Cabecera: `App.ui.encabezado`. Estado vacío: `App.ui.vacio` (ya cuenta las
  entradas rechazadas).
- Escritura del alumno: `App.ui.recuadro`. No hagas otro `<textarea>` con su propio
  guardado ni otro generador de prompts.
- Ficha: `App.ui.ficha.abrir(...)`, siempre pasando `origen` para devolver el foco.
- Nube: `App.ui.nube3d(...)` directamente si quieres una nube con otra lógica de
  agrupación; `App.vistas.nube` si la estándar te sirve.
- Si necesitas algo que otra actividad ya tiene (por ejemplo el medidor de
  `gramatica-zh.js`), **muévelo a `js/ui/`** y que ambas lo usen. No lo copies.

### 4.4 Un idioma nuevo

Añade una clave a `App.IDIOMAS` en `js/nucleo/app.js`
(`{ etiqueta: 'Japonés', lang: 'ja' }`), su perfil en `PERFIL` de
`js/ui/recuadro.js` (la primera línea del prompt) y registra actividades con ese
`idioma`. El conmutador lo muestra solo.

---

## 5. Contenido: formato y procedimiento

### 5.0 Procedimiento (igual para las cinco actividades)

1. Abre `contenido/<id-de-la-actividad>.js`.
2. Dentro de la lista `App.contenido('<id>', [ ... ])`, añade un objeto por
   entrada, separados por comas. Lo más seguro: copia una entrada existente
   completa y cámbiale el `id` y los textos.
3. Guarda y recarga `index.html` (F5). **No hay nada que regenerar.**
4. Comprueba que entró:
   - el número junto al nombre de la actividad en la navegación subió;
   - en las nubes, la entrada aparece como nodo (o en «Ver como lista»);
   - **no apareció** el recuadro naranja «Hay N avisos» arriba de la página.
5. Si apareció el aviso, abre «Ver detalle»: dice archivo, número de entrada, id
   y campo exacto (por ejemplo `contenido/chunks.js · entrada 9 («by-the-way»)
   — No se cargó. «uso.situacion»: falta.`). Corrige y recarga.

Si el archivo entero tiene un error de sintaxis de JavaScript (una coma o una
llave de más), el navegador no lo ejecuta: la actividad aparece con 0 entradas y
la consola del navegador (F12) señala la línea. Por eso conviene añadir pocas
entradas por vez y recargar.

Reglas comunes:

- `id`: único dentro de la actividad, minúsculas sin acentos, números y guiones
  (`i-was-wondering-if`). No lo cambies después: los borradores se guardan por id.
- Campos desconocidos son error (`registo` en vez de `registro` no se ignora).
- Textos en español de México, sin emojis. Comillas dentro de un texto: usa la
  otra comilla para delimitar (`"Here's"`) o comillas «latinas».
- Diez entradas = diez objetos más en la lista. Ningún código cambia.
- Varias fuentes para una actividad: puedes crear `contenido/chunks-2.js` con otro
  `App.contenido('chunks', [...])` y añadir su `<script>` en el bloque 4 de
  `index.html`. Los ids no pueden repetirse entre archivos.

### 5.1 Escritura — `contenido/escritura.js`

| Campo | Tipo | Regla |
|-------|------|-------|
| `id` | id | único |
| `tema` | texto | clave del tema: `conditionals`, `used-to`, `comparatives`, `passive`, `reported-speech`, `relative-clauses`. Una clave nueva funciona; se muestra tal cual salvo que añadas su nombre en `TEMAS` de `js/actividades/escritura.js` |
| `nivel` | opción | `A2`, `B1`, `B2`, `C1` |
| `consigna` | texto | qué tiene que hacer |
| `situacion` | texto | la situación concreta |
| `molde` | texto | debe contener al menos un hueco `___` (tres guiones bajos) |
| `modelos` | lista de 2 textos | exactamente dos; se muestran solo cuando ya escribió |

Ejemplo de formato (no está cargado en la app):

```js
{
  id: 'cond-segundo-viaje',
  tema: 'conditionals',
  nivel: 'B1',
  consigna: 'Escribe qué harías en esa situación usando el segundo condicional.',
  situacion: 'Te ofrecen una beca de seis meses en Taipéi, pero tendrías que atrasar tu titulación.',
  molde: 'If I ___, I would ___ because ___.',
  modelos: [
    'If I got that scholarship, I would take it because I could finally practice Chinese every day.',
    'If I had to delay my degree, I would still go because six months is not that long.'
  ]
}
```

### 5.2 Entrada con ficha — `contenido/chunks.js` (base de las tres nubes)

Esquema base, definido en `App.ui.ficha.esquema` (`js/ui/ficha.js`):

| Campo | Tipo | Bloque de la ficha | Regla |
|-------|------|--------------------|-------|
| `id` | id | — | único |
| `texto` | texto | título | la expresión tal cual (etiqueta del nodo) |
| `pinyin` | texto | bajo el título | opcional en inglés; obligatorio en frases-zh |
| `significado` | texto | bajo el título | traducción breve |
| `uso.registro` | texto | 1 · Cuándo y cómo se usa | |
| `uso.situacion` | texto | 1 | |
| `uso.conQuienSi` | texto | 1 | |
| `uso.conQuienNo` | texto | 1 | |
| `porQue` | texto | 2 · Por qué significa eso | origen o lógica cuando la traducción literal engaña |
| `descomposicion` | lista de `{ hanzi, pinyin, significado }` | 2 | opcional en inglés; obligatorio en frases-zh |
| `contexto` | lista de 1 o 2 `{ titulo?, lineas }` | 3 · En contexto | |
| `contexto[].lineas` | lista de `{ quien?, texto, pinyin?, significado? }` | 3 | al menos una línea por contexto debe marcar la expresión con `[[ ]]` |
| `practicas` | lista (mín. 1) de `{ consigna, estructura, modelo, modeloPinyin?, modeloSignificado? }` | 4 · Escribe tú | un recuadro por práctica; el modelo queda oculto hasta pedirlo |
| `relacionados` | lista de ids | aristas punteadas | opcional; un id inexistente genera aviso pero la entrada se carga |

El bloque 5 (botón de prompt) no lleva datos propios: lo arma el recuadro con la
consigna, la expresión (`texto` + `pinyin` + `significado`), la `estructura` y lo
que escribió el alumno.

Campos propios de **chunks** (`js/actividades/chunks.js`):

| Campo | Tipo | Valores |
|-------|------|---------|
| `tipo` | opción | `apertura`, `conector`, `atenuador`, `fórmula` |
| `funcion` | texto | libre, corto (`matizar`, `pedir con cortesía`). Mismo texto = mismo grupo: cuida la ortografía |
| `registro` | opción | `informal`, `neutro`, `formal` |
| `tema` | texto | libre, corto |
| `nivel` | opción | `A2`, `B1`, `B2`, `C1` |

Las 8 entradas de `contenido/chunks.js` son el ejemplo de referencia: dos por
tipo, con uno y con dos contextos, con una y con dos prácticas, con y sin
`relacionados`.

### 5.3 Phrasal verbs — `contenido/phrasal.js`

Esquema base de §5.2 más:

| Campo | Tipo | Valores |
|-------|------|---------|
| `particula` | texto | `up`, `out`, `off`, `up with`... |
| `verbo` | texto | verbo base: `give`, `look`... |
| `tipo` | opción | `intransitivo`, `separable`, `inseparable`, `de tres palabras` |
| `tema` | texto | libre, corto |
| `nivel` | opción | `A2`, `B1`, `B2`, `C1` |

### 5.4 Gramática china — `contenido/gramatica-zh.js`

| Campo | Tipo | Regla |
|-------|------|-------|
| `id` | id | `le`, `guo`, `shi-de`, `bi`... **No cambiarlo**: el medidor se guarda por id |
| `tema` | texto | la estructura en hanzi: `了`, `是…的` |
| `titulo` | texto | nombre en español: «了 de acción completada» |
| `regla` | texto | la regla explicada |
| `nota` | texto | opcional; una aclaración bajo la regla |
| `tareas` | lista de **exactamente 3** | |
| `tareas[].consigna` / `situacion` / `molde` | texto | el molde en hanzi con huecos |
| `tareas[].vocabulario` | lista (mín. 1) de `{ hanzi, pinyin, significado }` | |
| `tareas[].modelos` | lista de **exactamente 2** `{ hanzi, pinyin, significado }` | ocultos hasta que escribe |
| `fallos` | lista de textos (mín. 2) | opcional: sustituye las opciones de «¿En qué se rompió?» para este tema |

El orden de los temas en pantalla es el orden en el archivo.

### 5.5 Frases de chino — `contenido/frases-zh.js`

Esquema base de §5.2, con `pinyin` y `descomposicion` **obligatorios**, más:

| Campo | Tipo | Valores |
|-------|------|---------|
| `funcion` | opción | `pedir`, `disculparse`, `opinar`, `quedar`, `cerrar` |
| `registro` | opción | `informal`, `neutro`, `formal` |
| `nivel` | opción | `HSK1`, `HSK2`, `HSK3`, `HSK4` |

En `contexto[].lineas[]` usa `pinyin` y `significado` para cada línea; marca la
frase con `[[ ]]` en `texto` (y, si quieres, también en `pinyin`).

### 5.6 Lenguaje de esquemas (para quien escribe actividades)

Definido en `js/nucleo/validar.js`:

```js
{ tipo: 'texto' }                          // cadena no vacía
{ tipo: 'texto', contiene: '___' }
{ tipo: 'id' }
{ tipo: 'numero', min: 1, max: 10 }
{ tipo: 'opcion', valores: ['A2', 'B1'] }
{ tipo: 'lista', de: <esquema>, min: 1, max: 3 }
{ tipo: 'objeto', campos: { nombre: <esquema> } }   // campos extra = error
// en cualquiera:
opcional: true
comprobar: function (valor) { return 'mensaje' o null; }   // solo corre si lo demás pasó
```

`App.validar(entrada, esquema)` devuelve la lista de mensajes; vacía = válida.

---

## 6. Piezas compartidas

Las tres piezas grandes viven en `js/ui/`. Ninguna sabe qué actividad la usa;
todo lo que necesitan les llega por parámetros. Se usan llamándolas, nunca
copiándolas.

### 6.1 Ficha lateral — `js/ui/ficha.js`

```js
App.ui.ficha.abrir({
  entrada: e,                  // cumple App.ui.ficha.esquema (§5.2)
  actividad: ctx.actividad,    // usa id, idioma, titulo
  meta: ['conector', 'neutro', 'B2'],   // línea superior
  origen: elementoClicado      // recibe el foco al cerrar
});
App.ui.ficha.cerrar(true);     // true = devolver el foco a `origen`
```

- Es un `<aside id="ficha">` fijo a la derecha (pantalla completa en móvil). No es
  modal: el resto de la página sigue usable.
- Cinco bloques en orden fijo: uso, por qué, contexto, escribe tú (un recuadro por
  práctica), y el botón de prompt en la esquina de cada recuadro.
- `Esc` la cierra y devuelve el foco al nodo. Al cambiar de actividad se cierra sola.
- En `idioma: 'zh'` usa la fuente china, muestra pinyin, la descomposición y las
  líneas de pinyin y significado de cada diálogo.
- Borradores: `<actividad>:<idEntrada>:practica:<n>`.

### 6.2 Recuadro de escritura y prompt — `js/ui/recuadro.js`

```js
App.ui.recuadro({
  clave: ctx.clave('borrador:' + id),   // dónde se guarda el borrador
  idioma: 'en',                         // 'en' | 'zh'
  etiqueta: 'Tu frase',
  consigna: '...',                      // opcional, se muestra arriba
  estructura: 'If I ___, I would ___.', // se muestra y va al prompt
  tarea: '...', situacion: '...', expresion: '...',   // van al prompt
  modelos: [{ texto, pinyin?, significado? }],
  modelosTrasEscribir: true             // el botón de modelos se habilita al escribir
}) // -> HTMLElement
```

- Guarda el borrador 300 ms después de dejar de teclear y al salir del campo.
- «Copiar prompt» (esquina inferior derecha del campo) arma con
  `App.prompt.construir(...)` un texto en español: perfil del alumno (B1-B2 o
  HSK2), tarea, situación, expresión, estructura, lo escrito, y qué revisar. Si
  no escribió nada, el prompt pide una pista en vez de la respuesta.
- Copia con `navigator.clipboard`; si el navegador lo impide (frecuente en
  `file://`), intenta `execCommand('copy')`; si también falla, muestra el prompt
  seleccionado en un campo para copiarlo a mano. Nunca falla en silencio.

### 6.3 Lienzo de nube — `js/ui/nube3d.js`

```js
var nube = App.ui.nube3d(contenedor, {
  clave: ctx.clave('nube'), idioma: 'en',
  nodos: [{ id, etiqueta }],
  aristas: [[idA, idB]],
  alActivar: function (id, elemento) { /* abrir ficha */ }
});
nube.agrupar({ grupos: [{ clave, etiqueta }], grupoDe: { idNodo: claveGrupo } });
nube.destruir();   // obligatorio en desmontar()
```

Cómo funciona:

- **Sin librerías.** Proyección en perspectiva propia: cámara a distancia 3,4 del
  centro, que orbita (yaw/pitch). Los nodos son `<button>` reales posicionados con
  `transform`; las aristas se dibujan en un `<canvas>` detrás, recalculadas cada
  cuadro con las posiciones ya proyectadas.
- **Profundidad:** escala 0,8–1,15 y opacidad del punto 0,35–1 según la distancia
  a la cámara. La opacidad del texto solo baja hasta 0,8 para no perder contraste.
- **Disposición:** los centros de grupo se reparten sobre una esfera (espiral de
  Fibonacci); los nodos de cada grupo, sobre una esfera pequeña alrededor de su
  centro. Todo se normaliza a radio 1. Cada nodo tiene una arista a su centro de
  grupo; `relacionados` añade aristas punteadas.
- **Interacción:** arrastrar orbita; rueda o pellizco hacen zoom (0,6×–2,8×);
  clic, Enter o Espacio abren la ficha. Un arrastre que termina sobre un nodo no
  lo abre. Con teclado, dentro de la nube: flechas giran, `+`/`-` acercan.
  Botones visibles: Alejar, Acercar, Pausar giro, Ver como lista.
- **Giro automático:** lento; se pausa mientras el ratón está sobre la nube, el
  foco está dentro o hay un dedo tocándola.
- **Criterio contra el solapamiento de etiquetas** (vale en cualquier cámara,
  incluida la de inicio): en cada cuadro se ordenan los nodos del más cercano al
  más lejano. Primero se colocan las etiquetas de grupo; luego cada etiqueta de
  nodo se muestra solo si su rectángulo no choca con uno ya colocado y cabe dentro
  del lienzo. Si choca, se **oculta su texto** y queda solo el punto de color. Así
  el más cercano siempre gana y nunca hay dos textos encimados. El nodo con foco o
  bajo el ratón siempre muestra su etiqueta. Para leer las ocultas: girar, acercar
  o «Ver como lista».
- **Movimiento reducido** (`prefers-reduced-motion`): sin giro automático (el
  botón desaparece y una nota lo explica), reagrupar es instantáneo y la ficha no
  se anima. Se puede seguir girando a mano.
- **Sin 3D:** si no hay `canvas` 2D o `requestAnimationFrame`, la nube se muestra
  directamente como lista agrupada (2D, legible, mismos botones y misma ficha).
  El usuario también puede elegir la lista; la elección se guarda.
- **Colores:** el grupo n usa `--g(n mod 8)` de `app.css`. El color solo distingue
  grupos; el amarillo `--foco` solo marca foco y selección.

### 6.4 Fábrica de nube — `js/vistas/nube.js`

`App.vistas.nube(config)` combina 6.1 + 6.3 + barra «Agrupar por» + estado vacío
+ validación de `relacionados`. Ver §4.2.

### 6.5 Núcleo — `js/nucleo/`

- `App.almacen.leer(clave, defecto)` / `guardar(clave, valor)`: JSON en
  `localStorage` con prefijo `ep3:`. Si el navegador no deja guardar, usa memoria y
  muestra un aviso honesto.
- `App.aviso(donde, mensaje)`: añade un aviso al recuadro visible de arriba. Úsalo
  para cualquier problema de datos o configuración. No uses `console.error`: la
  regla es «sin errores de consola» y el usuario no abre la consola.
- `App.dom.h(etiqueta, atributos, ...hijos)`: `class`, `text`, `on<evento>`,
  `style: { '--var': valor }`, booleanos (`hidden: true`), `null` se ignora.
- `App.dom.marcado(texto)`: convierte `[[x]]` en `<mark>x</mark>` sin `innerHTML`.

### 6.6 Estilo — `css/app.css`

- Oscuro y sobrio. Serif para títulos (`--serif`), sans para texto (`--sans`), mono
  para metadatos y pinyin (`--mono`), fuente china en `--han`. Todas son fuentes
  del sistema: no se descarga nada.
- Clases reutilizables: `.boton` (44 px mínimo), `.barra`, `.selector`, `.chip`,
  `.vacio`, `.tarea`, `.mono`, `.han`, `.pinyin`.
- Estados: `aria-pressed="true"` y `aria-current="page"` se pintan con `--foco`.
- Contraste medido sobre `--fondo`: `--texto` 15,6:1, `--tenue` 7,6:1, colores de
  grupo por encima de 7:1. Si cambias un color, comprueba ≥ 4,5:1.

---

## 7. Qué se guarda y dónde

Todo en `localStorage` del navegador, prefijo `ep3:`. Sobrevive a recargar.
Es local a ese navegador y dispositivo (portátil y teléfono no se sincronizan).

| Clave | Contenido |
|-------|-----------|
| `ep3:idioma` | `"en"` o `"zh"` |
| `ep3:ultima:<idioma>` | última actividad abierta en ese idioma |
| `ep3:<actividad>:agrupar` | agrupación elegida en una nube |
| `ep3:<actividad>:nube:modo` | `"3d"` o `"lista"` |
| `ep3:<actividad>:<idEntrada>:practica:<n>` | borrador de una práctica de ficha |
| `ep3:escritura:borrador:<id>` | borrador de una tarea de escritura |
| `ep3:escritura:tema`, `:nivel`, `:pos:<tema>:<nivel>` | filtros y posición |
| `ep3:gramatica-zh:tema` | tema abierto |
| `ep3:gramatica-zh:medidor:<id>` | `{ nivel: 1-10, historial: [{ fecha, resultado, fallo }] }` (últimos 20) |
| `ep3:gramatica-zh:borrador:<id>:<n>` | borrador de la tarea n de un tema |

Consecuencia: **no cambies ids** de entradas ni de actividades con progreso; si lo
haces, ese progreso queda huérfano (no se rompe nada, solo se pierde).

---

## 8. Reglas que hay que respetar

1. **Desde `file://` y sin red.** Nada de `type="module"`, `fetch`, CDNs, fuentes web
   ni imágenes remotas. Una librería solo entra si va dentro del repo y el total
   sigue bajo ~1,5 MB.
2. **Sin errores de consola.** Los problemas se muestran con `App.aviso` o en la
   propia vista.
3. **Contenido fuera del código.** Una entrada es un objeto en `contenido/`. Si para
   añadir entradas hay que editar una vista, el diseño se rompió.
4. **Nada mal formado se ignora en silencio.** Toda actividad declara `esquema`.
5. **Una actividad no toca a otra.** Lo compartido vive en `js/ui/` o `js/vistas/`.
   Si dos actividades necesitan lo mismo, se sube a `ui/`, no se copia.
6. **Accesible con el pulgar y el teclado.** Controles ≥ 44 px, sin desborde
   horizontal a 390 px, contraste ≥ 4,5:1, foco visible, `Esc` cierra la ficha y
   devuelve el foco.
7. **`prefers-reduced-motion`:** sin giro automático ni transiciones.
8. **Español de México, directo, sin emojis**, sin texto de relleno, sin datos
   inventados. Un estado vacío dice qué falta y dónde.
9. **Crear DOM con `App.dom.h`**, nunca `innerHTML` con texto de contenido.
10. **`desmontar()`** debe liberar todo lo que la vista dejó vivo (la nube lo hace con
    `nube.destruir()`).

---

## 9. Decisiones y por qué

- **Scripts clásicos + objeto global `App`.** Es lo único que carga desde `file://`
  en todos los navegadores sin servidor. El costo (un global) se contiene con un
  solo namespace y funciones de registro.
- **Contenido como `.js`, no `.json`.** `fetch` de JSON local está bloqueado. Un `.js`
  que llama a `App.contenido` permite además comentarios y comillas simples.
- **Sin paso de construcción.** El usuario no usa terminal. Cualquier generador haría
  que «añadir contenido» dependiera de una herramienta; así basta un editor de texto.
- **Registro explícito en `index.html`.** Sin servidor no se puede listar una
  carpeta. Una línea por archivo, en bloques comentados, es lo más simple que
  funciona; añadir una actividad toca esas líneas y ningún archivo de otra actividad.
- **Validación en el navegador al arrancar.** No hay otra herramienta disponible y así
  el error aparece justo donde se mira: en la app.
- **3D propio, sin three.js.** Para unos cientos de nodos con texto, botones DOM +
  canvas de aristas bastan, pesan unas 400 líneas y conservan foco, teclado y
  lector de pantalla. Una librería WebGL pesaría más de 500 KB y pintaría el texto
  en un canvas inaccesible.
- **Nube de chunks como actividad completa.** Ejercita todas las piezas
  compartidas a la vez (nube 3D, ficha, recuadro, prompt, validación) y, al ser solo
  configuración, demuestra que phrasal y frases de chino tampoco necesitan código.
- **Ficha como panel, no modal.** Lo pide el diseño; además permite seguir viendo la
  nube en escritorio.

---

## 10. Comprobación manual

Después de cualquier cambio:

1. Doble clic en `index.html`. Abre F12 → Consola: debe estar vacía.
2. Inglés → Chunks: aparecen 8 nodos y el contador dice 8. No hay recuadro de avisos.
3. Clic en un nodo → la ficha muestra los bloques 1 a 4, cada práctica con su
   recuadro y «Copiar prompt». Escribe algo, recarga: el borrador sigue ahí.
4. `Esc` cierra la ficha y el foco vuelve al nodo (se ve el contorno amarillo).
5. «Agrupar por» cada opción; «Ver como lista» y de vuelta a 3D.
6. Herramientas de desarrollo → modo dispositivo 390 px de ancho: sin barra de
   desplazamiento horizontal; la ficha ocupa la pantalla y se cierra con «Cerrar».
7. Emula `prefers-reduced-motion: reduce` (F12 → Rendering): la nube no gira sola y
   aparece la nota.
8. Prueba de validación: en `contenido/chunks.js` borra temporalmente
   `porQue` de una entrada y recarga. Debe aparecer «Hay 1 aviso» con el archivo,
   el número de entrada, el id y «porQue: falta», y el contador debe bajar a 7.
   Deshaz el cambio.
9. Chino → Gramática y Frases: estado vacío que nombra su archivo de contenido.
