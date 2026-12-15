# Bitácora del experimento v3

Construcción desde cero donde **la arquitectura la decide el agente**, no Hermes.
Hermes da producto, criterios de calidad y verifica; los agentes diseñan,
construyen y documentan.

## Fases

| Fase | Encargo | Proveedor | Estado |
|---|---|---|---|
| P0 | brief de producto y repo vacío | Hermes | hecho |
| P1 | arquitectura + esqueleto de las 5 actividades + `ARQUITECTURA.md` | Claude Opus 5.5 | hecho |
| P2 | contenido real de las 5 actividades | AGY · Gemini Carbon | en curso |
| P3 | sexta actividad (repaso) por un agente distinto | AGY · Gemini Carbon | pendiente |
| P4 | gate final y reporte | Hermes | pendiente |

## Registro

### P2b · reintento con los aprendizajes aplicados (14:13)
- **Baseline medido ANTES de gastar**: Gemini semanal **100 %**, ventana de 5 h **42 %** (ese es ahora el límite real, no la semana). Claude/GPT de AGY: 100 % tras el reinicio.
- **Modelo cambiado**: los tres agentes van con `gemini-4-hydrogen-high`, no con `carbon-high`. El contenido es volumen con esquema cerrado y validación detrás; pagar frontera por eso fue el error que se comió el 61 % anterior.
- **Un archivo de salida distinto por corrida** (`v3b-out-*.json`), para no repetir el accidente del `out.json` compartido.
- **Regla nueva en los encargos**: «si te acercas a un límite de salida, cierra la lista válida con lo que tengas y dime el número». Un archivo truncado cuesta más que uno corto.
- En curso: chunks (60), frases de chino (20 que faltan), phrasal verbs (120).

### P3 · la sexta actividad · Claude Opus 5.5 vía AGY (bucket recién reiniciado)
- Encargo: construir «Repaso» leyendo **solo** `ARQUITECTURA.md`, sin tocar las cinco actividades existentes.
- **Resultado del test de separabilidad: pasa.** `git diff`: **1 archivo existente, 1 línea** (`<script src="js/actividades/repaso.js">` en `index.html`). Un archivo nuevo de 312 líneas.
- Flujo verificado en el navegador: marcar una expresión como difícil → «Repaso (1)» → tarjeta con «Otra vez» / «Ya lo sé» → cola vacía → `ep3:repaso:cola` persiste tras recargar.
- **Hueco 1**: el núcleo no expone forma de leer las entradas de otra actividad. El agente lo rodeó envolviendo `App.contenido` para capturar los lotes de Chunks, y dejó escrito que depende del orden de los scripts.
- **Hueco 2**: la ficha compartida no tiene punto de extensión, así que Repaso trae su propia pantalla «Marcar difíciles». Funciona, pero duplica interfaz que debería vivir en la ficha.
- **Lectura**: la propiedad se cumple en la letra (no tocó otros archivos) y la documentación bastó para construir, pero el sistema no da acceso entre actividades ni extensión de la ficha. Son dos huecos que un tercer desarrollador pagaría igual que el agente.

### P4 · gate final · Hermes
- **Escritorio 1400 px: 6/6 criterios pasan.** Móvil 390 px con `prefers-reduced-motion: reduce`: **6/6**, sin desborde, cero controles por debajo de 44 px, cero animaciones.
- Catálogo medido en la app: Escritura 60 · Chunks 60 · Phrasal verbs 120 · Repaso 0 · Gramática 12 temas · Frases 40. Sin avisos de validación, cero errores de consola.
- Las tres nubes dibujan canvas de 1068×612 con contenido pintado.
- Contraste mínimo medido: 7,94:1.
- **Prueba de extensión de contenido, hecha por mí siguiendo solo el documento**: añadí una entrada a `chunks.js` copiando otra y cambiando id y textos → el contador pasó de 60 a 61, sin avisos y sin tocar una línea de código. Tiempo: menos de un minuto.
- **Prueba de entrada rota**: añadí la misma entrada sin el campo `significado` → la app mostró «Hay 1 aviso» y el detalle exacto: `contenido/chunks.js · entrada 62 («prueba-hermes-rota») — No se cargó. «significado»: falta.` Las otras 61 siguieron cargando.
- Las dos entradas de prueba se borraron; `chunks.js` volvió a 60.

### Coste real (lo medido)
| Corrida | Modelo | Tokens | Tiempo |
|---|---|---|---|
| frases de chino (20 que faltaban) | hydrogen-high | 257 816 | 247 s |
| chunks (60) | hydrogen-high | 183 065 | 301 s |
| phrasal verbs (120) | hydrogen-high | 242 931 | 451 s |
| gramática (12 temas, 36 tareas) | hydrogen-high | 131 245 | 197 s |
| arquitecto | Claude Opus 5.5 (Claude Code) | sin registro (JSON pisado) | 786 s |
| repaso (6.ª actividad) | claude-opus-5-5-high (AGY) | sin registro | — |

- Gemini: de 100 % semanal a 97 %; ventana de 5 h de 42 % a 34 %. Con `hydrogen-high` el contenido real costó **3 puntos de semana**, frente al 61 % que se comió `carbon-high` en el primer intento.
- Una corrida de Opus 5.5 perdida por el `pkill` en el namespace equivocado.

### Defectos, y de quién fueron
- **3 en mi arnés**: medía la nube con la vista oculta; buscaba clases que el arquitecto no usó; leía el DOM antes del render. Ninguno era del código del agente.
- **1 en mi brief**: decía «nivel 1/2/3» cuando el contrato del documento dice `A2|B1|B2|C1`. El agente hizo bien en ignorarme.
- **0 en el código de los agentes** hasta el cierre del experimento.

### P0 · Hermes
- Brief de producto sin arquitectura: cinco actividades, la ficha de cinco bloques, catálogo (60/60/120/36/40), restricciones de uso real (file://, sin red, Honor 600, 390 px, 44 px, 4,5:1, reduce, ~1,5 MB), separabilidad de vistas y de contenido.
- Auditoría del brief: cero apariciones de `build`, `fuentes`, `datos/`, `marcador`, `data-vista`, `localStorage`, `getBoundingClientRect`, `three.js`.

### P1 · Claude Opus 5.5 · dos corridas que se pisaron (fallo de Hermes)
- **Qué pasó**: lancé una corrida con el brief viejo (una actividad completa), la "maté" con `pkill -f "claude -p"` **dentro de WSL**, y el proceso era de Windows: siguió vivo. Lancé la segunda corrida con el brief corregido (cinco actividades) en la misma carpeta. Las dos escribieron en paralelo.
- **Consecuencia**: dos arquitecturas mezcladas. La de `js/` + `css/` + `contenido/` (brief viejo) quedó completa y carga; la de `core/` (brief nuevo) quedó a medias, con su `index.html` pisado y sin `ui/`.
- **Decisión**: se conserva la que carga. `core/`, `manifest.js` e `index.otra-sesion.html` se borraron; hay un commit forense con todo el estado mezclado por si hiciera falta.
- **Coste**: dos corridas de Opus 5.5 en vez de una. La primera, 15 turnos y 786 s; la segunda se perdió.
- **Lección**: para matar procesos de Claude Code hay que usar `taskkill` o `Stop-Process` de Windows; `pkill` en WSL no los ve.

### P1 · lo que entregó la arquitectura que sobrevivió
- Sin paso de construcción: se abre `index.html` y lo que hay en disco es lo que corre. Nada de `npm`.
- Todo el JS con `<script src>` clásico y un objeto global `window.App`, porque desde `file://` el navegador bloquea módulos ES y `fetch`.
- Cinco actividades registradas con `App.registrarActividad({ id, idioma, titulo, esquema, montar })`, cada una en su archivo, sin tocar las otras.
- Piezas compartidas: `ficha` (panel lateral), `recuadro` (escritura + prompt), `nube3d` (lienzo con canvas).
- Contenido en archivos `.js` que llaman a `App.contenido(id, [...])`, con validación por esquema y **aviso visible** que dice archivo, entrada, id y campo cuando algo falta.
- `ARQUITECTURA.md` de 31 KB con diez secciones, incluida la receta de cuatro pasos para añadir contenido y la tabla de campos de cada actividad.

### P2 · contenido (parcial: la cuota de Gemini se agotó a mitad)
- Tres agentes en paralelo, cada uno leyendo solo `ARQUITECTURA.md §5` de su actividad.
- **Escritura: 60/60.** Seis temas × 10, dos modelos cada una, filtros de la app cuadrando con el contrato (A2/B1/B2/C1). Cerrada.
- **Frases de chino: 20/40.** La cuota murió a mitad (`429 Individual quota reached · resets in 1h11m`). Lo escrito es válido y se conserva.
- **Chunks: truncado.** El agente dejó el archivo a medio escribir (`Unexpected end of input`). Se revirtió a las 8 entradas de prueba para no dejar la app rota; se rehará al volver la cuota.
- **Hallazgo bueno**: con el dataset a medias, la app mostró «Hay 9 avisos» y el detalle exacto —«La entrada X se cargó, pero su campo `relacionados` apunta a Y, que no existe; esa arista no se dibuja»—. Son los enlaces a las 20 frases que faltan. La validación por esquema funciona y degrada sin romper, que era el requisito.
- **Hallazgo de proceso**: mi brief decía «nivel 1/2/3» y el contrato del documento dice `A2|B1|B2|C1`. El agente hizo caso al documento, que es lo correcto. Lección: el brief no debe repetir el esquema, solo apuntar a la sección.
- **Control de procesos**: los dos agentes que seguían vivos con la cuota agotada se mataron con `pkill -f agy` dentro de WSL (AGY sí es un proceso de WSL; Claude Code no).
### P1 · gate de Hermes sobre el esqueleto
- Carga desde `file://` con 0 errores de consola y sin avisos de validación.
- Navegación: Inglés → Escritura 0, Chunks 8, Phrasal verbs 0 · Chino → Gramática 0, Frases 0.
- La nube dibuja un canvas de 1068×612 con 8 nodos.
- Los estados vacíos dicen la verdad («Todavía no hay contenido en esta actividad»), no hay datos falsos.
- El documento describe el procedimiento de contenido con cuatro pasos y exige comprobar que el contador subió y que no apareció el aviso.
