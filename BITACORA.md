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

### P1 · gate de Hermes sobre el esqueleto
- Carga desde `file://` con 0 errores de consola y sin avisos de validación.
- Navegación: Inglés → Escritura 0, Chunks 8, Phrasal verbs 0 · Chino → Gramática 0, Frases 0.
- La nube dibuja un canvas de 1068×612 con 8 nodos.
- Los estados vacíos dicen la verdad («Todavía no hay contenido en esta actividad»), no hay datos falsos.
- El documento describe el procedimiento de contenido con cuatro pasos y exige comprobar que el contador subió y que no apareció el aviso.
