/*
 * Actividad 3 · Phrasal verbs (nube).
 * Solo configuración: la vista es App.vistas.nube. El contenido vive en contenido/phrasal.js.
 */
(function () {
  'use strict';
  var App = window.App;
  App.registrarActividad(App.vistas.nube({
    id: 'phrasal',
    idioma: 'en',
    titulo: 'Phrasal verbs',
    descripcion: 'Verbos con partícula. Agrúpalos por partícula, verbo base, tipo, tema o nivel y abre uno para practicarlo.',
    orden: 30,
    unidad: ['verbo', 'verbos'],
    agrupaciones: [
      { campo: 'particula', etiqueta: 'Partícula' },
      { campo: 'verbo', etiqueta: 'Verbo base' },
      { campo: 'tipo', etiqueta: 'Tipo' },
      { campo: 'tema', etiqueta: 'Tema' },
      { campo: 'nivel', etiqueta: 'Nivel' }
    ],
    campos: {
      particula: { tipo: 'texto' },
      verbo: { tipo: 'texto' },
      tipo: { tipo: 'opcion', valores: ['intransitivo', 'separable', 'inseparable', 'de tres palabras'] },
      tema: { tipo: 'texto' },
      nivel: { tipo: 'opcion', valores: ['A2', 'B1', 'B2', 'C1'] }
    },
    vacio: 'Esta actividad lee contenido/phrasal.js y ese archivo todavía no tiene entradas. El formato está en ARQUITECTURA.md, sección 5.'
  }));
})();
