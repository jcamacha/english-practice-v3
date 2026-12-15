/*
 * validar.js — validador de entradas de contenido.
 *
 * Un esquema es un objeto con `tipo` y opciones:
 *   { tipo: 'texto' }                         cadena no vacía
 *   { tipo: 'texto', contiene: '___' }        cadena que incluye ese fragmento
 *   { tipo: 'id' }                            minúsculas, números y guiones: "by-the-way"
 *   { tipo: 'numero', min: 1, max: 10 }
 *   { tipo: 'opcion', valores: ['A2', 'B1'] }
 *   { tipo: 'lista', de: <esquema>, min: 1, max: 2 }
 *   { tipo: 'objeto', campos: { nombre: <esquema>, ... } }
 * Opciones comunes:
 *   opcional: true        el campo puede faltar
 *   comprobar: fn(valor)  regla extra; devuelve un mensaje de error o null
 *
 * En un objeto, cualquier campo que no esté en `campos` es un error: así un
 * "registo" mal escrito no se ignora en silencio.
 *
 * App.validar(valor, esquema) -> lista de mensajes en español (vacía si es válido).
 */
(function () {
  'use strict';
  var App = (window.App = window.App || {});
  var RE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

  function describir(v) {
    if (v === undefined) return 'nada';
    if (v === null) return 'null';
    if (Array.isArray(v)) return 'una lista';
    if (typeof v === 'object') return 'un objeto';
    if (typeof v === 'string') return '"' + (v.length > 40 ? v.slice(0, 40) + '...' : v) + '"';
    return String(v);
  }

  function nombre(ruta) { return ruta ? '«' + ruta + '»' : 'La entrada'; }

  function validar(valor, esq, ruta, errores) {
    var antes = errores.length;
    if (valor === undefined || valor === null || valor === '') {
      if (!esq.opcional) errores.push(nombre(ruta) + ': falta.');
      return errores;
    }
    switch (esq.tipo) {
      case 'texto':
        if (typeof valor !== 'string' || !valor.trim()) {
          errores.push(nombre(ruta) + ': debe ser texto no vacío; trae ' + describir(valor) + '.');
        } else if (esq.contiene && valor.indexOf(esq.contiene) === -1) {
          errores.push(nombre(ruta) + ': debe incluir "' + esq.contiene + '".');
        }
        break;
      case 'id':
        if (typeof valor !== 'string' || !RE_ID.test(valor)) {
          errores.push(nombre(ruta) + ': trae ' + describir(valor) + '; un id usa solo minúsculas sin acentos, números y guiones (ejemplo: "that-said").');
        }
        break;
      case 'numero':
        if (typeof valor !== 'number' || !isFinite(valor)) errores.push(nombre(ruta) + ': debe ser un número; trae ' + describir(valor) + '.');
        else if ((esq.min != null && valor < esq.min) || (esq.max != null && valor > esq.max)) {
          errores.push(nombre(ruta) + ': vale ' + valor + '; debe estar entre ' + esq.min + ' y ' + esq.max + '.');
        }
        break;
      case 'opcion':
        if (esq.valores.indexOf(valor) === -1) {
          errores.push(nombre(ruta) + ': vale ' + describir(valor) + '; debe ser uno de: ' + esq.valores.join(', ') + '.');
        }
        break;
      case 'lista':
        if (!Array.isArray(valor)) { errores.push(nombre(ruta) + ': debe ser una lista [ ... ]; trae ' + describir(valor) + '.'); break; }
        if (esq.min != null && valor.length < esq.min) errores.push(nombre(ruta) + ': tiene ' + valor.length + ' elementos; mínimo ' + esq.min + '.');
        if (esq.max != null && valor.length > esq.max) errores.push(nombre(ruta) + ': tiene ' + valor.length + ' elementos; máximo ' + esq.max + '.');
        valor.forEach(function (v, i) { validar(v, esq.de, (ruta || 'lista') + '[' + (i + 1) + ']', errores); });
        break;
      case 'objeto':
        if (typeof valor !== 'object' || Array.isArray(valor)) { errores.push(nombre(ruta) + ': debe ser un objeto { ... }; trae ' + describir(valor) + '.'); break; }
        Object.keys(esq.campos).forEach(function (k) {
          validar(valor[k], esq.campos[k], ruta ? ruta + '.' + k : k, errores);
        });
        Object.keys(valor).forEach(function (k) {
          if (!Object.prototype.hasOwnProperty.call(esq.campos, k)) {
            errores.push(nombre(ruta ? ruta + '.' + k : k) + ': campo desconocido (¿error de dedo?). Válidos aquí: ' + Object.keys(esq.campos).join(', ') + '.');
          }
        });
        break;
      default:
        errores.push(nombre(ruta) + ': el esquema usa un tipo desconocido "' + esq.tipo + '" (error de la actividad, no del contenido).');
    }
    if (esq.comprobar && errores.length === antes) {
      var m = esq.comprobar(valor);
      if (m) errores.push(nombre(ruta) + ': ' + m);
    }
    return errores;
  }

  App.validar = function (valor, esquema) { return validar(valor, esquema, '', []); };
})();
