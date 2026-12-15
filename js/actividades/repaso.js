/*
 * repaso.js — 6 · Repaso (inglés). Vista propia.
 *
 * Reúne las expresiones de Chunks que el alumno marcó como difíciles y las
 * presenta en cola, una tarjeta a la vez:
 *   «Otra vez»  la manda al final de la cola;
 *   «Ya lo sé»  la saca de la cola (y le quita la marca de difícil).
 * La cola ES la lista de marcadas, en orden: ep3:repaso:cola = [idDeChunks, ...].
 * Sobrevive a recargar. La vista elegida se guarda en ep3:repaso:vista.
 *
 * Dos límites del sistema y cómo se resuelven aquí sin tocar otros archivos:
 *
 * 1. El núcleo no ofrece una forma de leer las entradas de otra actividad.
 *    Este archivo va en el bloque 3 de index.html, ANTES del bloque de
 *    contenido, y envuelve App.contenido para quedarse con una referencia a los
 *    lotes de 'chunks'. El envoltorio no altera nada: llama siempre al
 *    original con los mismos argumentos, así que Chunks recibe y valida lo
 *    mismo de siempre. Si alguien mueve esta línea detrás del contenido, sale
 *    un aviso visible en vez de una cola vacía sin explicación.
 *    Como las entradas llegan sin validar, aquí se aceptan solo las que cumplen
 *    el esquema base de la ficha (App.ui.ficha.esquema); los campos propios de
 *    Chunks (tipo, funcion, registro...) no se revisan aquí: de eso avisa Chunks.
 *
 * 2. La ficha de Chunks no tiene un punto de extensión para añadir un botón
 *    «Difícil». Por eso Repaso tiene su propia pantalla «Marcar difíciles», que
 *    lista las expresiones de Chunks y permite marcarlas.
 */
(function () {
  'use strict';
  var App = window.App;
  var h = App.dom.h;

  var FUENTE = 'chunks';                         // id de la actividad de la que se toman las expresiones
  var ARCHIVO_FUENTE = 'contenido/chunks.js';
  var ARCHIVO = 'js/actividades/repaso.js';

  /* ---------- captura de los lotes de Chunks (ver nota 1) ---------- */

  var lotes = [];
  var yo = document.currentScript;
  var contenidoPrevio = !!yo && Array.prototype.some.call(document.getElementsByTagName('script'), function (s) {
    return /(^|\/)contenido\//.test(s.getAttribute('src') || '') &&
      !!(yo.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_PRECEDING);
  });
  if (contenidoPrevio) {
    App.aviso(ARCHIVO, 'Esta línea está en index.html después de algún archivo de contenido. Repaso necesita ir en el bloque «3 · Actividades», antes del bloque de contenido; si no, no ve las expresiones de Chunks que se cargaron antes.');
  }
  var contenidoOriginal = App.contenido;
  App.contenido = function (idActividad, entradas) {
    if (idActividad === FUENTE && Array.isArray(entradas)) lotes.push(entradas);
    return contenidoOriginal.apply(this, arguments);
  };

  // Entradas de Chunks que Repaso puede mostrar: { id, texto, significado }, sin repetir id.
  function expresiones() {
    var base = App.ui.ficha.esquema;
    var vistos = {};
    var lista = [];
    lotes.forEach(function (lote) {
      lote.forEach(function (e) {
        if (!e || typeof e !== 'object' || typeof e.id !== 'string' || vistos[e.id]) return;
        var soloBase = {};
        Object.keys(base.campos).forEach(function (k) { if (k in e) soloBase[k] = e[k]; });
        if (App.validar(soloBase, base).length) return;
        vistos[e.id] = true;
        lista.push({ id: e.id, texto: e.texto, significado: e.significado });
      });
    });
    return lista;
  }

  function normalizar(s) {
    return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  App.registrarActividad({
    id: 'repaso',
    idioma: 'en',
    titulo: 'Repaso',
    descripcion: 'Las expresiones de Chunks que marcaste como difíciles, una por una, hasta que ya te las sepas.',
    orden: 40,
    // Repaso no tiene contenido propio: toma sus expresiones de Chunks. Este
    // esquema rechaza, con un aviso que lo explica, cualquier entrada que
    // alguien le registre con App.contenido('repaso', [...]).
    esquema: {
      tipo: 'objeto',
      campos: {},
      comprobar: function () {
        return 'Repaso no tiene contenido propio: toma sus expresiones de Chunks (' + ARCHIVO_FUENTE + '). Quita esta entrada.';
      }
    },

    montar: function (raiz, ctx) {
      var fuente = expresiones();
      var porId = {};
      fuente.forEach(function (e) { porId[e.id] = e; });

      var cola = ctx.leer('cola', []);
      if (!Array.isArray(cola)) cola = [];
      cola = cola.filter(function (id, i) { return typeof id === 'string' && cola.indexOf(id) === i; });
      var vista = ctx.leer('vista', 'repasar') === 'marcar' ? 'marcar' : 'repasar';
      var terminoAqui = false;     // vació la cola en esta visita (cambia el texto del estado vacío)
      var filtro = '';

      // Ids marcados que siguen existiendo en Chunks, en orden de cola.
      function vigentes() { return cola.filter(function (id) { return porId[id]; }); }
      function huerfanas() { return cola.length - vigentes().length; }
      function guardarCola() { ctx.guardar('cola', cola); }

      function marcar(id) { if (cola.indexOf(id) === -1) { cola.push(id); guardarCola(); } }
      function desmarcar(id) {
        var i = cola.indexOf(id);
        if (i !== -1) { cola.splice(i, 1); guardarCola(); }
      }
      function alFinal(id) {
        var i = cola.indexOf(id);
        if (i !== -1) { cola.splice(i, 1); cola.push(id); guardarCola(); }
      }

      /* ----- armazón: cabecera, conmutador de vista, región de estado, cuerpo ----- */

      var cabeza = null;
      function pintarCabeza() {
        var n = vigentes().length;
        var nueva = App.ui.encabezado(ctx, n + ' en cola');
        if (cabeza) raiz.replaceChild(nueva, cabeza); else raiz.appendChild(nueva);
        cabeza = nueva;
      }
      pintarCabeza();

      var botonRepasar = h('button', { type: 'button', class: 'boton', onclick: function () { cambiarVista('repasar'); } });
      var botonMarcar = h('button', { type: 'button', class: 'boton', onclick: function () { cambiarVista('marcar'); } });
      raiz.appendChild(h('div', { class: 'barra', role: 'group', 'aria-label': 'Vista de Repaso' }, botonRepasar, botonMarcar));

      var estado = h('p', { class: 'fuera-de-vista', role: 'status', 'aria-live': 'polite' });
      raiz.appendChild(estado);
      function anunciar(texto) {
        estado.textContent = '';
        setTimeout(function () { estado.textContent = texto; }, 30);
      }

      var cuerpo = h('div', { class: 'repaso-cuerpo' });
      raiz.appendChild(cuerpo);

      function pintarConmutador() {
        var n = vigentes().length;
        App.dom.vaciar(botonRepasar);
        App.dom.vaciar(botonMarcar);
        botonRepasar.appendChild(document.createTextNode('Repasar (' + n + ')'));
        botonMarcar.appendChild(document.createTextNode('Marcar difíciles'));
        botonRepasar.setAttribute('aria-pressed', String(vista === 'repasar'));
        botonMarcar.setAttribute('aria-pressed', String(vista === 'marcar'));
      }

      function refrescarCuentas() { pintarCabeza(); pintarConmutador(); }

      function cambiarVista(v) {
        if (v === vista) return;
        vista = v;
        ctx.guardar('vista', v);
        pintarConmutador();
        pintarCuerpo(null);
      }

      /* ----- estados vacíos ----- */

      function vacioSinFuente() {
        return h('div', { class: 'vacio' },
          h('p', { class: 'vacio-titulo' }, 'No hay expresiones de Chunks para repasar.'),
          h('p', null, 'Repaso toma sus expresiones de Chunks, que lee ' + ARCHIVO_FUENTE + ', y ahora no hay ninguna cargada. Cuando ese archivo tenga entradas válidas, aparecerán en «Marcar difíciles».'));
      }

      function vacioCola() {
        var irAMarcar = h('button', { type: 'button', class: 'boton', onclick: function () { cambiarVista('marcar'); botonMarcar.focus(); } }, 'Ir a «Marcar difíciles»');
        return h('div', { class: 'vacio' },
          h('p', { class: 'vacio-titulo', tabindex: '-1', 'data-foco': 'vacio' },
            terminoAqui ? 'Terminaste: la cola está vacía.' : 'No hay nada en la cola.'),
          h('p', null, 'La cola se llena con las expresiones de Chunks que marques como difíciles. La ficha de Chunks todavía no tiene ese botón, así que se marcan aquí, en «Marcar difíciles». Cada expresión que marques entra al final de la cola.'),
          huerfanas()
            ? h('p', null, nota(huerfanas()))
            : null,
          h('div', { class: 'barra' }, irAMarcar));
      }

      function nota(n) {
        return (n === 1 ? '1 expresión marcada ya no existe' : n + ' expresiones marcadas ya no existen') +
          ' en ' + ARCHIVO_FUENTE + ' y no se muestra' + (n === 1 ? '' : 'n') + '. Si vuelve' + (n === 1 ? '' : 'n') + ' con el mismo id, regresa' + (n === 1 ? '' : 'n') + ' a la cola.';
      }

      /* ----- vista «Repasar»: una tarjeta ----- */

      function vistaRepasar() {
        if (!fuente.length) return vacioSinFuente();
        var ids = vigentes();
        if (!ids.length) return vacioCola();
        var e = porId[ids[0]];
        return h('article', { class: 'tarea', 'aria-labelledby': 'repaso-expresion' },
          h('p', { class: 'mono tarea-meta' }, ids.length === 1 ? 'Queda 1 en la cola' : 'Quedan ' + ids.length + ' en la cola'),
          h('h2', { id: 'repaso-expresion', class: 'tarea-consigna', lang: 'en', tabindex: '-1', 'data-foco': 'tarjeta' }, e.texto),
          h('p', { class: 'tarea-situacion' }, e.significado),
          h('div', { class: 'barra' },
            h('button', { type: 'button', class: 'boton', 'data-foco': 'otra-vez', onclick: function () { otraVez(e.id); } }, 'Otra vez'),
            h('button', { type: 'button', class: 'boton', 'data-foco': 'ya-lo-se', onclick: function () { yaLoSe(e.id); } }, 'Ya lo sé')),
          h('p', { class: 'mono tarea-meta' }, '«Otra vez» la manda al final de la cola. «Ya lo sé» la saca de la cola y le quita la marca de difícil.'),
          huerfanas() ? h('p', { class: 'tarea-meta' }, nota(huerfanas())) : null);
      }

      function siguienteTexto() {
        var ids = vigentes();
        return ids.length ? ' Ahora: ' + porId[ids[0]].texto + '.' : ' La cola está vacía.';
      }

      function otraVez(id) {
        alFinal(id);
        refrescarCuentas();
        pintarCuerpo('otra-vez');
        anunciar('Va al final de la cola.' + siguienteTexto());
      }

      function yaLoSe(id) {
        desmarcar(id);
        if (!vigentes().length) terminoAqui = true;
        refrescarCuentas();
        pintarCuerpo(vigentes().length ? 'ya-lo-se' : 'vacio');
        anunciar('Salió de la cola.' + siguienteTexto());
      }

      /* ----- vista «Marcar difíciles»: lista de expresiones de Chunks ----- */

      function vistaMarcar() {
        if (!fuente.length) return vacioSinFuente();
        var cuenta = h('p', { class: 'mono tarea-meta' });
        var grupo = h('div', { class: 'barra', role: 'group', 'aria-label': 'Expresiones de Chunks' });
        var sinResultados = h('p', { class: 'tarea-meta', hidden: true }, 'Ninguna expresión coincide con la búsqueda.');

        function pintarCuenta() {
          var n = vigentes().length;
          cuenta.textContent = n + ' de ' + fuente.length + ' marcadas como difíciles. Pulsa una expresión para marcarla o quitarle la marca.';
        }

        function boton(e) {
          var b = h('button', { type: 'button', class: 'boton chip', lang: 'en' });
          function pintar() {
            var activa = cola.indexOf(e.id) !== -1;
            b.setAttribute('aria-pressed', String(activa));
            App.dom.vaciar(b);
            b.appendChild(h('span', null, e.texto));
            b.appendChild(h('span', { lang: 'es-MX', class: 'tarea-meta' }, ' — ' + e.significado));
            if (activa) b.appendChild(h('span', { lang: 'es-MX', class: 'mono' }, ' · difícil'));
          }
          b.addEventListener('click', function () {
            var activa = cola.indexOf(e.id) !== -1;
            if (activa) desmarcar(e.id); else { marcar(e.id); terminoAqui = false; }
            pintar();
            pintarCuenta();
            refrescarCuentas();
            anunciar(activa ? 'Quitaste la marca a ' + e.texto + '.' : e.texto + ' entró al final de la cola.');
          });
          pintar();
          return b;
        }

        var botones = fuente.map(function (e) {
          var b = boton(e);
          grupo.appendChild(b);
          return { b: b, clave: normalizar(e.texto + ' ' + e.significado) };
        });

        function aplicarFiltro() {
          var q = normalizar(filtro.trim());
          var visibles = 0;
          botones.forEach(function (x) {
            var ver = !q || x.clave.indexOf(q) !== -1;
            x.b.hidden = !ver;
            if (ver) visibles++;
          });
          sinResultados.hidden = visibles > 0;
        }

        var buscar = h('input', {
          id: 'repaso-buscar', type: 'search', class: 'selector', autocomplete: 'off', value: filtro,
          oninput: function () { filtro = buscar.value; aplicarFiltro(); }
        });

        pintarCuenta();
        aplicarFiltro();
        return h('div', null,
          h('div', { class: 'campo', style: { 'max-width': '360px', 'margin-bottom': '12px' } },
            h('label', { for: 'repaso-buscar' }, 'Buscar en inglés o en español'),
            buscar),
          cuenta,
          grupo,
          sinResultados);
      }

      /* ----- pintar ----- */

      function pintarCuerpo(foco) {
        App.dom.vaciar(cuerpo);
        cuerpo.appendChild(vista === 'marcar' ? vistaMarcar() : vistaRepasar());
        if (foco) {
          var el = cuerpo.querySelector('[data-foco="' + foco + '"]');
          if (el) el.focus();
        }
      }

      pintarConmutador();
      pintarCuerpo(null);
      return null;   // no deja nada vivo: todos los listeners están en elementos de la vista
    }
  });
})();
