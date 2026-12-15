/*
 * manifest.js
 * La única lista que crece con el proyecto.
 *  - actividades: un archivo por actividad (cada uno llama App.registerActivity).
 *  - contenido:   archivos que llaman App.content.add(tipo, [...]).
 * El orden de "actividades" no decide el orden en la navegación (eso lo hace `order`).
 * Las rutas son relativas a index.html.
 */
App.manifest = {
  actividades: [
    'activities/escritura.js',
    'activities/chunks.js',
    'activities/phrasal.js',
    'activities/gramatica-zh.js',
    'activities/frases-zh.js'
  ],
  contenido: [
    'content/escritura.js',
    'content/chunks.js',
    'content/phrasal.js',
    'content/gramatica-zh.js',
    'content/frases-zh.js'
  ]
};
