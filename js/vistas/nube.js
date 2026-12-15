/*
 * vistas/nube.js — fábrica de actividades tipo "nube + ficha".
 *
 * Las actividades 2, 3 y 5 (chunks, phrasal verbs, frases de chino) son la
 * misma vista con distinta configuración. Una actividad de nube nueva no
 * escribe código de vista: llama a esta fábrica y registra el resultado.
 *
 * App.registrarActividad(App.vistas.nube({
 *   id, idioma, titulo, descripcion, orden,
 *   unidad: ['chunk', 'chunks'],                 singular y plural para la cabecera
 *   agrupaciones: [{ campo: 'tipo', etiqueta: 'Tipo' }, ...],   la primera es la de inicio
 *   campos: { tipo: { tipo: 'opcion', valores: [...] }, ... },  se suman al esquema de la ficha
 *   vacio: 'Texto del estado vacío.'
 * }));
 *
 * Cada campo usado en `agrupaciones` tiene que existir en `campos` (o en el
 * esquema base de la ficha). Si es de tipo 'opcion', los grupos salen en el
 * orden de `valores`; si es texto libre, en orden alfabético.
 */
(function () {
  'use strict';
  var App = (window.App = window.App || {});
  var h = App.dom.h;

  App.vistas.nube = function (cfg) {
    var campos = Object.assign({}, App.ui.ficha.esquema.campos, cfg.campos || {});
    var agrupaciones = (cfg.agrupaciones || []).filter(function (a) {
      if (campos[a.campo]) return true;
      App.aviso(cfg.id, 'La agrupación «' + a.campo + '» no corresponde a ningún campo del esquema; se omitió.');
      return false;
    });
    var unidad = cfg.unidad || ['entrada', 'entradas'];

    function valoresDe(campo, entradas) {
      var vistos = {};
      var vals = [];
      entradas.forEach(function (e) {
        var v = String(e[campo]);
        if (!vistos[v]) { vistos[v] = true; vals.push(v); }
      });
      var esq = campos[campo];
      if (esq.tipo === 'opcion') vals.sort(function (a, b) { return esq.valores.indexOf(a) - esq.valores.indexOf(b); });
      else vals.sort(function (a, b) { return a.localeCompare(b, 'es'); });
      return vals;
    }

    return {
      id: cfg.id,
      idioma: cfg.idioma,
      titulo: cfg.titulo,
      descripcion: cfg.descripcion,
      orden: cfg.orden,
      esquema: { tipo: 'objeto', campos: campos },

      validarConjunto: function (entradas) {
        var ids = {};
        entradas.forEach(function (e) { ids[e.id] = true; });
        var avisos = [];
        entradas.forEach(function (e) {
          (e.relacionados || []).forEach(function (r) {
            if (!ids[r]) avisos.push('La entrada «' + e.id + '» se cargó, pero su campo «relacionados» apunta a «' + r + '», que no existe; esa arista no se dibuja.');
          });
        });
        return avisos;
      },

      montar: function (raiz, ctx) {
        var entradas = ctx.entradas;
        var n = entradas.length;
        raiz.appendChild(App.ui.encabezado(ctx, n + ' ' + (n === 1 ? unidad[0] : unidad[1])));
        if (!n) { raiz.appendChild(App.ui.vacio(ctx, cfg.vacio)); return null; }

        var mapa = {};
        entradas.forEach(function (e) { mapa[e.id] = e; });

        var campo = ctx.leer('agrupar', agrupaciones.length ? agrupaciones[0].campo : null);
        if (!agrupaciones.some(function (a) { return a.campo === campo; })) campo = agrupaciones.length ? agrupaciones[0].campo : null;

        var botones = {};
        if (agrupaciones.length) {
          raiz.appendChild(h('div', { class: 'barra', role: 'group', 'aria-label': 'Agrupar por' },
            h('span', { class: 'mono barra-etiqueta', 'aria-hidden': 'true' }, 'Agrupar por'),
            agrupaciones.map(function (a) {
              botones[a.campo] = h('button', { type: 'button', class: 'boton', 'aria-pressed': 'false', onclick: function () { agrupar(a.campo); } }, a.etiqueta);
              return botones[a.campo];
            })));
        }

        var aristas = [];
        var vistas = {};
        entradas.forEach(function (e) {
          (e.relacionados || []).forEach(function (r) {
            var k = e.id < r ? e.id + '|' + r : r + '|' + e.id;
            if (mapa[r] && !vistas[k]) { vistas[k] = true; aristas.push([e.id, r]); }
          });
        });

        var contenedor = h('div', { class: 'nube-contenedor' });
        raiz.appendChild(contenedor);

        var nube = App.ui.nube3d(contenedor, {
          clave: ctx.clave('nube'),
          idioma: cfg.idioma,
          nodos: entradas.map(function (e) { return { id: e.id, etiqueta: e.texto }; }),
          aristas: aristas,
          alActivar: function (id, el) {
            var e = mapa[id];
            var meta = [];
            agrupaciones.forEach(function (a) {
              var v = String(e[a.campo]);
              if (meta.indexOf(v) === -1) meta.push(v);
            });
            App.ui.ficha.abrir({ entrada: e, actividad: ctx.actividad, meta: meta, origen: el });
          }
        });

        function agrupar(c) {
          campo = c;
          ctx.guardar('agrupar', c);
          Object.keys(botones).forEach(function (k) { botones[k].setAttribute('aria-pressed', String(k === c)); });
          var grupoDe = {};
          entradas.forEach(function (e) { grupoDe[e.id] = c ? String(e[c]) : 'todas'; });
          var grupos = c
            ? valoresDe(c, entradas).map(function (v) { return { clave: v, etiqueta: v }; })
            : [{ clave: 'todas', etiqueta: cfg.titulo }];
          nube.agrupar({ grupos: grupos, grupoDe: grupoDe });
        }
        agrupar(campo);

        return { desmontar: function () { nube.destruir(); } };
      }
    };
  };
})();
