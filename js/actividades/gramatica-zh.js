/*
 * Actividad 4 · Gramática china. Vista propia: un tema a la vez, con regla,
 * medidor de exigencia y tres tareas. Usa la pieza compartida App.ui.recuadro.
 * El contenido vive en contenido/gramatica-zh.js.
 *
 * Medidor: arranca en 10. "Aguantó" sube uno (tope 10). "Se rompió" baja uno
 * (mínimo 1) y pide elegir en qué se rompió. Se guarda por tema en
 * gramatica-zh:medidor:<id>.
 */
(function () {
  'use strict';
  var App = window.App;
  var h = App.dom.h;
  var T = { tipo: 'texto' };
  var TO = { tipo: 'texto', opcional: true };
  var HAN = { hanzi: T, pinyin: T, significado: T };

  var FALLOS = [
    'Orden de las palabras',
    'La estructura del tema',
    'Vocabulario',
    'Caracteres: no recordé cómo se escriben',
    'Tonos o pinyin',
    'Me trabé al decirlo en voz alta'
  ];

  function fecha() {
    try {
      return new Date().toLocaleString('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return new Date().toISOString().slice(0, 16).replace('T', ' '); }
  }

  function medidor(ctx, tema) {
    var clave = 'medidor:' + tema.id;
    var st = ctx.leer(clave, null);
    if (!st || typeof st.nivel !== 'number') st = { nivel: 10, historial: [] };
    st.nivel = Math.min(10, Math.max(1, Math.round(st.nivel)));
    if (!Array.isArray(st.historial)) st.historial = [];
    var fallos = tema.fallos || FALLOS;
    var idBase = 'med-' + tema.id;

    var caja = h('section', { class: 'medidor', 'aria-labelledby': idBase + '-t' });
    function guardar() { ctx.guardar(clave, st); }

    function pintar(enfocar) {
      App.dom.vaciar(caja);
      var barra = h('div', {
        class: 'medidor-barra', role: 'meter', 'aria-valuemin': '1', 'aria-valuemax': '10',
        'aria-valuenow': String(st.nivel), 'aria-valuetext': 'Nivel ' + st.nivel + ' de 10', 'aria-labelledby': idBase + '-t'
      });
      for (var i = 1; i <= 10; i++) barra.appendChild(h('span', { class: 'medidor-seg' + (i <= st.nivel ? ' lleno' : '') }));

      var zonaFallo = h('fieldset', { class: 'medidor-fallo', hidden: true },
        h('legend', null, '¿En qué se rompió?'),
        fallos.map(function (f, i) {
          return h('label', { class: 'opcion' }, h('input', { type: 'radio', name: idBase + '-f', value: f, checked: i === 0 }), h('span', null, f));
        }),
        h('div', { class: 'barra' },
          h('button', { type: 'button', class: 'boton', onclick: function () {
            var marcado = caja.querySelector('input[name="' + idBase + '-f"]:checked');
            st.nivel = Math.max(1, st.nivel - 1);
            st.historial.unshift({ fecha: fecha(), resultado: 'se rompió', fallo: marcado ? marcado.value : '' });
            st.historial = st.historial.slice(0, 20);
            guardar();
            pintar(true);
          } }, 'Registrar'),
          h('button', { type: 'button', class: 'boton', onclick: function () { pintar(true); } }, 'Cancelar')));

      var btnRompio = h('button', { type: 'button', class: 'boton', onclick: function () {
        zonaFallo.hidden = false;
        var primero = zonaFallo.querySelector('input');
        if (primero) primero.focus();
      } }, 'Se rompió');
      var btnAguanto = h('button', { type: 'button', class: 'boton', onclick: function () {
        st.nivel = Math.min(10, st.nivel + 1);
        st.historial.unshift({ fecha: fecha(), resultado: 'aguantó', fallo: '' });
        st.historial = st.historial.slice(0, 20);
        guardar();
        pintar(true);
      } }, 'Aguantó');

      caja.appendChild(h('h3', { id: idBase + '-t', class: 'medidor-titulo' }, 'Medidor de exigencia'));
      caja.appendChild(h('p', { class: 'medidor-texto' }, 'Arranca en 10. Si el tema aguantó, sube uno (tope 10); si se rompió, baja uno y anotas en qué.'));
      caja.appendChild(h('div', { class: 'medidor-fila' }, barra, h('p', { class: 'mono medidor-valor', 'aria-hidden': 'true' }, st.nivel + '/10')));
      caja.appendChild(h('div', { class: 'barra' }, btnAguanto, btnRompio));
      caja.appendChild(zonaFallo);
      if (st.historial.length) {
        caja.appendChild(h('div', { class: 'medidor-historial' },
          h('p', { class: 'mono ficha-sub' }, 'Últimos registros'),
          h('ul', null, st.historial.slice(0, 5).map(function (r) {
            return h('li', null, h('span', { class: 'mono' }, r.fecha), ' · ', r.resultado, r.fallo ? ' · ' + r.fallo : '');
          }))));
      }
      if (enfocar) btnAguanto.focus();
    }
    pintar(false);
    return caja;
  }

  App.registrarActividad({
    id: 'gramatica-zh',
    idioma: 'zh',
    titulo: 'Gramática',
    descripcion: 'Un tema a la vez: la regla, tres tareas con molde y vocabulario, y un medidor de exigencia por tema.',
    orden: 10,
    esquema: {
      tipo: 'objeto',
      campos: {
        id: { tipo: 'id' },
        tema: T,
        titulo: T,
        regla: T,
        tareas: {
          tipo: 'lista', min: 3, max: 3,
          de: {
            tipo: 'objeto',
            campos: {
              consigna: T,
              situacion: T,
              molde: T,
              vocabulario: { tipo: 'lista', min: 1, de: { tipo: 'objeto', campos: HAN } },
              modelos: { tipo: 'lista', min: 2, max: 2, de: { tipo: 'objeto', campos: HAN } }
            }
          }
        },
        fallos: { tipo: 'lista', opcional: true, min: 2, de: T },
        nota: TO
      }
    },

    montar: function (raiz, ctx) {
      var entradas = ctx.entradas;
      var n = entradas.length;
      raiz.appendChild(App.ui.encabezado(ctx, n + (n === 1 ? ' tema' : ' temas')));
      if (!n) {
        raiz.appendChild(App.ui.vacio(ctx, 'Esta actividad lee contenido/gramatica-zh.js y ese archivo todavía no tiene temas. El formato está en ARQUITECTURA.md, sección 5.'));
        return null;
      }

      var actual = ctx.leer('tema', entradas[0].id);
      if (!entradas.some(function (e) { return e.id === actual; })) actual = entradas[0].id;

      var botones = {};
      raiz.appendChild(h('div', { class: 'temas', role: 'group', 'aria-label': 'Temas' }, entradas.map(function (e) {
        botones[e.id] = h('button', { type: 'button', class: 'boton tema-boton', 'aria-pressed': 'false', onclick: function () { elegir(e.id); } },
          h('span', { class: 'han', lang: 'zh-Hans' }, e.tema), h('span', { class: 'tema-sub' }, e.titulo));
        return botones[e.id];
      })));
      var zona = h('div', { class: 'tema-zona' });
      raiz.appendChild(zona);

      function elegir(id) {
        actual = id;
        ctx.guardar('tema', id);
        Object.keys(botones).forEach(function (k) { botones[k].setAttribute('aria-pressed', String(k === id)); });
        var t = entradas.filter(function (e) { return e.id === id; })[0];
        App.dom.vaciar(zona);
        zona.appendChild(h('article', { class: 'tema' },
          h('h2', { class: 'tema-titulo' }, h('span', { class: 'han', lang: 'zh-Hans' }, t.tema), ' ', h('span', { class: 'tema-titulo-es' }, t.titulo)),
          h('section', { class: 'tema-regla' }, h('h3', null, 'La regla'), h('p', null, t.regla), t.nota ? h('p', { class: 'tema-nota' }, t.nota) : null),
          medidor(ctx, t),
          t.tareas.map(function (ta, i) {
            return h('section', { class: 'tarea' },
              h('h3', null, 'Tarea ' + (i + 1)),
              h('p', { class: 'tarea-consigna-zh' }, ta.consigna),
              h('p', { class: 'tarea-situacion' }, ta.situacion),
              h('p', { class: 'tarea-molde han', lang: 'zh-Hans' }, ta.molde),
              h('div', { class: 'vocab' },
                h('p', { class: 'mono ficha-sub' }, 'Vocabulario'),
                h('ul', null, ta.vocabulario.map(function (v) {
                  return h('li', null, h('span', { class: 'han', lang: 'zh-Hans' }, v.hanzi), ' ',
                    h('span', { class: 'mono pinyin', lang: 'zh-Latn-pinyin' }, v.pinyin), ' ', h('span', null, v.significado));
                }))),
              App.ui.recuadro({
                clave: ctx.clave('borrador:' + t.id + ':' + i),
                idioma: 'zh',
                etiqueta: 'Tu frase',
                estructura: ta.molde,
                tarea: ta.consigna,
                situacion: ta.situacion,
                expresion: t.tema + ' (' + t.titulo + ')',
                modelos: ta.modelos.map(function (m) { return { texto: m.hanzi, pinyin: m.pinyin, significado: m.significado }; }),
                modelosTrasEscribir: true
              }));
          })));
      }
      elegir(actual);
      return null;
    }
  });
})();
