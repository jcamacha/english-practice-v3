/*
 * recuadro.js — pieza compartida: recuadro de escritura + prompt de revisión.
 *
 * App.ui.recuadro(opciones) -> HTMLElement
 *   clave              clave del almacén para el borrador (usa ctx.clave('...'))
 *   idioma             'en' | 'zh'  (idioma de lo que escribe el alumno)
 *   etiqueta           texto de la etiqueta del campo (por defecto "Tu versión")
 *   consigna           opcional: se muestra arriba del campo
 *   estructura         molde o estructura pedida; se muestra y va al prompt
 *   tarea              qué se pide, para el prompt (por defecto = consigna)
 *   situacion          opcional, para el prompt
 *   expresion          opcional: la expresión que se practica, para el prompt
 *   modelos            [{ texto, pinyin?, significado? }]  ocultos hasta pedirlos
 *   modelosTrasEscribir  true: el botón de modelos se habilita solo si ya escribió
 *
 * App.prompt.construir({ idioma, tarea, situacion, expresion, estructura, texto })
 *   -> texto del prompt. Útil si una vista quiere su propio botón.
 * App.prompt.copiar(texto) -> Promise<boolean>
 */
(function () {
  'use strict';
  var App = (window.App = window.App || {});
  var h = App.dom.h;
  var contador = 0;

  var PERFIL = {
    en: 'Actúa como mi profesor de inglés. Mi nivel es B1-B2 y mi lengua materna es el español de México.',
    zh: 'Actúa como mi profesor de chino mandarín. Mi nivel es HSK2 y mi lengua materna es el español de México.'
  };

  function construir(o) {
    var l = [PERFIL[o.idioma] || PERFIL.en, ''];
    l.push('TAREA: ' + o.tarea);
    if (o.situacion) l.push('SITUACIÓN: ' + o.situacion);
    if (o.expresion) l.push('EXPRESIÓN QUE DEBO USAR: ' + o.expresion);
    if (o.estructura) l.push('ESTRUCTURA PEDIDA: ' + o.estructura);
    l.push('', 'LO QUE ESCRIBÍ:');
    var t = (o.texto || '').trim();
    l.push(t ? '"""\n' + t + '\n"""' : '(Todavía no escribo nada. Dame una pista para empezar, sin darme la respuesta.)');
    l.push('', 'Revisa en este orden:',
      '1. ¿Cumplí la estructura pedida' + (o.expresion ? ' y usé bien la expresión' : '') + '? Sí o no, y por qué.',
      '2. Errores de gramática o vocabulario, uno por línea, con su corrección.',
      '3. ¿Suena natural para un hablante nativo? Si no, qué cambiarías.',
      '4. Mi frase corregida, lo más parecida posible a lo que escribí.');
    if (o.idioma === 'zh') l.push('5. Escribe cada versión en hanzi y en pinyin con marcas de tono.');
    l.push('', 'Responde en español, breve y directo.');
    return l.join('\n');
  }

  function copiar(texto) {
    function respaldo() {
      try {
        var ta = h('textarea', { class: 'fuera-de-vista', 'aria-hidden': 'true', readonly: true });
        ta.value = texto;
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand && document.execCommand('copy');
        document.body.removeChild(ta);
        return !!ok;
      } catch (e) { return false; }
    }
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto).then(function () { return true; }, function () { return respaldo(); });
    }
    return Promise.resolve(respaldo());
  }

  App.prompt = { construir: construir, copiar: copiar };

  App.ui.recuadro = function (o) {
    var id = 'recuadro-' + (++contador);
    var lang = (App.IDIOMAS[o.idioma] || App.IDIOMAS.en).lang;
    var modelos = o.modelos || [];

    var area = h('textarea', {
      id: id, class: 'recuadro-area', rows: '4', lang: lang,
      spellcheck: 'false', autocomplete: 'off', autocapitalize: 'off'
    });
    area.value = App.almacen.leer(o.clave, '') || '';

    var estado = h('p', { class: 'recuadro-estado mono', 'aria-live': 'polite' });
    var respaldo = h('div', { class: 'recuadro-respaldo', hidden: true });
    var btnPrompt = h('button', { type: 'button', class: 'boton recuadro-prompt' }, 'Copiar prompt');
    var listaModelos = h('div', { class: 'recuadro-modelos', hidden: true, id: id + '-modelos' },
      modelos.map(function (m, i) {
        return h('div', { class: 'modelo' },
          h('p', { class: 'mono modelo-num' }, modelos.length > 1 ? 'Modelo ' + (i + 1) : 'Modelo'),
          h('p', { class: 'modelo-texto' + (o.idioma === 'zh' ? ' han' : ''), lang: lang }, m.texto),
          m.pinyin ? h('p', { class: 'mono pinyin', lang: 'zh-Latn-pinyin' }, m.pinyin) : null,
          m.significado ? h('p', { class: 'modelo-significado' }, m.significado) : null);
      }));
    var btnModelos = modelos.length ? h('button', {
      type: 'button', class: 'boton', 'aria-expanded': 'false', 'aria-controls': id + '-modelos'
    }, modelos.length > 1 ? 'Ver modelos' : 'Ver modelo') : null;
    var pista = h('p', { class: 'recuadro-pista' });

    var temporizador = 0;
    function guardar() { clearTimeout(temporizador); App.almacen.guardar(o.clave, area.value); }
    function actualizar() {
      if (!btnModelos) return;
      var bloqueado = o.modelosTrasEscribir && !area.value.trim() && listaModelos.hidden;
      btnModelos.disabled = bloqueado;
      pista.textContent = bloqueado ? 'Escribe tu versión primero; luego se habilitan los modelos.' : '';
    }
    area.addEventListener('input', function () {
      clearTimeout(temporizador);
      temporizador = setTimeout(guardar, 300);
      actualizar();
    });
    area.addEventListener('blur', guardar);

    if (btnModelos) {
      btnModelos.addEventListener('click', function () {
        var abrir = listaModelos.hidden;
        listaModelos.hidden = !abrir;
        btnModelos.setAttribute('aria-expanded', String(abrir));
        btnModelos.textContent = abrir ? (modelos.length > 1 ? 'Ocultar modelos' : 'Ocultar modelo') : (modelos.length > 1 ? 'Ver modelos' : 'Ver modelo');
        actualizar();
      });
    }

    btnPrompt.addEventListener('click', function () {
      guardar();
      var texto = construir({
        idioma: o.idioma, tarea: o.tarea || o.consigna, situacion: o.situacion,
        expresion: o.expresion, estructura: o.estructura, texto: area.value
      });
      copiar(texto).then(function (ok) {
        if (ok) {
          respaldo.hidden = true;
          estado.textContent = 'Prompt copiado. Pégalo en tu chat.';
        } else {
          App.dom.vaciar(respaldo);
          var ta = h('textarea', { class: 'recuadro-area', rows: '6', readonly: true, id: id + '-prompt' });
          ta.value = texto;
          respaldo.appendChild(h('label', { for: id + '-prompt' }, 'El navegador no dejó copiar. Selecciona y copia este texto:'));
          respaldo.appendChild(ta);
          respaldo.hidden = false;
          estado.textContent = 'No se pudo copiar automáticamente.';
          ta.focus();
          ta.select();
        }
      });
    });

    actualizar();

    return h('div', { class: 'recuadro' },
      o.consigna ? h('p', { class: 'recuadro-consigna' }, o.consigna) : null,
      o.estructura ? h('p', { class: 'recuadro-estructura' }, h('span', { class: 'mono' }, 'Estructura '),
        h('span', { lang: lang, class: o.idioma === 'zh' ? 'han' : null }, o.estructura)) : null,
      h('label', { class: 'recuadro-etiqueta', for: id }, o.etiqueta || 'Tu versión'),
      h('div', { class: 'recuadro-campo' }, area, btnPrompt),
      h('div', { class: 'recuadro-pie' }, btnModelos, estado),
      pista,
      respaldo,
      listaModelos);
  };
})();
