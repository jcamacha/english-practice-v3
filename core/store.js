/*
 * core/store.js
 * Persistencia en localStorage con prefijo. Si el navegador no permite guardar
 * (modo privado estricto, políticas de file://), cae a memoria y lo dice: el cromo
 * muestra un aviso visible en lugar de fingir que guardó.
 */
(function () {
  'use strict';

  var App = window.App;
  var prefix = App.config.storagePrefix;
  var mem = {};
  var ok = true;

  try {
    var probe = prefix + '__prueba';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
  } catch (e) {
    ok = false;
  }

  function readRaw(key) {
    if (ok) {
      try { return window.localStorage.getItem(prefix + key); } catch (e) { ok = false; }
    }
    return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : null;
  }

  function get(key, fallback) {
    var raw = readRaw(key);
    if (raw === null || raw === undefined) return fallback;
    try { return JSON.parse(raw); } catch (e) { return fallback; }
  }

  function set(key, value) {
    var raw = JSON.stringify(value);
    if (ok) {
      try {
        window.localStorage.setItem(prefix + key, raw);
        return true;
      } catch (e) {
        ok = false;
        if (App.renderNotices) App.renderNotices();
      }
    }
    mem[key] = raw;
    return false;
  }

  function remove(key) {
    if (ok) {
      try { window.localStorage.removeItem(prefix + key); } catch (e) { ok = false; }
    }
    delete mem[key];
  }

  /* Un almacén con espacio de nombres: scope('chunks').set('x', 1) guarda "ep3:chunks:x". */
  function scope(ns) {
    var p = ns + ':';
    return {
      get: function (k, f) { return get(p + k, f); },
      set: function (k, v) { return set(p + k, v); },
      remove: function (k) { remove(p + k); },
      namespace: ns
    };
  }

  App.store = {
    available: function () { return ok; },
    get: get,
    set: set,
    remove: remove,
    scope: scope
  };
})();
