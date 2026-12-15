/*
 * core/dom.js
 * Utilidades mínimas de DOM. Todo el contenido entra como texto (textContent),
 * nunca como HTML: un archivo de contenido no puede inyectar marcado.
 */
(function () {
  'use strict';

  var App = window.App;

  function append(el, child) {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) { child.forEach(function (c) { append(el, c); }); return; }
    if (typeof child === 'object' && child.nodeType) el.appendChild(child);
    else el.appendChild(document.createTextNode(String(child)));
  }

  /* h('button', { class: 'btn', onclick: fn, 'aria-pressed': 'true' }, 'Texto', otroNodo) */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'style' && typeof v === 'object') Object.keys(v).forEach(function (s) { el.style[s] = v[s]; });
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, String(v));
      });
    }
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }

  function clear(el) {
    while (el && el.firstChild) el.removeChild(el.firstChild);
    return el;
  }

  /* Convierte "texto con [[expresión]] marcada" en nodos con <mark>. */
  function marked(text) {
    var frag = document.createDocumentFragment();
    var s = String(text);
    var re = /\[\[([\s\S]+?)\]\]/g;
    var last = 0;
    var m;
    while ((m = re.exec(s))) {
      if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
      frag.appendChild(h('mark', { class: 'hl' }, m[1]));
      last = re.lastIndex;
    }
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    return frag;
  }

  function strip(text) { return String(text).replace(/\[\[|\]\]/g, ''); }

  var counter = 0;
  function uid(prefix) { counter += 1; return (prefix || 'id') + '-' + counter; }

  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reducedMotion() { return !!(mq && mq.matches); }
  function onReducedMotionChange(cb) {
    if (!mq) return function () {};
    var f = function () { cb(mq.matches); };
    if (mq.addEventListener) mq.addEventListener('change', f); else if (mq.addListener) mq.addListener(f);
    return function () {
      if (mq.removeEventListener) mq.removeEventListener('change', f); else if (mq.removeListener) mq.removeListener(f);
    };
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return String(iso); }
  }

  function unique(list) {
    var out = [];
    list.forEach(function (v) { if (out.indexOf(v) < 0) out.push(v); });
    return out;
  }

  App.dom = {
    h: h,
    clear: clear,
    marked: marked,
    strip: strip,
    uid: uid,
    reducedMotion: reducedMotion,
    onReducedMotionChange: onReducedMotionChange,
    formatDate: formatDate,
    unique: unique,
    langAttr: function (lang) { var l = App.idioma(lang); return l ? l.htmlLang : null; }
  };
})();
