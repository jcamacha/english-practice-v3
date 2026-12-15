/*
 * ficha.js — pieza compartida: la ficha lateral de las nubes.
 *
 * App.ui.ficha.esquema   esquema base de una entrada "con ficha" (ver ARQUITECTURA.md §5.2).
 *                        Las vistas de nube lo extienden con sus campos de agrupación.
 * App.ui.ficha.abrir({ entrada, actividad, meta, origen })
 *   entrada    objeto que cumple el esquema
 *   actividad  la definición registrada (usa id, idioma y titulo)
 *   meta       lista de textos cortos para la línea superior (tipo, registro, nivel...)
 *   origen     elemento que recibe el foco al cerrar (el nodo clicado)
 * App.ui.ficha.cerrar(devolverFoco)
 *
 * Es un panel lateral, no un modal: el resto de la página sigue usable.
 * Se cierra con Esc o con el botón Cerrar.
 */
(function () {
  'use strict';
  var App = (window.App = window.App || {});
  var h = App.dom.h;
  var T = { tipo: 'texto' };
  var TO = { tipo: 'texto', opcional: true };

  var esquema = {
    tipo: 'objeto',
    campos: {
      id: { tipo: 'id' },
      texto: T,
      pinyin: TO,
      significado: T,
      uso: { tipo: 'objeto', campos: { registro: T, situacion: T, conQuienSi: T, conQuienNo: T } },
      porQue: T,
      descomposicion: {
        tipo: 'lista', opcional: true, min: 1,
        de: { tipo: 'objeto', campos: { hanzi: T, pinyin: T, significado: T } }
      },
      contexto: {
        tipo: 'lista', min: 1, max: 2,
        de: {
          tipo: 'objeto',
          campos: {
            titulo: TO,
            lineas: {
              tipo: 'lista', min: 1,
              de: { tipo: 'objeto', campos: { quien: TO, texto: T, pinyin: TO, significado: TO } }
            }
          },
          comprobar: function (c) {
            return c.lineas.some(function (l) { return /\[\[.+?\]\]/.test(l.texto); })
              ? null : 'ninguna línea marca la expresión con [[ ]].';
          }
        }
      },
      practicas: {
        tipo: 'lista', min: 1,
        de: { tipo: 'objeto', campos: { consigna: T, estructura: T, modelo: T, modeloPinyin: TO, modeloSignificado: TO } }
      },
      relacionados: { tipo: 'lista', opcional: true, de: { tipo: 'id' } }
    }
  };

  var origen = null;

  function panel() { return document.getElementById('ficha'); }

  function bloque(n, titulo) {
    var hijos = Array.prototype.slice.call(arguments, 2);
    return h('section', { class: 'ficha-bloque' },
      h('h3', { class: 'ficha-bloque-titulo' }, h('span', { class: 'mono ficha-num' }, String(n)), titulo),
      hijos);
  }

  function abrir(o) {
    var e = o.entrada;
    var zh = o.actividad.idioma === 'zh';
    var lang = App.IDIOMAS[o.actividad.idioma].lang;
    var p = panel();
    origen = o.origen || null;
    App.dom.vaciar(p);

    var titulo = h('h2', { id: 'ficha-titulo', class: 'ficha-titulo' + (zh ? ' han' : ''), tabindex: '-1', lang: lang }, e.texto);

    var cabeza = h('header', { class: 'ficha-cabeza' },
      h('div', { class: 'ficha-cabeza-fila' },
        h('p', { class: 'mono ficha-meta' }, [o.actividad.titulo].concat(o.meta || []).join(' · ')),
        h('button', { type: 'button', class: 'boton ficha-cerrar', onclick: function () { cerrar(true); } }, 'Cerrar')),
      titulo,
      e.pinyin ? h('p', { class: 'mono pinyin ficha-pinyin', lang: 'zh-Latn-pinyin' }, e.pinyin) : null,
      h('p', { class: 'ficha-significado' }, e.significado));

    var uso = bloque(1, 'Cuándo y cómo se usa',
      h('dl', { class: 'ficha-uso' },
        h('dt', null, 'Registro'), h('dd', null, e.uso.registro),
        h('dt', null, 'Situación'), h('dd', null, e.uso.situacion),
        h('dt', null, 'Con quién sí'), h('dd', null, e.uso.conQuienSi),
        h('dt', null, 'Con quién no'), h('dd', null, e.uso.conQuienNo)));

    var porQue = bloque(2, 'Por qué significa eso',
      h('p', null, e.porQue),
      e.descomposicion ? h('div', { class: 'ficha-descomp' },
        h('p', { class: 'mono ficha-sub' }, 'Cómo se descompone'),
        h('ol', null, e.descomposicion.map(function (d) {
          return h('li', null,
            h('span', { class: 'han', lang: lang }, d.hanzi), ' ',
            h('span', { class: 'mono pinyin', lang: 'zh-Latn-pinyin' }, d.pinyin), ' ',
            h('span', null, d.significado));
        }))) : null);

    var contexto = bloque(3, 'En contexto', e.contexto.map(function (c) {
      return h('div', { class: 'dialogo' },
        c.titulo ? h('p', { class: 'mono ficha-sub' }, c.titulo) : null,
        c.lineas.map(function (l) {
          return h('div', { class: 'dialogo-linea' },
            l.quien ? h('span', { class: 'mono dialogo-quien' }, l.quien) : null,
            h('div', { class: 'dialogo-cuerpo' },
              h('p', { lang: lang, class: zh ? 'han' : null }, App.dom.marcado(l.texto)),
              l.pinyin ? h('p', { class: 'mono pinyin', lang: 'zh-Latn-pinyin' }, App.dom.marcado(l.pinyin)) : null,
              l.significado ? h('p', { class: 'dialogo-significado' }, l.significado) : null));
        }));
    }));

    var expresion = e.texto + (e.pinyin ? ' (' + e.pinyin + ')' : '') + ' — ' + e.significado;
    var escribe = bloque(4, 'Escribe tú', e.practicas.map(function (pr, i) {
      return App.ui.recuadro({
        clave: o.actividad.id + ':' + e.id + ':practica:' + i,
        idioma: o.actividad.idioma,
        etiqueta: e.practicas.length > 1 ? 'Práctica ' + (i + 1) : 'Tu versión',
        consigna: pr.consigna,
        estructura: pr.estructura,
        tarea: pr.consigna,
        expresion: expresion,
        modelos: [{ texto: pr.modelo, pinyin: pr.modeloPinyin, significado: pr.modeloSignificado }],
        modelosTrasEscribir: false
      });
    }));

    p.appendChild(cabeza);
    p.appendChild(h('div', { class: 'ficha-cuerpo' }, uso, porQue, contexto, escribe));
    p.hidden = false;
    p.scrollTop = 0;
    document.body.classList.add('con-ficha');
    titulo.focus();
  }

  function cerrar(devolverFoco) {
    var p = panel();
    if (!p || p.hidden) return;
    p.hidden = true;
    App.dom.vaciar(p);
    document.body.classList.remove('con-ficha');
    if (devolverFoco) {
      if (origen && origen.isConnected) origen.focus();
      else document.getElementById('principal').focus();
    }
    origen = null;
  }

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' || ev.key === 'Esc') {
      var p = panel();
      if (p && !p.hidden) { ev.preventDefault(); cerrar(true); }
    }
  });

  App.ui.ficha = { esquema: esquema, abrir: abrir, cerrar: cerrar };
})();
