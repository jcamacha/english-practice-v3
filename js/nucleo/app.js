/*
 * app.js — núcleo: registro de actividades y contenido, almacén, avisos,
 * enrutador por hash y cromo (conmutador de idioma y navegación).
 *
 * API pública (la única que deben usar actividades y archivos de contenido):
 *   App.IDIOMAS                         idiomas disponibles
 *   App.registrarActividad(definicion)  ver ARQUITECTURA.md §4
 *   App.contenido(idActividad, [..])    ver ARQUITECTURA.md §5
 *   App.almacen.leer(clave, defecto) / App.almacen.guardar(clave, valor)
 *   App.aviso(donde, mensaje)           añade un aviso visible arriba de la página
 *
 * El arranque ocurre en DOMContentLoaded, cuando ya se ejecutaron todos los
 * <script> de index.html; por eso el orden entre actividades y contenido no importa.
 */
(function () {
  'use strict';
  var App = (window.App = window.App || {});
  App.ui = App.ui || {};
  App.vistas = App.vistas || {};

  App.IDIOMAS = {
    en: { etiqueta: 'Inglés', lang: 'en' },
    zh: { etiqueta: 'Chino', lang: 'zh-Hans' }
  };

  var actividades = [];
  var lotes = [];
  var avisos = [];
  var listo = false;

  function archivoActual() {
    var s = document.currentScript;
    if (!s || !s.src) return 'archivo desconocido';
    return decodeURIComponent(s.src.split('/').slice(-2).join('/'));
  }

  /* ---------- avisos visibles ---------- */

  App.aviso = function (donde, mensaje) {
    avisos.push({ donde: donde, mensaje: mensaje });
    if (listo) pintarAvisos();
  };

  function pintarAvisos() {
    var h = App.dom.h;
    var cont = document.getElementById('avisos');
    App.dom.vaciar(cont);
    if (!avisos.length) return;
    var n = avisos.length;
    cont.appendChild(h('section', { class: 'avisos', role: 'alert', 'aria-labelledby': 'avisos-titulo' },
      h('h2', { id: 'avisos-titulo', class: 'avisos-titulo' }, n === 1 ? 'Hay 1 aviso' : 'Hay ' + n + ' avisos'),
      h('p', { class: 'avisos-texto' }, 'Las entradas con errores no se muestran hasta que se corrijan. Cada aviso dice el archivo, el número de entrada y el campo.'),
      h('details', { class: 'avisos-detalle' },
        h('summary', null, 'Ver detalle'),
        h('ul', null, avisos.map(function (a) {
          return h('li', null, h('span', { class: 'mono' }, a.donde), ' — ', a.mensaje);
        })))));
  }

  /* ---------- registro ---------- */

  App.registrarActividad = function (def) {
    var archivo = archivoActual();
    var faltan = ['id', 'idioma', 'titulo', 'montar'].filter(function (k) { return !def || def[k] == null; });
    if (faltan.length) return App.aviso(archivo, 'La actividad no se registró: le falta ' + faltan.join(', ') + '.');
    if (!App.IDIOMAS[def.idioma]) return App.aviso(archivo, 'La actividad «' + def.id + '» usa el idioma «' + def.idioma + '», que no está en App.IDIOMAS.');
    if (actividades.some(function (a) { return a.id === def.id; })) return App.aviso(archivo, 'Ya existe una actividad con el id «' + def.id + '»; esta no se registró.');
    actividades.push(Object.assign({ orden: 100, descripcion: '', esquema: null }, def, { archivo: archivo, entradas: [], rechazadas: 0 }));
  };

  App.contenido = function (idActividad, entradas) {
    lotes.push({ idActividad: idActividad, entradas: entradas, archivo: archivoActual() });
  };

  function cargarContenido() {
    var porId = {};
    actividades.forEach(function (a) { porId[a.id] = a; });
    lotes.forEach(function (lote) {
      var act = porId[lote.idActividad];
      if (!act) return App.aviso(lote.archivo, 'Registra contenido para «' + lote.idActividad + '», pero no hay ninguna actividad con ese id. Revisa el id y que el script de la actividad esté en index.html.');
      if (!Array.isArray(lote.entradas)) return App.aviso(lote.archivo, 'App.contenido() debe recibir una lista [ ... ] de entradas.');
      var vistos = {};
      act.entradas.forEach(function (e) { vistos[e.id] = true; });
      lote.entradas.forEach(function (e, i) {
        var tieneId = e && typeof e.id === 'string';
        var donde = lote.archivo + ' · entrada ' + (i + 1) + (tieneId ? ' («' + e.id + '»)' : '');
        var errores = act.esquema ? App.validar(e, act.esquema) : [];
        if (!errores.length && tieneId && vistos[e.id]) errores.push('El id «' + e.id + '» ya existe en esta actividad.');
        if (errores.length) {
          act.rechazadas++;
          App.aviso(donde, 'No se cargó. ' + errores.join(' '));
          return;
        }
        if (tieneId) vistos[e.id] = true;
        act.entradas.push(e);
      });
    });
    actividades.forEach(function (act) {
      if (typeof act.validarConjunto !== 'function') return;
      (act.validarConjunto(act.entradas) || []).forEach(function (m) { App.aviso(act.id, m); });
    });
  }

  /* ---------- almacén (localStorage con respaldo en memoria) ---------- */

  var PREFIJO = 'ep3:';
  var memoria = {};
  var persistente = false;
  var avisadoLleno = false;
  try {
    localStorage.setItem(PREFIJO + '__prueba', '1');
    localStorage.removeItem(PREFIJO + '__prueba');
    persistente = true;
  } catch (e) { persistente = false; }

  App.almacen = {
    persistente: persistente,
    leer: function (clave, defecto) {
      var crudo = null;
      try { crudo = persistente ? localStorage.getItem(PREFIJO + clave) : (clave in memoria ? memoria[clave] : null); } catch (e) { crudo = null; }
      if (crudo == null) return defecto;
      try { return JSON.parse(crudo); } catch (e) { return defecto; }
    },
    guardar: function (clave, valor) {
      var crudo = JSON.stringify(valor);
      memoria[clave] = crudo;
      if (!persistente) return false;
      try { localStorage.setItem(PREFIJO + clave, crudo); return true; } catch (e) {
        if (!avisadoLleno) {
          avisadoLleno = true;
          App.aviso('Almacenamiento', 'No se pudo guardar el progreso: el almacenamiento del navegador está lleno o bloqueado. Lo que escribas desde ahora puede perderse al recargar.');
        }
        return false;
      }
    }
  };

  /* ---------- cromo y enrutador ---------- */

  var idioma = 'en';
  var montada = null;

  function ordenadas(idi) {
    return actividades.filter(function (a) { return a.idioma === idi; })
      .sort(function (a, b) { return (a.orden - b.orden) || a.titulo.localeCompare(b.titulo, 'es'); });
  }

  function pintarIdiomas() {
    var h = App.dom.h;
    var cont = document.getElementById('idiomas');
    App.dom.vaciar(cont);
    Object.keys(App.IDIOMAS).forEach(function (k) {
      cont.appendChild(h('button', {
        type: 'button', class: 'boton', 'aria-pressed': String(k === idioma),
        onclick: function () { cambiarIdioma(k); }
      }, App.IDIOMAS[k].etiqueta));
    });
  }

  function cambiarIdioma(k) {
    if (k === idioma) return;
    idioma = k;
    App.almacen.guardar('idioma', k);
    var lista = ordenadas(k);
    var ultima = App.almacen.leer('ultima:' + k, null);
    var act = lista.filter(function (a) { return a.id === ultima; })[0] || lista[0];
    if (act && location.hash !== '#/' + act.id) location.hash = '#/' + act.id;
    else resolver();
  }

  function pintarNav(actual) {
    var h = App.dom.h;
    var nav = document.getElementById('nav');
    App.dom.vaciar(nav);
    var lista = ordenadas(idioma);
    nav.appendChild(h('ul', { class: 'nav-lista' }, lista.map(function (a) {
      var n = a.entradas.length;
      return h('li', null, h('a', {
        href: '#/' + a.id, class: 'nav-enlace', 'aria-current': a === actual ? 'page' : null,
        'aria-label': a.titulo + ', ' + (n === 1 ? '1 entrada' : n + ' entradas')
      }, a.titulo, h('span', { class: 'mono nav-cuenta', 'aria-hidden': 'true' }, String(n))));
    })));
  }

  function contexto(act) {
    var pref = act.id + ':';
    return {
      actividad: act,
      entradas: act.entradas.slice(),
      clave: function (k) { return pref + k; },
      leer: function (k, d) { return App.almacen.leer(pref + k, d); },
      guardar: function (k, v) { return App.almacen.guardar(pref + k, v); }
    };
  }

  function desmontar() {
    if (App.ui.ficha) App.ui.ficha.cerrar(false);
    if (montada && montada.inst && typeof montada.inst.desmontar === 'function') {
      try { montada.inst.desmontar(); } catch (e) { /* la vista ya no está; no hay nada que reparar */ }
    }
    montada = null;
  }

  function resolver() {
    var h = App.dom.h;
    var m = /^#\/([^\/?]+)/.exec(location.hash);
    var pedida = m ? decodeURIComponent(m[1]) : null;
    var act = actividades.filter(function (a) { return a.id === pedida; })[0];
    if (!act) {
      var ultima = App.almacen.leer('ultima:' + idioma, null);
      var lista = ordenadas(idioma);
      act = lista.filter(function (a) { return a.id === ultima; })[0] || lista[0];
    }
    if (act && act.idioma !== idioma) { idioma = act.idioma; App.almacen.guardar('idioma', idioma); }
    pintarIdiomas();
    pintarNav(act);
    document.documentElement.setAttribute('data-idioma', idioma);
    if (montada && montada.act === act) return;
    desmontar();
    var main = document.getElementById('principal');
    App.dom.vaciar(main);
    if (!act) {
      main.appendChild(h('div', { class: 'vacio' }, h('p', null, 'No hay actividades registradas para ' + App.IDIOMAS[idioma].etiqueta.toLowerCase() + '.')));
      return;
    }
    App.almacen.guardar('ultima:' + idioma, act.id);
    var seccion = h('section', { class: 'actividad', 'data-actividad': act.id });
    main.appendChild(seccion);
    var inst = null;
    try {
      inst = act.montar(seccion, contexto(act)) || null;
    } catch (err) {
      App.dom.vaciar(seccion);
      seccion.appendChild(h('div', { class: 'aviso-local', role: 'alert' },
        h('p', null, 'La actividad «' + act.titulo + '» falló al abrirse: ' + (err && err.message ? err.message : String(err))),
        h('p', { class: 'mono' }, act.archivo)));
    }
    montada = { act: act, inst: inst };
    document.title = act.titulo + ' · Práctica de idiomas';
  }

  function arrancar() {
    listo = true;
    if (!persistente) {
      App.aviso('Almacenamiento', 'Este navegador no permite guardar datos para archivos abiertos desde el disco. Los borradores y el medidor se perderán al recargar.');
    }
    cargarContenido();
    var guardado = App.almacen.leer('idioma', 'en');
    idioma = App.IDIOMAS[guardado] ? guardado : 'en';
    pintarAvisos();
    window.addEventListener('hashchange', resolver);
    resolver();
  }

  document.addEventListener('DOMContentLoaded', arrancar);
})();
