/*
 * dom.js — utilidades de DOM compartidas por todo el proyecto.
 * Se carga primero. No depende de nada.
 *
 *   App.dom.h(etiqueta, atributos, ...hijos)  crea elementos sin innerHTML
 *   App.dom.marcado(texto)                    convierte [[así]] en <mark>así</mark>
 *   App.dom.sinMarcas(texto)                  quita los [[ ]]
 *   App.dom.vaciar(elemento)
 *   App.ui.encabezado(ctx, cuenta)            cabecera estándar de una actividad
 *   App.ui.vacio(ctx, texto)                  estado vacío honesto
 */
(function () {
  'use strict';
  var App = (window.App = window.App || {});
  App.ui = App.ui || {};

  function anexar(el, hijos) {
    for (var i = 0; i < hijos.length; i++) {
      var c = hijos[i];
      if (c == null || c === false) continue;
      if (Array.isArray(c)) { anexar(el, c); continue; }
      el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
    }
  }

  function h(etiqueta, atributos) {
    var el = document.createElement(etiqueta);
    if (atributos) {
      Object.keys(atributos).forEach(function (k) {
        var v = atributos[k];
        if (v == null || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'style' && typeof v === 'object') {
          Object.keys(v).forEach(function (p) { el.style.setProperty(p, v[p]); });
        } else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, String(v));
      });
    }
    anexar(el, Array.prototype.slice.call(arguments, 2));
    return el;
  }

  function marcado(texto) {
    var frag = document.createDocumentFragment();
    String(texto).split(/\[\[|\]\]/).forEach(function (parte, i) {
      if (!parte) return;
      frag.appendChild(i % 2 ? h('mark', null, parte) : document.createTextNode(parte));
    });
    return frag;
  }

  function sinMarcas(texto) { return String(texto).replace(/\[\[|\]\]/g, ''); }

  function vaciar(el) { while (el.firstChild) el.removeChild(el.firstChild); }

  App.dom = { h: h, marcado: marcado, sinMarcas: sinMarcas, vaciar: vaciar };

  App.ui.encabezado = function (ctx, cuenta) {
    var a = ctx.actividad;
    return h('header', { class: 'actividad-cabeza' },
      h('p', { class: 'mono actividad-meta' }, App.IDIOMAS[a.idioma].etiqueta + ' · ' + cuenta),
      h('h1', { class: 'actividad-titulo' }, a.titulo),
      a.descripcion ? h('p', { class: 'actividad-descripcion' }, a.descripcion) : null);
  };

  App.ui.vacio = function (ctx, texto) {
    var a = ctx.actividad;
    return h('div', { class: 'vacio' },
      h('p', { class: 'vacio-titulo' }, 'Todavía no hay contenido en esta actividad.'),
      h('p', null, texto),
      a.rechazadas
        ? h('p', null, (a.rechazadas === 1 ? '1 entrada se rechazó' : a.rechazadas + ' entradas se rechazaron') +
            ' por errores de formato. El aviso de arriba dice cuál y por qué.')
        : null);
  };
})();
