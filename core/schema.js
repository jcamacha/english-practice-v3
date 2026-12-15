/*
 * core/schema.js
 * Mini-lenguaje de esquemas para validar contenido. Estricto a propósito:
 * campos que faltan, tipos equivocados y campos desconocidos (errores de dedo)
 * son errores visibles, nunca se ignoran.
 *
 * Tipos: texto, id, opcion, numero, lista, objeto.
 * Opciones comunes: opcional (bool), revisar (función que devuelve un mensaje o null).
 */
(function () {
  'use strict';

  var App = window.App;
  var ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  var EMOJI_RE = (function () {
    try { return new RegExp('\\p{Extended_Pictographic}', 'u'); } catch (e) { return null; }
  })();

  function describe(v) {
    if (Array.isArray(v)) return 'una lista';
    if (v === null) return 'null';
    if (typeof v === 'object') return 'un objeto';
    if (typeof v === 'string') return 'texto';
    return typeof v;
  }

  function check(v, spec, path, errs) {
    var before = errs.length;
    var where = path || '(entrada)';
    function err(m) { errs.push({ ruta: where, mensaje: m }); }

    if (v === undefined || v === null) {
      if (!spec.opcional) err('falta este campo');
      return;
    }

    switch (spec.tipo) {
      case 'texto':
        if (typeof v !== 'string') { err('debe ser texto; llegó ' + describe(v)); break; }
        if (!v.trim()) { err('está vacío'); break; }
        if (/\bTODO\b/.test(v)) err('contiene "TODO": el contenido debe estar terminado');
        if (/lorem ipsum/i.test(v)) err('contiene texto de relleno (lorem ipsum)');
        if (EMOJI_RE && EMOJI_RE.test(v)) err('contiene emojis; la app no los usa');
        if ((v.match(/\[\[/g) || []).length !== (v.match(/\]\]/g) || []).length) err('las marcas [[ ]] no están balanceadas');
        break;
      case 'id':
        if (typeof v !== 'string' || !ID_RE.test(v)) err('debe ser un identificador en minúsculas con guiones, como "look-forward-to"; llegó ' + JSON.stringify(v));
        break;
      case 'opcion':
        if (spec.valores.indexOf(v) < 0) err('debe ser uno de: ' + spec.valores.join(', ') + '; llegó ' + JSON.stringify(v));
        break;
      case 'numero':
        if (typeof v !== 'number' || !isFinite(v)) { err('debe ser un número; llegó ' + describe(v)); break; }
        if (spec.min !== undefined && v < spec.min) err('debe ser al menos ' + spec.min);
        if (spec.max !== undefined && v > spec.max) err('debe ser como máximo ' + spec.max);
        break;
      case 'lista':
        if (!Array.isArray(v)) { err('debe ser una lista [ ... ]; llegó ' + describe(v)); break; }
        if (spec.min !== undefined && v.length < spec.min) err('necesita al menos ' + spec.min + ' elemento(s); tiene ' + v.length);
        if (spec.max !== undefined && v.length > spec.max) err('admite como máximo ' + spec.max + ' elemento(s); tiene ' + v.length);
        v.forEach(function (item, i) { check(item, spec.de, where + '[' + i + ']', errs); });
        break;
      case 'objeto':
        if (typeof v !== 'object' || Array.isArray(v)) { err('debe ser un objeto { ... }; llegó ' + describe(v)); break; }
        Object.keys(spec.campos).forEach(function (k) {
          check(v[k], spec.campos[k], path ? path + '.' + k : k, errs);
        });
        Object.keys(v).forEach(function (k) {
          if (!Object.prototype.hasOwnProperty.call(spec.campos, k)) {
            errs.push({
              ruta: path ? path + '.' + k : k,
              mensaje: 'campo desconocido (¿está mal escrito?). Campos válidos aquí: ' + Object.keys(spec.campos).join(', ')
            });
          }
        });
        break;
      default:
        err('esquema mal definido: el tipo "' + spec.tipo + '" no existe');
    }

    if (errs.length === before && typeof spec.revisar === 'function') {
      var m = spec.revisar(v);
      if (m) err(m);
    }
  }

  function validateEntry(entry, campos) {
    var errs = [];
    check(entry, { tipo: 'objeto', campos: campos }, '', errs);
    return errs;
  }

  /* Constructores de campos: C.texto(), C.lista(C.texto(), { min: 2 }) ... */
  function mk(base, o) { return Object.assign(base, o || {}); }
  var campo = {
    texto: function (o) { return mk({ tipo: 'texto' }, o); },
    id: function (o) { return mk({ tipo: 'id' }, o); },
    opcion: function (valores, o) { return mk({ tipo: 'opcion', valores: valores }, o); },
    numero: function (o) { return mk({ tipo: 'numero' }, o); },
    lista: function (de, o) { return mk({ tipo: 'lista', de: de }, o); },
    objeto: function (campos, o) { return mk({ tipo: 'objeto', campos: campos }, o); }
  };

  /* Revisores reutilizables */
  var revisar = {
    conHueco: function (v) { return v.indexOf('___') >= 0 ? null : 'el molde necesita al menos un hueco escrito como ___'; },
    idsUnicos: function (lista) {
      var seen = {};
      for (var i = 0; i < lista.length; i++) {
        var id = lista[i] && lista[i].id;
        if (seen[id]) return 'hay dos elementos con el id "' + id + '"';
        seen[id] = true;
      }
      return null;
    }
  };

  var REGISTROS = ['informal', 'neutro', 'formal'];
  var NIVELES_EN = ['A2', 'B1', 'B2', 'C1'];
  var NIVELES_ZH = ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6'];

  function modeloZh() {
    return campo.objeto({ hanzi: campo.texto(), pinyin: campo.texto(), traduccion: campo.texto() });
  }

  /*
   * Campos compartidos por toda entrada que abre la ficha lateral.
   * lang: 'en' | 'zh'. En chino se exige además la descomposición y cada línea
   * de contexto lleva pinyin y traducción.
   */
  function ficha(lang) {
    var C = campo;
    var zh = lang === 'zh';
    var linea = zh
      ? C.objeto({ quien: C.texto({ opcional: true }), texto: C.texto(), pinyin: C.texto(), traduccion: C.texto() })
      : C.objeto({ quien: C.texto({ opcional: true }), texto: C.texto() });
    var campos = {
      registro: C.opcion(REGISTROS),
      uso: C.objeto({ situacion: C.texto(), conQuien: C.texto(), conQuienNo: C.texto() }),
      porque: C.texto(),
      contexto: C.lista(
        C.objeto({ titulo: C.texto({ opcional: true }), lineas: C.lista(linea, { min: 1 }) }, {
          revisar: function (c) {
            return c.lineas.some(function (l) { return l.texto.indexOf('[[') >= 0; })
              ? null : 'ninguna línea marca la expresión con [[ ]]';
          }
        }),
        { min: 1, max: 2 }),
      practicas: C.lista(
        C.objeto({ consigna: C.texto(), estructura: C.texto(), modelo: zh ? modeloZh() : C.texto() }),
        { min: 1, max: 3 })
    };
    if (zh) campos.descomposicion = C.lista(C.objeto({ pieza: C.texto(), pinyin: C.texto(), glosa: C.texto() }), { min: 1 });
    return campos;
  }

  App.schema = {
    validateEntry: validateEntry,
    campo: campo,
    revisar: revisar,
    ficha: ficha,
    modeloZh: modeloZh,
    extend: function () { return Object.assign.apply(Object, [{}].concat([].slice.call(arguments))); },
    REGISTROS: REGISTROS,
    NIVELES_EN: NIVELES_EN,
    NIVELES_ZH: NIVELES_ZH
  };
})();
