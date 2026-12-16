# english-practice-v3

App personal para practicar inglés y chino. **Sin paso de construcción:** se abre
`index.html` desde el disco y lo que hay en la carpeta es lo que corre. Sin
servidor, sin frameworks, sin red en tiempo de ejecución.

**En línea:** https://jcamacha.github.io/english-practice-v3/

## Qué hay

| Actividad | Contenido |
|---|---|
| Escritura (inglés) | 60 tareas de creación libre con molde y prompt para que una IA corrija |
| Chunks (inglés) | nube de 60 expresiones, agrupables por cinco criterios |
| Phrasal verbs | nube de 120 verbos con partícula |
| Gramática china | temas desde HSK2 con molde, vocabulario con pinyin y medidor de exigencia |
| Frases de chino | nube de 40 frases completas por función |
| Repaso | cola de lo marcado como difícil en las tres nubes |

Cada nube abre una ficha lateral con cinco bloques: cuándo y cómo se usa, por qué
significa eso, diálogos en contexto, escritura libre y un botón que copia un
prompt de revisión.

## Estructura

```
index.html            carga todo con <script src> clásicos (desde file:// no hay módulos ES)
js/nucleo/            arranque, navegación, validación, almacenamiento
js/ui/                piezas compartidas: ficha, recuadro de escritura, nube 3D
js/vistas/            vista genérica de nube
js/actividades/       una por actividad; se registran con App.registrarActividad
contenido/            datos: un archivo por actividad (o varios, con sufijo)
ARQUITECTURA.md       el contrato: cómo se añade contenido y cómo se añade una actividad
BITACORA.md           cómo se construyó esto y qué falló por el camino
```

## Añadir contenido

Dos líneas, sin programar: copia una entrada de `contenido/<tipo>.js`, cámbiale el
`id` y los textos, guarda y recarga. El contador de la barra sube. Si una entrada
está mal formada, la app lo dice arriba con archivo, número de entrada, id y campo
— no la ignora en silencio.

El procedimiento completo, con el formato de cada actividad, está en
[`ARQUITECTURA.md`](ARQUITECTURA.md).

## Notas

- El progreso (borradores, nivel del medidor, cola de repaso) vive en
  `localStorage` bajo claves con prefijo `ep3:`.
- El chino está escrito a mano y validado por estructura; los tonos conviene
  revisarlos con un hablante antes de estudiarlos en serio.
