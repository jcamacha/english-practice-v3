/*
 * Actividad 1 · Escritura (inglés). Vista propia: tema + nivel -> una tarea a la vez.
 * Usa la pieza compartida App.ui.recuadro. El contenido vive en contenido/escritura.js.
 */
(function () {
  'use strict';
  var App = window.App;
  var h = App.dom.h;
  var T = { tipo: 'texto' };
  var NIVELES = ['A2', 'B1', 'B2', 'C1'];

  // Nombre visible de cada tema. Un tema nuevo sin nombre aquí se muestra con su clave.
  var TEMAS = {
    'conditionals': 'Condicionales',
    'used-to': 'Used to',
    'comparatives': 'Comparativos',
    'passive': 'Voz pasiva',
    'reported-speech': 'Estilo indirecto',
    'relative-clauses': 'Oraciones de relativo'
  };

  function nombreTema(k) { return TEMAS[k] || k; }

  function molde(texto) {
    return String(texto).split('___').map(function (parte, i, todas) {
      return [parte, i < todas.length - 1 ? h('span', { class: 'hueco', 'aria-label': 'hueco' }, '___') : null];
    });
  }

  App.registrarActividad({
    id: 'escritura',
    idioma: 'en',
    titulo: 'Escritura',
    descripcion: 'Elige tema y nivel, lee la situación y escribe una frase siguiendo el molde.',
    orden: 10,
    esquema: {
      tipo: 'objeto',
      campos: {
        id: { tipo: 'id' },
        tema: T,
        nivel: { tipo: 'opcion', valores: NIVELES },
        consigna: T,
        situacion: T,
        molde: { tipo: 'texto', contiene: '___' },
        modelos: { tipo: 'lista', min: 2, max: 2, de: T }
      }
    },

    montar: function (raiz, ctx) {
      var entradas = ctx.entradas;
      var n = entradas.length;
      raiz.appendChild(App.ui.encabezado(ctx, n + (n === 1 ? ' tarea' : ' tareas')));
      if (!n) {
        raiz.appendChild(App.ui.vacio(ctx, 'Esta actividad lee contenido/escritura.js y ese archivo todavía no tiene tareas. El formato está en ARQUITECTURA.md, sección 5.'));
        return null;
      }

      var temas = [];
      Object.keys(TEMAS).concat(entradas.map(function (e) { return e.tema; })).forEach(function (t) {
        if (temas.indexOf(t) === -1 && entradas.some(function (e) { return e.tema === t; })) temas.push(t);
      });
      var tema = ctx.leer('tema', temas[0]);
      if (temas.indexOf(tema) === -1) tema = temas[0];
      var nivel = ctx.leer('nivel', 'todos');
      if (nivel !== 'todos' && NIVELES.indexOf(nivel) === -1) nivel = 'todos';

      var selTema = h('select', { id: 'esc-tema', class: 'selector' }, temas.map(function (t) {
        return h('option', { value: t }, nombreTema(t));
      }));
      selTema.value = tema;
      var selNivel = h('select', { id: 'esc-nivel', class: 'selector' },
        h('option', { value: 'todos' }, 'Todos'),
        NIVELES.map(function (v) { return h('option', { value: v }, v); }));
      selNivel.value = nivel;

      var zona = h('div', { class: 'tarea-zona' });
      raiz.appendChild(h('div', { class: 'filtros' },
        h('div', { class: 'campo' }, h('label', { for: 'esc-tema' }, 'Tema'), selTema),
        h('div', { class: 'campo' }, h('label', { for: 'esc-nivel' }, 'Nivel'), selNivel)));
      raiz.appendChild(zona);

      selTema.addEventListener('change', function () { tema = selTema.value; ctx.guardar('tema', tema); pintar(); });
      selNivel.addEventListener('change', function () { nivel = selNivel.value; ctx.guardar('nivel', nivel); pintar(); });

      function pintar() {
        App.dom.vaciar(zona);
        var lista = entradas.filter(function (e) { return e.tema === tema && (nivel === 'todos' || e.nivel === nivel); });
        if (!lista.length) {
          zona.appendChild(h('div', { class: 'vacio' }, h('p', null, 'No hay tareas de «' + nombreTema(tema) + '» en el nivel ' + nivel + '. Elige otro nivel.')));
          return;
        }
        var clavePos = 'pos:' + tema + ':' + nivel;
        var i = Math.min(Math.max(0, ctx.leer(clavePos, 0) | 0), lista.length - 1);
        var t = lista[i];
        function mover(d) { ctx.guardar(clavePos, (i + d + lista.length) % lista.length); pintar(); }

        zona.appendChild(h('div', { class: 'barra tarea-nav' },
          h('button', { type: 'button', class: 'boton', onclick: function () { mover(-1); }, disabled: lista.length < 2 }, 'Anterior'),
          h('p', { class: 'mono tarea-pos', 'aria-live': 'polite' }, 'Tarea ' + (i + 1) + ' de ' + lista.length),
          h('button', { type: 'button', class: 'boton', onclick: function () { mover(1); }, disabled: lista.length < 2 }, 'Siguiente')));

        zona.appendChild(h('article', { class: 'tarea' },
          h('p', { class: 'mono tarea-meta' }, nombreTema(t.tema) + ' · ' + t.nivel),
          h('h2', { class: 'tarea-consigna' }, t.consigna),
          h('p', { class: 'tarea-situacion' }, t.situacion),
          h('p', { class: 'tarea-molde', lang: 'en' }, molde(t.molde)),
          App.ui.recuadro({
            clave: ctx.clave('borrador:' + t.id),
            idioma: 'en',
            etiqueta: 'Tu frase',
            estructura: t.molde,
            tarea: t.consigna,
            situacion: t.situacion,
            modelos: t.modelos.map(function (m) { return { texto: m }; }),
            modelosTrasEscribir: true
          })));
      }
      pintar();
      return null;
    }
  });
})();
