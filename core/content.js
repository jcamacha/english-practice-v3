/*
 * core/content.js
 * Registro de contenido. Los archivos de content/ llaman App.content.add(tipo, [...]).
 * Cada actividad declara el tipo que consume y su esquema (App.registerActivity).
 * Al arrancar se valida todo: lo válido llega a las vistas, lo inválido se lista
 * en avisos visibles con archivo, posición, id, ruta del campo y mensaje.
 */
(function () {
  'use strict';

  var App = window.App;
  var raw = [];           // { type, entry, source, index }
  var types = {};         // type -> { schema, owner }
  var valid = {};         // type -> [entradas válidas]
  var fileProblems = [];  // errores estructurales de App.content.add (sin índice)
  var entryProblems = []; // errores de validación por entrada
  var rejected = 0;
  var validated = false;

  function currentSource() {
    var s = document.currentScript;
    return (s && s.getAttribute('src')) || 'archivo desconocido';
  }

  function add(type, entries) {
    var source = currentSource();
    if (typeof type !== 'string' || !type) {
      fileProblems.push({ tipo: '(sin tipo)', fuente: source, mensaje: 'App.content.add necesita el tipo de contenido como primer argumento, por ejemplo "chunks".' });
    } else if (!Array.isArray(entries)) {
      fileProblems.push({ tipo: type, fuente: source, mensaje: 'El segundo argumento de App.content.add debe ser una lista [ ... ] de entradas.' });
    } else {
      entries.forEach(function (e, i) { raw.push({ type: type, entry: e, source: source, index: i }); });
    }
    if (validated) { validateAll(); if (App.renderNotices) App.renderNotices(); }
  }

  function defineType(type, schema, owner) {
    if (types[type]) return false;
    types[type] = { schema: schema, owner: owner };
    return true;
  }

  function validateAll() {
    valid = {};
    entryProblems = [];
    rejected = 0;
    Object.keys(types).forEach(function (t) { valid[t] = []; });
    var seen = {};
    raw.forEach(function (r) {
      var def = types[r.type];
      var id = r.entry && typeof r.entry === 'object' && typeof r.entry.id === 'string' ? r.entry.id : null;
      var base = { tipo: r.type, fuente: r.source, indice: r.index, id: id };
      var errs;
      if (!def) {
        errs = [{ ruta: '', mensaje: 'Ninguna actividad declara el tipo "' + r.type + '". Revisa el primer argumento de App.content.add o que la actividad esté en manifest.js.' }];
      } else {
        errs = App.schema.validateEntry(r.entry, def.schema);
        if (!errs.length) {
          var key = r.type + '|' + id;
          if (seen[key]) errs.push({ ruta: 'id', mensaje: 'id repetido: ya existe en ' + seen[key] });
          else seen[key] = r.source + ', entrada ' + (r.index + 1);
        }
      }
      if (errs.length) {
        rejected += 1;
        errs.forEach(function (e) { entryProblems.push(Object.assign({}, base, e)); });
      } else {
        valid[r.type].push(r.entry);
      }
    });
    validated = true;
  }

  function sources(type) {
    return App.dom.unique(raw.filter(function (r) { return r.type === type; }).map(function (r) { return r.source; }));
  }

  App.content = {
    add: add,
    defineType: defineType,
    validateAll: validateAll,
    entries: function (type) { return (valid[type] || []).slice(); },
    problems: function (type) {
      var all = fileProblems.concat(entryProblems);
      return type ? all.filter(function (p) { return p.tipo === type; }) : all;
    },
    rejectedCount: function () { return rejected; },
    sources: sources,
    types: function () {
      return Object.keys(types).map(function (t) {
        return { type: t, owner: types[t].owner, valid: (valid[t] || []).length, sources: sources(t) };
      });
    },
    unknownTypes: function () {
      return App.dom.unique(raw.map(function (r) { return r.type; })).filter(function (t) { return !types[t]; });
    }
  };
})();
