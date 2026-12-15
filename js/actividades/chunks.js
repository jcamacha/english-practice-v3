/*
 * Actividad 2 · Chunks de inglés (nube).
 * Solo configuración: la vista es App.vistas.nube. El contenido vive en contenido/chunks.js.
 */
(function () {
  'use strict';
  var App = window.App;
  App.registrarActividad(App.vistas.nube({
    id: 'chunks',
    idioma: 'en',
    titulo: 'Chunks',
    descripcion: 'Expresiones del inglés hablado. Reagrupa la nube y abre una para ver cuándo se usa, por qué significa eso y practicarla.',
    orden: 20,
    unidad: ['chunk', 'chunks'],
    agrupaciones: [
      { campo: 'tipo', etiqueta: 'Tipo' },
      { campo: 'funcion', etiqueta: 'Función' },
      { campo: 'registro', etiqueta: 'Registro' },
      { campo: 'tema', etiqueta: 'Tema' },
      { campo: 'nivel', etiqueta: 'Nivel' }
    ],
    campos: {
      tipo: { tipo: 'opcion', valores: ['apertura', 'conector', 'atenuador', 'fórmula'] },
      funcion: { tipo: 'texto' },
      registro: { tipo: 'opcion', valores: ['informal', 'neutro', 'formal'] },
      tema: { tipo: 'texto' },
      nivel: { tipo: 'opcion', valores: ['A2', 'B1', 'B2', 'C1'] }
    },
    vacio: 'Esta actividad lee contenido/chunks.js y ese archivo no tiene entradas válidas.'
  }));
})();
