/*
 * nube3d.js — pieza compartida: lienzo de nube con profundidad real.
 *
 * Sin librerías: proyección en perspectiva hecha a mano. Los nodos son
 * <button> reales (foco, teclado, lector de pantalla); las aristas se dibujan
 * en un <canvas> detrás y se recalculan en cada cuadro con las posiciones
 * proyectadas.
 *
 * const nube = App.ui.nube3d(contenedor, {
 *   clave:     'chunks:nube',               prefijo para guardar el modo (3D/lista)
 *   idioma:    'en' | 'zh',
 *   nodos:     [{ id, etiqueta }],
 *   aristas:   [[idA, idB], ...],           relaciones extra (líneas discontinuas)
 *   alActivar: function (id, elemento) {}   clic, Enter o Espacio sobre un nodo
 * });
 * nube.agrupar({ grupos: [{ clave, etiqueta }], grupoDe: { idNodo: clave } });
 * nube.destruir();
 *
 * Criterio contra el solapamiento de etiquetas (ver ARQUITECTURA.md §6.3):
 * en cada cuadro se ordenan los nodos del más cercano al más lejano. Primero
 * se colocan las etiquetas de grupo; luego cada etiqueta de nodo se muestra
 * solo si su rectángulo no choca con uno ya colocado. Si choca, se oculta
 * su texto y queda solo el punto (siempre gana el más cercano). El nodo con
 * foco siempre muestra su etiqueta.
 */
(function () {
  'use strict';
  var App = (window.App = window.App || {});
  var h = App.dom.h;

  var DIST = 3.4;          // distancia de la cámara al centro (radio de la nube = 1)
  var ZOOM_MIN = 0.6, ZOOM_MAX = 2.8;
  var COLORES = 8;         // --g0 ... --g7 en app.css
  var VEL_GIRO = 0.12;     // radianes por segundo
  var PUNTO = 22;          // centro del punto dentro del botón, en px
  var SEPARACION = 13;     // del centro del punto al inicio de la etiqueta, en px

  function limitar(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function movimientoReducido() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function hay3D() {
    try {
      var c = document.createElement('canvas');
      return typeof window.requestAnimationFrame === 'function' && !!(c.getContext && c.getContext('2d'));
    } catch (e) { return false; }
  }

  // Punto i de n repartido uniformemente sobre la esfera unidad.
  function esfera(n, i) {
    if (n <= 1) return [0, 0, 0];
    var y = 1 - ((i + 0.5) * 2) / n;
    var r = Math.sqrt(Math.max(0, 1 - y * y));
    var t = i * 2.399963229728653;
    return [Math.cos(t) * r, y, Math.sin(t) * r];
  }

  function choca(r, ocupados) {
    for (var i = 0; i < ocupados.length; i++) {
      var o = ocupados[i];
      if (r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1]) return true;
    }
    return false;
  }

  App.ui.nube3d = function (contenedor, op) {
    var puede = hay3D();
    var claveModo = op.clave + ':modo';
    var modo = puede ? App.almacen.leer(claveModo, '3d') : 'lista';
    if (modo !== '3d' && modo !== 'lista') modo = '3d';
    var reducido = movimientoReducido();
    var giro = !reducido;
    var cam = { yaw: 0.55, pitch: -0.25, zoom: 1 };
    var w = 0, alto = 0, dpr = 1, raf = 0, ultimo = 0;
    var sucio = true, vivo = true, animando = false;
    var hover = false, foco = false, movido = false, inicio = null, pinza = null;
    var punteros = {};
    var nPunteros = 0;
    var grupos = [];
    var colores = [];
    var lang = (App.IDIOMAS[op.idioma] || App.IDIOMAS.en).lang;

    /* ---------- estructura ---------- */

    var lienzo = h('canvas', { class: 'nube-lienzo', 'aria-hidden': 'true' });
    var g2d = puede ? lienzo.getContext('2d') : null;
    var capa = h('div', { class: 'nube-capa' });
    var escenario = h('div', {
      class: 'nube-escenario', tabindex: '0', role: 'group',
      'aria-label': 'Nube en 3D. Arrastra para girar; rueda o pellizco para acercar. Con el teclado: flechas para girar, más y menos para acercar.'
    }, lienzo, capa);
    var lista = h('div', { class: 'nube-lista' });

    var btnMenos = h('button', { type: 'button', class: 'boton', 'aria-label': 'Alejar' }, '−');
    var btnMas = h('button', { type: 'button', class: 'boton', 'aria-label': 'Acercar' }, '+');
    var btnGiro = h('button', { type: 'button', class: 'boton' });
    var btnModo = h('button', { type: 'button', class: 'boton' });
    var nota = h('p', { class: 'nube-nota' });
    var raiz = h('div', { class: 'nube' },
      h('div', { class: 'barra nube-controles', role: 'group', 'aria-label': 'Controles de la nube' }, btnMenos, btnMas, btnGiro, btnModo),
      nota, escenario, lista);
    contenedor.appendChild(raiz);

    var estilos = getComputedStyle(raiz);
    for (var c = 0; c < COLORES; c++) colores.push(estilos.getPropertyValue('--g' + c).trim() || '#9aa4b2');
    var colorTexto = estilos.getPropertyValue('--texto').trim() || '#ebe7de';

    var porId = {};
    var nodos = op.nodos.map(function (n) {
      var lab = h('span', { class: 'nodo-etiqueta' + (op.idioma === 'zh' ? ' han' : ''), lang: lang }, n.etiqueta);
      var el = h('button', { type: 'button', class: 'nodo' }, h('span', { class: 'nodo-punto', 'aria-hidden': 'true' }), lab);
      var nodo = { id: n.id, etiqueta: n.etiqueta, el: el, lab: lab, pos: null, dest: [0, 0, 0], g: null, ancho: 0, alto: 0, oculta: false, enfocado: false, p: {} };
      el.addEventListener('click', function () { op.alActivar(n.id, el); });
      el.addEventListener('focus', function () { nodo.enfocado = true; sucio = true; });
      el.addEventListener('blur', function () { nodo.enfocado = false; sucio = true; });
      capa.appendChild(el);
      porId[n.id] = nodo;
      return nodo;
    });
    var aristas = (op.aristas || []).map(function (a) { return [porId[a[0]], porId[a[1]]]; })
      .filter(function (a) { return a[0] && a[1]; });

    /* ---------- agrupación y disposición ---------- */

    function agrupar(cfg) {
      grupos.forEach(function (g) { if (g.el.parentNode) g.el.parentNode.removeChild(g.el); });
      var indice = {};
      grupos = cfg.grupos.map(function (g, i) {
        var grupo = { clave: g.clave, etiqueta: g.etiqueta, color: i % COLORES, miembros: [], centro: [0, 0, 0], ancla: [0, 0, 0], p: {}, pc: {}, ancho: 0, alto: 0, oculta: false };
        indice[g.clave] = grupo;
        return grupo;
      });
      nodos.forEach(function (n) {
        var g = indice[cfg.grupoDe[n.id]] || grupos[0];
        n.g = g;
        g.miembros.push(n);
        n.el.style.setProperty('--c', 'var(--g' + g.color + ')');
      });
      grupos = grupos.filter(function (g) { return g.miembros.length; });
      grupos.forEach(function (g) {
        g.el = h('div', { class: 'grupo-etiqueta', 'aria-hidden': 'true', style: { '--c': 'var(--g' + g.color + ')' } },
          g.etiqueta, h('span', { class: 'mono grupo-cuenta' }, ' ' + g.miembros.length));
        capa.appendChild(g.el);
      });

      var G = grupos.length;
      var maximo = 0.0001;
      grupos.forEach(function (g, gi) {
        var c = G === 1 ? [0, 0, 0] : esfera(G, gi);
        var r = G === 1 ? 1 : 0.22 + 0.05 * Math.sqrt(g.miembros.length);
        g.centro = c;
        g.ancla = [c[0], c[1] + r + 0.1, c[2]];
        g.miembros.forEach(function (n, k) {
          var p = esfera(g.miembros.length, k);
          n.dest = [c[0] + p[0] * r, c[1] + p[1] * r, c[2] + p[2] * r];
          maximo = Math.max(maximo, Math.sqrt(n.dest[0] * n.dest[0] + n.dest[1] * n.dest[1] + n.dest[2] * n.dest[2]));
        });
        maximo = Math.max(maximo, Math.sqrt(g.ancla[0] * g.ancla[0] + g.ancla[1] * g.ancla[1] + g.ancla[2] * g.ancla[2]));
      });
      var esc = 1 / maximo;
      grupos.forEach(function (g) {
        g.centro = g.centro.map(function (v) { return v * esc; });
        g.ancla = g.ancla.map(function (v) { return v * esc; });
      });
      nodos.forEach(function (n) {
        n.dest = n.dest.map(function (v) { return v * esc; });
        if (!n.pos || reducido) n.pos = n.dest.slice();
      });
      animando = !reducido;
      sucio = true;
      pintarLista();
    }

    function pintarLista() {
      App.dom.vaciar(lista);
      grupos.forEach(function (g) {
        lista.appendChild(h('section', { class: 'nube-lista-grupo', style: { '--c': 'var(--g' + g.color + ')' } },
          h('h3', { class: 'nube-lista-titulo' }, g.etiqueta, h('span', { class: 'mono grupo-cuenta' }, ' ' + g.miembros.length)),
          h('ul', { class: 'nube-lista-items' }, g.miembros.map(function (n) {
            var b = h('button', { type: 'button', class: 'chip' + (op.idioma === 'zh' ? ' han' : ''), lang: lang }, n.etiqueta);
            b.addEventListener('click', function () { op.alActivar(n.id, b); });
            return h('li', null, b);
          }))));
      });
    }

    /* ---------- proyección y pintado ---------- */

    function proyectar(p, out, t) {
      var x = p[0] * t.cy + p[2] * t.sy;
      var z = -p[0] * t.sy + p[2] * t.cy;
      var y = p[1] * t.cp - z * t.sp;
      var z2 = p[1] * t.sp + z * t.cp;
      var f = t.focal / (z2 + DIST);
      out.x = w / 2 + x * f;
      out.y = alto / 2 - y * f;
      out.z = z2;
      out.cerca = limitar((1 - z2) / 2, 0, 1);  // 1 = lo más cercano, 0 = lo más lejano
      return out;
    }

    function pintar() {
      if (!w || !alto) return;
      var t = {
        cy: Math.cos(cam.yaw), sy: Math.sin(cam.yaw), cp: Math.cos(cam.pitch), sp: Math.sin(cam.pitch),
        focal: Math.min(w, alto) * 0.4 * DIST * cam.zoom
      };
      nodos.forEach(function (n) { proyectar(n.pos, n.p, t); });
      grupos.forEach(function (g) { proyectar(g.ancla, g.p, t); proyectar(g.centro, g.pc, t); });

      // Aristas: nodo -> centro de su grupo, y relaciones entre entradas.
      g2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      g2d.clearRect(0, 0, w, alto);
      g2d.lineWidth = 1;
      g2d.setLineDash([]);
      nodos.forEach(function (n) {
        g2d.strokeStyle = colores[n.g.color];
        g2d.globalAlpha = 0.08 + 0.32 * n.p.cerca;
        g2d.beginPath();
        g2d.moveTo(n.p.x, n.p.y);
        g2d.lineTo(n.g.pc.x, n.g.pc.y);
        g2d.stroke();
      });
      g2d.setLineDash([4, 4]);
      g2d.strokeStyle = colorTexto;
      aristas.forEach(function (a) {
        g2d.globalAlpha = 0.15 + 0.4 * (a[0].p.cerca + a[1].p.cerca) / 2;
        g2d.beginPath();
        g2d.moveTo(a[0].p.x, a[0].p.y);
        g2d.lineTo(a[1].p.x, a[1].p.y);
        g2d.stroke();
      });
      g2d.globalAlpha = 1;

      var ocupados = [];
      grupos.forEach(function (g) {
        if (!g.ancho) { g.ancho = g.el.offsetWidth; g.alto = g.el.offsetHeight; }
        var r = [g.p.x - g.ancho / 2, g.p.y - g.alto / 2, g.p.x + g.ancho / 2, g.p.y + g.alto / 2];
        var ocultar = choca(r, ocupados);
        if (!ocultar) ocupados.push(r);
        if (ocultar !== g.oculta) { g.oculta = ocultar; g.el.classList.toggle('oculta', ocultar); }
        g.el.style.transform = 'translate3d(' + (g.p.x - g.ancho / 2).toFixed(1) + 'px,' + (g.p.y - g.alto / 2).toFixed(1) + 'px,0)';
        g.el.style.zIndex = String(2000 + Math.round(g.p.cerca * 100));
      });

      var orden = nodos.slice().sort(function (a, b) {
        return (Number(b.enfocado) - Number(a.enfocado)) || (a.p.z - b.p.z);
      });
      orden.forEach(function (n, k) {
        var s = 0.8 + 0.35 * n.p.cerca;
        if (!n.ancho) { n.ancho = n.lab.offsetWidth; n.alto = n.lab.offsetHeight; }
        var x0 = n.p.x + SEPARACION * s;
        var r = [x0 - 2, n.p.y - (n.alto * s) / 2, x0 + n.ancho * s + 2, n.p.y + (n.alto * s) / 2];
        var dentro = r[0] >= 0 && r[2] <= w && r[1] >= 0 && r[3] <= alto;
        var ocultar = !n.enfocado && (!dentro || choca(r, ocupados));
        if (!ocultar) ocupados.push(r);
        if (ocultar !== n.oculta) { n.oculta = ocultar; n.el.classList.toggle('oculta', ocultar); }
        n.el.style.transform = 'translate3d(' + (n.p.x - PUNTO).toFixed(1) + 'px,' + (n.p.y - PUNTO).toFixed(1) + 'px,0) scale(' + s.toFixed(3) + ')';
        n.el.style.setProperty('--o', (0.35 + 0.65 * n.p.cerca).toFixed(3));
        n.el.style.setProperty('--ol', (0.8 + 0.2 * n.p.cerca).toFixed(3));
        n.el.style.zIndex = String(1000 - k);
      });
    }

    function cuadro(t) {
      if (!vivo) return;
      raf = requestAnimationFrame(cuadro);
      if (modo !== '3d') { ultimo = 0; return; }
      var dt = ultimo ? Math.min(0.05, (t - ultimo) / 1000) : 0;
      ultimo = t;
      if (giro && !hover && !foco && !nPunteros) { cam.yaw += dt * VEL_GIRO; sucio = true; }
      if (animando) {
        var k = Math.min(1, dt * 5), resto = 0;
        nodos.forEach(function (n) {
          for (var d = 0; d < 3; d++) { n.pos[d] += (n.dest[d] - n.pos[d]) * k; resto += Math.abs(n.dest[d] - n.pos[d]); }
        });
        if (resto < 0.002) { nodos.forEach(function (n) { n.pos = n.dest.slice(); }); animando = false; }
        sucio = true;
      }
      if (sucio) { sucio = false; pintar(); }
    }

    function medir() {
      var r = escenario.getBoundingClientRect();
      w = r.width; alto = r.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      if (puede) { lienzo.width = Math.max(1, Math.round(w * dpr)); lienzo.height = Math.max(1, Math.round(alto * dpr)); }
      sucio = true;
    }

    /* ---------- controles ---------- */

    function zoom(f) { cam.zoom = limitar(cam.zoom * f, ZOOM_MIN, ZOOM_MAX); sucio = true; }

    function pintarControles() {
      var es3d = modo === '3d';
      btnModo.textContent = es3d ? 'Ver como lista' : 'Ver en 3D';
      btnModo.disabled = !puede;
      btnMas.hidden = btnMenos.hidden = !es3d;
      btnGiro.hidden = !es3d || reducido;
      btnGiro.textContent = giro ? 'Pausar giro' : 'Girar';
      btnGiro.setAttribute('aria-pressed', String(giro));
      escenario.hidden = !es3d;
      lista.hidden = es3d;
      if (!puede) nota.textContent = 'El 3D no está disponible en este navegador; se muestra la nube como lista.';
      else if (reducido && es3d) nota.textContent = 'Movimiento reducido activo: la nube no gira sola. Arrástrala o usa las flechas para girarla.';
      else nota.textContent = '';
      nota.hidden = !nota.textContent;
    }

    function ponerModo(m) {
      modo = m;
      App.almacen.guardar(claveModo, m);
      pintarControles();
      if (m === '3d') { medir(); nodos.forEach(function (n) { n.ancho = 0; }); grupos.forEach(function (g) { g.ancho = 0; }); }
    }

    btnMas.addEventListener('click', function () { zoom(1.2); });
    btnMenos.addEventListener('click', function () { zoom(1 / 1.2); });
    btnGiro.addEventListener('click', function () { giro = !giro; pintarControles(); });
    btnModo.addEventListener('click', function () { ponerModo(modo === '3d' ? 'lista' : '3d'); });

    escenario.addEventListener('keydown', function (ev) {
      var paso = 0.12;
      switch (ev.key) {
        case 'ArrowLeft': cam.yaw -= paso; break;
        case 'ArrowRight': cam.yaw += paso; break;
        case 'ArrowUp': cam.pitch = limitar(cam.pitch - paso, -1.3, 1.3); break;
        case 'ArrowDown': cam.pitch = limitar(cam.pitch + paso, -1.3, 1.3); break;
        case '+': case '=': zoom(1.15); break;
        case '-': case '_': zoom(1 / 1.15); break;
        default: return;
      }
      ev.preventDefault();
      sucio = true;
    });

    escenario.addEventListener('pointerenter', function (ev) { if (ev.pointerType === 'mouse') hover = true; });
    escenario.addEventListener('pointerleave', function (ev) { if (ev.pointerType === 'mouse') hover = false; });
    escenario.addEventListener('focusin', function () { foco = true; });
    escenario.addEventListener('focusout', function (ev) { foco = !!(ev.relatedTarget && escenario.contains(ev.relatedTarget)); });

    function distancia() {
      var ids = Object.keys(punteros);
      var a = punteros[ids[0]], b = punteros[ids[1]];
      return Math.hypot(a.x - b.x, a.y - b.y) || 1;
    }

    escenario.addEventListener('pointerdown', function (ev) {
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      punteros[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      nPunteros = Object.keys(punteros).length;
      movido = false;
      inicio = { x: ev.clientX, y: ev.clientY, yaw: cam.yaw, pitch: cam.pitch };
      if (nPunteros === 2) { pinza = { d: distancia(), zoom: cam.zoom }; movido = true; }
    });
    escenario.addEventListener('pointermove', function (ev) {
      if (!punteros[ev.pointerId]) return;
      punteros[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      if (nPunteros >= 2 && pinza) {
        cam.zoom = limitar(pinza.zoom * distancia() / pinza.d, ZOOM_MIN, ZOOM_MAX);
        sucio = true;
        return;
      }
      var dx = ev.clientX - inicio.x, dy = ev.clientY - inicio.y;
      if (!movido && Math.hypot(dx, dy) > 6) {
        movido = true;
        try { escenario.setPointerCapture(ev.pointerId); } catch (e) { /* el puntero ya se soltó */ }
      }
      if (movido) {
        cam.yaw = inicio.yaw + dx * 0.008;
        cam.pitch = limitar(inicio.pitch + dy * 0.006, -1.3, 1.3);
        sucio = true;
      }
    });
    function soltar(ev) {
      delete punteros[ev.pointerId];
      nPunteros = Object.keys(punteros).length;
      if (nPunteros < 2) pinza = null;
      // El clic de un arrastre llega justo después de pointerup; luego se olvida.
      if (!nPunteros) setTimeout(function () { movido = false; }, 0);
      if (nPunteros === 1) {
        var id = Object.keys(punteros)[0];
        inicio = { x: punteros[id].x, y: punteros[id].y, yaw: cam.yaw, pitch: cam.pitch };
      }
    }
    escenario.addEventListener('pointerup', soltar);
    escenario.addEventListener('pointercancel', soltar);
    // Un arrastre no debe abrir la ficha del nodo donde empezó.
    capa.addEventListener('click', function (ev) {
      if (movido && ev.detail !== 0) { ev.stopPropagation(); ev.preventDefault(); movido = false; }
    }, true);
    function rueda(ev) { ev.preventDefault(); zoom(Math.exp(-ev.deltaY * 0.0015)); }
    escenario.addEventListener('wheel', rueda, { passive: false });

    var observador = null;
    if (typeof ResizeObserver === 'function') {
      observador = new ResizeObserver(function () { if (modo === '3d') medir(); });
      observador.observe(escenario);
    }
    function alRedimensionar() { if (modo === '3d') medir(); }
    window.addEventListener('resize', alRedimensionar);

    var consulta = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    function alCambiarMovimiento() {
      reducido = movimientoReducido();
      if (reducido) giro = false;
      pintarControles();
    }
    if (consulta) {
      if (consulta.addEventListener) consulta.addEventListener('change', alCambiarMovimiento);
      else if (consulta.addListener) consulta.addListener(alCambiarMovimiento);
    }

    pintarControles();
    if (puede) { medir(); raf = requestAnimationFrame(cuadro); }

    return {
      agrupar: agrupar,
      destruir: function () {
        vivo = false;
        if (raf) cancelAnimationFrame(raf);
        if (observador) observador.disconnect();
        window.removeEventListener('resize', alRedimensionar);
        if (consulta) {
          if (consulta.removeEventListener) consulta.removeEventListener('change', alCambiarMovimiento);
          else if (consulta.removeListener) consulta.removeListener(alCambiarMovimiento);
        }
        if (raiz.parentNode) raiz.parentNode.removeChild(raiz);
      }
    };
  };
})();
