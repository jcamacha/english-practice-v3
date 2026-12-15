/*
 * core/app.js
 * Espacio de nombres App, configuración, registro de actividades, enrutador por hash,
 * cromo (conmutador de idioma, navegación, avisos) y arranque.
 * Ninguna actividad concreta se menciona aquí: todo se descubre por registro.
 */
(function () {
  'use strict';

  var App = window.App = window.App || {};
  App.ui = App.ui || {};

  App.config = {
    nombre: 'Práctica de idiomas',
    storagePrefix: 'ep3:',
    idiomas: [
      { id: 'en', nombre: 'Inglés', llm: 'inglés', perfil: 'B1-B2', htmlLang: 'en' },
      { id: 'zh', nombre: 'Chino', llm: 'chino mandarín', perfil: 'HSK2', htmlLang: 'zh-CN' }
    ]
  };

  App.idioma = function (id) {
    var list = App.config.idiomas;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  };

  /* ------------------------------------------------------------------
   * Problemas visibles: errores de carga, de registro o de ejecución.
   * Nunca se escriben en consola; se muestran en el cromo y en #/contenido.
   * ------------------------------------------------------------------ */
  var appProblems = [];

  App.reportProblem = function (p) {
    appProblems.push({
      area: (p && p.area) || 'app',
      fuente: (p && p.fuente) || '',
      mensaje: (p && p.mensaje) || 'Error sin descripción'
    });
    renderNotices();
  };
  App.appProblems = function () { return appProblems.slice(); };

  function shortPath(f) {
    if (!f) return '';
    var parts = String(f).split('/');
    return parts.slice(-2).join('/');
  }

  window.addEventListener('error', function (e) {
    if (!e || !e.message) return;
    App.reportProblem({
      area: 'ejecución',
      fuente: shortPath(e.filename) + (e.lineno ? ':' + e.lineno : ''),
      mensaje: e.message
    });
  });
  window.addEventListener('unhandledrejection', function (e) {
    var r = e && e.reason;
    App.reportProblem({ area: 'ejecución', mensaje: String((r && r.message) || r || 'Promesa rechazada') });
  });

  /* ------------------------------------------------------------------
   * Registro de actividades y vistas del sistema
   * ------------------------------------------------------------------ */
  var ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  var activities = [];
  var systemViews = [];

  function findView(id) {
    var all = activities.concat(systemViews);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }

  function currentSource() {
    var s = document.currentScript;
    return (s && s.getAttribute('src')) || 'archivo desconocido';
  }

  App.registerActivity = function (def) {
    var source = currentSource();
    var errs = [];
    if (!def || typeof def !== 'object') {
      errs.push('la definición debe ser un objeto');
    } else {
      if (typeof def.id !== 'string' || !ID_RE.test(def.id)) errs.push('id inválido (minúsculas y guiones): ' + JSON.stringify(def.id));
      else if (findView(def.id)) errs.push('el id "' + def.id + '" ya está registrado');
      if (!App.idioma(def.lang)) errs.push('lang debe ser uno de: ' + App.config.idiomas.map(function (l) { return l.id; }).join(', '));
      if (typeof def.title !== 'string' || !def.title.trim()) errs.push('falta title');
      if (typeof def.mount !== 'function') errs.push('falta mount(root, ctx)');
      if (def.content) {
        if (typeof def.content.type !== 'string' || !ID_RE.test(def.content.type)) errs.push('content.type inválido');
        if (!def.content.schema || typeof def.content.schema !== 'object') errs.push('content.schema debe ser un objeto de campos');
        else if (!def.content.schema.id) errs.push('content.schema necesita un campo id');
      }
      if (def.unit && !(Array.isArray(def.unit) && def.unit.length === 2)) errs.push('unit debe ser [singular, plural]');
    }
    if (errs.length) {
      App.reportProblem({ area: 'registro', fuente: source, mensaje: 'Actividad no registrada: ' + errs.join('; ') });
      return false;
    }
    if (def.content && !App.content.defineType(def.content.type, def.content.schema, def.id)) {
      App.reportProblem({ area: 'registro', fuente: source, mensaje: 'Actividad "' + def.id + '" no registrada: el tipo de contenido "' + def.content.type + '" ya pertenece a otra actividad.' });
      return false;
    }
    activities.push({
      id: def.id,
      lang: def.lang,
      title: def.title,
      summary: def.summary || '',
      order: typeof def.order === 'number' ? def.order : 100,
      unit: def.unit || ['entrada cargada', 'entradas cargadas'],
      planned: typeof def.planned === 'number' ? def.planned : null,
      content: def.content || null,
      mount: def.mount,
      source: source
    });
    if (started) { renderNav(currentId); }
    return true;
  };

  App.registerSystemView = function (def) {
    if (!def || !ID_RE.test(def.id || '') || typeof def.mount !== 'function' || findView(def.id)) {
      App.reportProblem({ area: 'registro', fuente: currentSource(), mensaje: 'Vista del sistema no registrada.' });
      return false;
    }
    systemViews.push({ id: def.id, title: def.title || def.id, mount: def.mount, system: true, lang: null, content: null, source: currentSource() });
    return true;
  };

  App.activities = function (lang) {
    return activities
      .filter(function (a) { return !lang || a.lang === lang; })
      .sort(function (a, b) { return (a.order - b.order) || a.id.localeCompare(b.id); });
  };
  App.activity = function (id) {
    for (var i = 0; i < activities.length; i++) if (activities[i].id === id) return activities[i];
    return null;
  };

  /* ------------------------------------------------------------------
   * Navegación por hash: #/<idVista>/<param1>/<param2>
   * ------------------------------------------------------------------ */
  App.navigate = function () {
    var parts = [].slice.call(arguments).filter(function (p) { return p !== null && p !== undefined && p !== ''; });
    var hash = '#/' + parts.map(function (p) { return encodeURIComponent(String(p)); }).join('/');
    if (location.hash === hash) route();
    else location.hash = hash;
  };

  var started = false;
  var current = null;     // { id, instance }
  var currentId = null;
  var currentLang = 'en';
  var firstRoute = true;

  function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }

  function defaultFor(lang) {
    var list = App.activities(lang);
    if (!list.length) return null;
    var last = App.store.get('ultima:' + lang, null);
    for (var i = 0; i < list.length; i++) if (list[i].id === last) return list[i];
    return list[0];
  }

  function route() {
    var hash = location.hash || '';
    if (hash && hash.indexOf('#/') !== 0) return; // anclas internas: no son rutas
    var parts = hash.slice(2).split('/').filter(Boolean).map(safeDecode);

    if (!parts.length) {
      var def = defaultFor(currentLang) || App.activities()[0];
      if (def) { location.replace('#/' + def.id); return; }
      renderNav(null);
      showMessage('No hay actividades registradas', 'Revisa que manifest.js liste al menos un archivo en "actividades" y que no aparezcan errores de registro arriba.');
      return;
    }

    var view = findView(parts[0]);
    if (!view) {
      renderNav(null);
      showMessage('Esta sección no existe', 'La dirección "' + hash + '" no corresponde a ninguna actividad registrada.');
      return;
    }
    if (view.lang && view.lang !== currentLang) {
      currentLang = view.lang;
      App.store.set('idioma', currentLang);
      renderLangSwitch();
    }
    renderNav(view.id);
    mountView(view, parts.slice(1));
  }

  function makeCtx(def, params) {
    var type = def.content && def.content.type;
    return {
      activity: def,
      lang: def.lang,
      params: params,
      entries: type ? App.content.entries(type) : [],
      problems: type ? App.content.problems(type) : [],
      store: App.store.scope(def.id),
      navigate: function () { App.navigate.apply(null, [def.id].concat([].slice.call(arguments))); }
    };
  }

  function unmountCurrent() {
    if (current && current.instance && typeof current.instance.unmount === 'function') {
      try { current.instance.unmount(); } catch (e) {
        App.reportProblem({ area: 'ejecución', fuente: current.id, mensaje: 'Error al cerrar la vista: ' + e.message });
      }
    }
    current = null;
  }

  function mountView(def, params) {
    var h = App.dom.h;
    unmountCurrent();
    App.ui.Ficha.close({ restoreFocus: false });
    var host = document.getElementById('view');
    App.dom.clear(host);
    var root = h('div', { class: 'view-root', 'data-view': def.id });
    host.appendChild(root);
    var instance = null;
    try {
      instance = def.mount(root, makeCtx(def, params)) || null;
    } catch (e) {
      App.dom.clear(root);
      root.appendChild(h('div', { class: 'notice notice-error' },
        h('h1', { tabindex: '-1' }, def.title),
        h('p', null, 'Esta actividad falló al abrirse: ' + e.message),
        h('p', { class: 'meta' }, 'Archivo: ' + def.source + '. Las demás actividades siguen funcionando.')));
      App.reportProblem({ area: 'actividad', fuente: def.source, mensaje: 'La actividad "' + def.title + '" falló al abrirse: ' + e.message });
    }
    current = { id: def.id, instance: instance };
    currentId = def.id;
    if (!def.system) App.store.set('ultima:' + def.lang, def.id);
    document.title = def.title + ' · ' + App.config.nombre;
    if (!firstRoute) {
      window.scrollTo(0, 0);
      var h1 = root.querySelector('h1');
      if (h1) {
        if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1');
        h1.focus({ preventScroll: true });
      }
    }
    firstRoute = false;
  }

  function showMessage(title, text) {
    var h = App.dom.h;
    unmountCurrent();
    currentId = null;
    var host = document.getElementById('view');
    App.dom.clear(host);
    host.appendChild(h('div', { class: 'view-root' },
      h('div', { class: 'empty' }, h('h1', { tabindex: '-1' }, title), h('p', null, text))));
  }

  /* ------------------------------------------------------------------
   * Cromo: conmutador de idioma, navegación, avisos
   * ------------------------------------------------------------------ */
  function setLang(id) {
    if (!App.idioma(id)) return;
    currentLang = id;
    App.store.set('idioma', id);
    renderLangSwitch();
    var def = defaultFor(id);
    if (def) App.navigate(def.id);
    else {
      renderNav(null);
      showMessage('Sin actividades en ' + App.idioma(id).nombre.toLowerCase(), 'Todavía no hay ninguna actividad registrada para este idioma.');
    }
  }

  function renderLangSwitch() {
    var el = document.getElementById('lang-switch');
    if (!el) return;
    App.dom.clear(el);
    App.config.idiomas.forEach(function (l) {
      el.appendChild(App.dom.h('button', {
        type: 'button',
        'aria-pressed': String(l.id === currentLang),
        onclick: function () { if (l.id !== currentLang) setLang(l.id); }
      }, l.nombre));
    });
  }

  function renderNav(activeId) {
    var el = document.getElementById('nav');
    if (!el) return;
    var h = App.dom.h;
    App.dom.clear(el);
    var list = App.activities(currentLang);
    if (!list.length) {
      el.appendChild(h('p', { class: 'meta nav-empty' }, 'No hay actividades registradas para este idioma.'));
      return;
    }
    list.forEach(function (a) {
      el.appendChild(h('a', {
        class: 'tab',
        href: '#/' + a.id,
        'aria-current': a.id === activeId ? 'page' : null
      }, a.title));
    });
  }

  function renderNotices() {
    var el = document.getElementById('notices');
    if (!el || !started) return;
    var h = App.dom.h;
    App.dom.clear(el);
    var contentProblems = App.content.problems();
    var rejected = App.content.rejectedCount();
    var total = contentProblems.length + appProblems.length;
    if (total) {
      var parts = [];
      if (rejected) parts.push(rejected + (rejected === 1 ? ' entrada de contenido rechazada' : ' entradas de contenido rechazadas'));
      var otherContent = contentProblems.filter(function (p) { return p.indice === undefined; }).length;
      if (otherContent) parts.push(otherContent + (otherContent === 1 ? ' archivo de contenido con error' : ' archivos de contenido con error'));
      if (appProblems.length) parts.push(appProblems.length + (appProblems.length === 1 ? ' error de carga o ejecución' : ' errores de carga o ejecución'));
      el.appendChild(h('div', { class: 'notice notice-error', role: 'alert' },
        h('strong', null, 'Hay problemas: '), parts.join(', ') + '. ',
        h('a', { href: '#/contenido' }, 'Ver detalle')));
    }
    if (!App.store.available()) {
      el.appendChild(h('div', { class: 'notice' },
        'Este navegador no permite guardar datos locales: tus borradores y el medidor se perderán al recargar.'));
    }
  }
  App.renderNotices = renderNotices;

  /* ------------------------------------------------------------------
   * Arranque (lo llama core/loader.js cuando terminó de cargar todo)
   * ------------------------------------------------------------------ */
  App.start = function () {
    if (started) return;
    App.content.validateAll();
    var saved = App.store.get('idioma', null);
    if (App.idioma(saved)) currentLang = saved;
    App.ui.Ficha.init(document.getElementById('ficha'));
    var skip = document.getElementById('skip');
    if (skip) skip.addEventListener('click', function () {
      var h1 = document.querySelector('#view h1');
      var target = h1 || document.getElementById('view');
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus();
    });
    started = true;
    renderLangSwitch();
    renderNotices();
    window.addEventListener('hashchange', route);
    route();
  };
})();
