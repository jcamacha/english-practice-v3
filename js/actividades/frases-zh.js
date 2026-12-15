/*
 * Actividad 5 · Frases de chino (nube).
 * Solo configuración: la vista es App.vistas.nube. El contenido vive en contenido/frases-zh.js.
 * Diferencias con las nubes de inglés: `pinyin` y `descomposicion` son obligatorios.
 */
(function () {
  'use strict';
  var App = window.App;
  var T = { tipo: 'texto' };
  App.registrarActividad(App.vistas.nube({
    id: 'frases-zh',
    idioma: 'zh',
    titulo: 'Frases',
    descripcion: 'Frases completas para escribir y hablar con naturalidad. Agrúpalas por función y abre una para ver cómo se descompone y practicarla.',
    orden: 20,
    unidad: ['frase', 'frases'],
    agrupaciones: [
      { campo: 'funcion', etiqueta: 'Función' },
      { campo: 'registro', etiqueta: 'Registro' },
      { campo: 'nivel', etiqueta: 'Nivel' }
    ],
    campos: {
      pinyin: T,
      descomposicion: {
        tipo: 'lista', min: 1,
        de: { tipo: 'objeto', campos: { hanzi: T, pinyin: T, significado: T } }
      },
      funcion: { tipo: 'opcion', valores: ['pedir', 'disculparse', 'opinar', 'quedar', 'cerrar'] },
      registro: { tipo: 'opcion', valores: ['informal', 'neutro', 'formal'] },
      nivel: { tipo: 'opcion', valores: ['HSK1', 'HSK2', 'HSK3', 'HSK4'] }
    },
    vacio: 'Esta actividad lee contenido/frases-zh.js y ese archivo todavía no tiene entradas. El formato está en ARQUITECTURA.md, sección 5.'
  }));
})();
