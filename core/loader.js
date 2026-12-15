/*
 * core/loader.js
 * Carga, en orden, los archivos listados en manifest.js (primero actividades,
 * luego contenido) con <script> clásicos: funciona desde file:// sin servidor,
 * a diferencia de fetch() o de los módulos ES. Si un archivo no existe, lo
 * reporta como problema visible y sigue con los demás. Al final llama App.start().
 */
(function () {
  'use strict';

  var App = window.App;
  var m = App.manifest;

  if (!m || !Array.isArray(m.actividades) || !Array.isArray(m.contenido)) {
    App.reportProblem({ area: 'carga', fuente: 'manifest.js', mensaje: 'manifest.js no existe o no define App.manifest = { actividades: [...], contenido: [...] }.' });
    App.start();
    return;
  }

  var files = m.actividades.concat(m.contenido);
  var pending = files.length;

  function done() {
    pending -= 1;
    if (pending === 0) App.start();
  }

  if (!pending) { App.start(); return; }

  files.forEach(function (file) {
    var s = document.createElement('script');
    s.src = file;
    s.async = false; // ejecuta en el orden de inserción
    s.onload = done;
    s.onerror = function () {
      App.reportProblem({ area: 'carga', fuente: file, mensaje: 'No se pudo cargar el archivo. Revisa que exista y que la ruta en manifest.js sea correcta.' });
      done();
    };
    document.body.appendChild(s);
  });
})();
