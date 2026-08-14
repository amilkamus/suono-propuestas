/* ============================================================
   SUONO MASTER 2.0 — Comportamiento compartido
   Cotización persistente (localStorage), panel deslizable,
   cascarón de navegación y renderizado de tarjetas.
   No se maneja ningún importe: la tienda cotiza por WhatsApp.
   ============================================================ */
(function (root) {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA = 'https://wa.me/51936765053?text=';
  var KEY = 'suono.cotizacion.v1';

  var CAT = (root.SUONO && root.SUONO.PRODUCTOS) || [];
  var byId = {};
  CAT.forEach(function (p) { byId[p.id] = p; });

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* ---------------- Iconos ---------------- */
  var IC = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cart:  '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16l-1.4 11.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8L4 7Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.6 7V5.6a3.4 3.4 0 0 1 6.8 0V7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    plus:  '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M9.5 7V5.2A1.2 1.2 0 0 1 10.7 4h2.6a1.2 1.2 0 0 1 1.2 1.2V7M6.5 7l.9 12.1A1.9 1.9 0 0 0 9.3 21h5.4a1.9 1.9 0 0 0 1.9-1.9L17.5 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    quote: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3h8.5L19 7.5V21H6z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 3v5h5M9 12.5h6M9 16.5h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    wa:    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22.2l5.56-1.46a9.8 9.8 0 0 0 4.48 1.1h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2Zm5.76 13.9c-.24.68-1.42 1.32-1.96 1.36-.5.05-.97.23-3.28-.68-2.77-1.09-4.53-3.92-4.67-4.1-.13-.18-1.11-1.48-1.11-2.83s.71-2 .96-2.28c.25-.27.55-.34.73-.34s.36 0 .52.01c.17 0 .39-.06.61.47.23.55.77 1.9.84 2.04.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.28.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.28.14.44.12.6-.07.16-.18.7-.81.88-1.09.18-.27.37-.23.61-.14.25.09 1.58.75 1.85.88.27.14.45.2.52.32.07.11.07.66-.17 1.34Z"/></svg>',
    info:  '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.7"/><path d="M12 11v5.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="7.8" r="1.1" fill="currentColor"/></svg>'
  };

  /* ---------------- Cotización ---------------- */
  var Quote = {
    items: [],
    load: function () {
      try { this.items = JSON.parse(localStorage.getItem(KEY)) || []; }
      catch (e) { this.items = []; }
      this.items = this.items.filter(function (i) { return byId[i.id]; });
      return this.items;
    },
    save: function () {
      try { localStorage.setItem(KEY, JSON.stringify(this.items)); } catch (e) {}
      this.render();
      root.dispatchEvent(new CustomEvent('suono:quote'));
    },
    count: function () {
      return this.items.reduce(function (a, i) { return a + i.q; }, 0);
    },
    add: function (id, q) {
      q = q || 1;
      var f = this.items.filter(function (i) { return i.id === id; })[0];
      if (f) { f.q = Math.min(99, f.q + q); } else { this.items.push({ id: id, q: q }); }
      this.save();
    },
    set: function (id, q) {
      var f = this.items.filter(function (i) { return i.id === id; })[0];
      if (!f) return;
      f.q = Math.max(1, Math.min(99, q || 1));
      this.save();
    },
    remove: function (id) {
      this.items = this.items.filter(function (i) { return i.id !== id; });
      this.save();
    },
    clear: function () { this.items = []; this.save(); },

    /* Resumen: subtotal de lo que tiene precio + cuántos van a cotización */
    resumen: function () {
      var conPrecio = 0, sinPrecio = 0, subtotal = 0;
      this.items.forEach(function (i) {
        var p = byId[i.id];
        if (typeof p.p === 'number') { conPrecio += i.q; subtotal += p.p * i.q; }
        else sinPrecio += i.q;
      });
      return { conPrecio: conPrecio, sinPrecio: sinPrecio, subtotal: subtotal };
    },


    render: function () {
      var n = this.count();
      $$('[data-quote-count]').forEach(function (el) {
        el.textContent = n;
        el.hidden = n === 0;
        el.classList.add('bump');
        setTimeout(function () { el.classList.remove('bump'); }, 260);
      });

      var body = $('#qBody'), foot = $('#qFoot');
      if (!body) return;

      if (!this.items.length) {
        body.innerHTML =
          '<div class="q-empty">' + IC.quote +
          '<p style="margin:0 0 6px;font-weight:600;color:var(--paper)">Tu cotización está vacía</p>' +
          '<p style="margin:0;font-size:13.5px">Agrega los equipos que te interesan y te enviamos una cotización con precios y disponibilidad.</p>' +
          '</div>';
        if (foot) foot.style.display = 'none';
        var c = $('#qResumen'); if (c) c.hidden = true;
        return;
      }
      if (foot) foot.style.display = 'grid';

      /* Resumen económico: lo que ya tiene precio y lo que falta cotizar */
      var res = this.resumen(), cab = $('#qResumen');
      if (cab) {
        cab.hidden = false;
        cab.innerHTML =
          (res.conPrecio ? '<div class="q-sum"><span>Subtotal (' + res.conPrecio + ' con precio)</span><b>' + sol(res.subtotal) + '</b></div>' : '') +
          (res.sinPrecio ? '<div class="q-sum q-sum--pend"><span>' + res.sinPrecio + ' por cotizar</span><b>a confirmar</b></div>' : '');
      }

      body.innerHTML = this.items.map(function (i) {
        var p = byId[i.id];
        return '<div class="qrow" data-id="' + p.id + '">' +
          '<span class="im"><img src="' + p.img + '" alt="" loading="lazy"></span>' +
          '<div class="info">' +
            '<span class="b">' + esc(p.m) + '</span>' +
            '<div class="n">' + esc(p.n) + '</div>' +
            '<div class="foot">' +
              '<span class="qty">' +
                '<button type="button" data-act="dec" aria-label="Quitar uno">' + IC.minus + '</button>' +
                '<input type="number" value="' + i.q + '" min="1" max="99" aria-label="Cantidad de ' + esc(p.n) + '">' +
                '<button type="button" data-act="inc" aria-label="Agregar uno">' + IC.plus + '</button>' +
              '</span>' +
              '<button class="del" type="button" data-act="del" aria-label="Quitar ' + esc(p.n) + '">' + IC.trash + '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    },

    /* Texto de WhatsApp con el detalle completo */
    waLink: function () {
      var t = 'Hola, quiero cotizar estos equipos:\n\n' +
        this.items.map(function (i, k) {
          return (k + 1) + '. ' + byId[i.id].n + ' — cantidad: ' + i.q;
        }).join('\n');
      return WA + encodeURIComponent(t);
    }
  };

  /* ---------------- Aviso flotante ---------------- */
  var toastEl, toastT;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.innerHTML = IC.check + '<span>' + esc(msg) + '</span>';
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }


  /* ---------------- Precio y disponibilidad ---------------- */
  function sol(v) {
    return 'S/ ' + v.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  /* Promesa de respuesta honesta: la tienda atiende lunes a sábado
     de 11:00 a 18:00, así que no se promete "el mismo día" fuera de eso. */
  function cuandoRespondemos() {
    var d = new Date(), dia = d.getDay(), h = d.getHours() + d.getMinutes() / 60;
    if (dia === 0) return 'Respondemos el lunes desde las 11:00 a.m.';
    if (h < 11)    return 'Respondemos hoy desde las 11:00 a.m.';
    if (h < 18)    return 'Respondemos hoy, antes de las 6:00 p.m.';
    return dia === 6 ? 'Respondemos el lunes desde las 11:00 a.m.'
                     : 'Respondemos mañana desde las 11:00 a.m.';
  }

  /* ---------------- Tarjeta de producto ---------------- */
  function card(p, cls) {
    var href = 'producto.html?id=' + p.id;
    var conPrecio = typeof p.p === 'number';

    var precio = conPrecio
      ? '<div class="card-price"><span class="p-now">' + sol(p.p) + '</span>' +
        (p.pa ? '<span class="p-was">' + sol(p.pa) + '</span>' : '') + '</div>'
      : '<div class="card-price"><span class="card-ask">' + IC.quote + 'Precio a cotizar</span></div>';

    var stock = conPrecio
      ? '<span class="card-stock"><i class="dot"></i>En stock</span>'
      : '<span class="card-stock"><i class="dot low"></i>Consultar disponibilidad</span>';

    var accion = conPrecio
      ? '<button class="btn btn-volt btn-block" type="button" data-add="' + p.id + '">' +
          '' + IC.cart + '<span class="lbl">Añadir<span class="lbl-x"> al carrito</span></span>' + '' +
        '</button>'
      : '<button class="btn btn-ghost btn-block" type="button" data-add="' + p.id + '">' +
          '' + IC.plus + '<span class="lbl">Cotizar<span class="lbl-x"> este equipo</span></span>' + '' +
        '</button>';

    return '<article class="card ' + (cls || '') + '">' +
      '' +
      '<a class="card-media" href="' + href + '" aria-label="' + esc(p.n) + '">' +
        (p.off ? '<span class="tag-off">-' + p.off + '%</span>' : '') +
        '<img src="' + p.img + '" alt="' + esc(p.n) + '" loading="lazy">' +
        (p.img2 ? '<img class="alt" src="' + p.img2 + '" alt="" aria-hidden="true" loading="lazy">' : '') +
      '</a>' +
      '<div class="card-body">' +
        '<span class="card-brand">' + esc(p.m) + '</span>' +
        '<a href="' + href + '"><h3 class="card-name">' + esc(p.n) + '</h3></a>' +
        '<span class="card-cat">' + esc(p.s) + '</span>' +
        '<span class="card-spec"><i>' + esc(p.g.split(' ')[0]) + '</i><i>ref ' + p.id.toUpperCase() + '</i></span>' +
        precio + stock + accion +
      '</div>' +
    '</article>';
  }


  /* ---------------- Foco contenido en paneles ---------------- */
  var focoPrevio = null;
  var SELECTOR_FOCO = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';

  function atrapar(panel) {
    focoPrevio = document.activeElement;
    var f = Array.prototype.slice.call(panel.querySelectorAll(SELECTOR_FOCO))
              .filter(function (e) { return e.offsetParent !== null; });
    if (f.length) setTimeout(function () { f[0].focus(); }, 60);
    panel._trap = function (e) {
      if (e.key !== 'Tab') return;
      var v = Array.prototype.slice.call(panel.querySelectorAll(SELECTOR_FOCO))
                .filter(function (x) { return x.offsetParent !== null; });
      if (!v.length) return;
      var pri = v[0], ult = v[v.length - 1];
      if (e.shiftKey && document.activeElement === pri) { e.preventDefault(); ult.focus(); }
      else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); pri.focus(); }
    };
    panel.addEventListener('keydown', panel._trap);
  }

  function soltar(panel) {
    if (panel && panel._trap) { panel.removeEventListener('keydown', panel._trap); panel._trap = null; }
    if (focoPrevio && focoPrevio.focus) { focoPrevio.focus(); focoPrevio = null; }
  }

  /* ---------------- Cascarón ---------------- */
  /* ---------------- Revelado al entrar en pantalla ----------------
     Las rejillas (categorias, productos, relacionados) se pintan por JS
     despues de que arranca este archivo, asi que una lista fija de '.rv'
     tomada al inicio se dejaria fuera todo lo dinamico y esas tarjetas
     se quedarian en opacity:0 para siempre. Se observa lo que ya existe
     y se vigila el DOM para dar de alta lo que llegue despues. */
  var io = null;

  function revelar(raiz) {
    raiz = raiz || document;
    var tg = $$('.rv:not(.in)', raiz);
    if (raiz.nodeType === 1 && raiz.classList.contains('rv') && !raiz.classList.contains('in')) tg.push(raiz);
    if (!tg.length) return;
    if (!io) { tg.forEach(function (x) { x.classList.add('in'); }); return; }
    tg.forEach(function (x) { io.observe(x); });
  }

  function iniciarRevelado() {
    if ('IntersectionObserver' in root && !reduce) {
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -6% 0px', threshold: .06 });
    }
    revelar(document);
    if ('MutationObserver' in root) {
      new MutationObserver(function (ms) {
        ms.forEach(function (m) {
          Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) revelar(n); });
        });
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  function shell() {
    var hdr = $('#hdr');
    if (hdr) {
      var onScroll = function () { hdr.classList.toggle('stuck', root.scrollY > 20); };
      root.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    var dr = $('#drawer'), sc = $('#scrim'), bg = $('#openMenu'), qp = $('#quote');
    function openDrawer() { dr.classList.add('open'); sc.classList.add('open'); bg.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; atrapar(dr); }
    function closeAll() {
      var abierto = (dr && dr.classList.contains('open')) ? dr : (qp && qp.classList.contains('open')) ? qp : null;
      if (abierto) soltar(abierto);
      if (dr) dr.classList.remove('open');
      if (qp) qp.classList.remove('open');
      if (sc) sc.classList.remove('open');
      if (bg) bg.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
    if (bg) bg.addEventListener('click', openDrawer);
    if ($('#closeMenu')) $('#closeMenu').addEventListener('click', closeAll);
    if (sc) sc.addEventListener('click', closeAll);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

    $$('.acc').forEach(function (b) {
      if (b.tagName !== 'BUTTON') return;
      b.addEventListener('click', function () {
        var o = b.getAttribute('aria-expanded') === 'true';
        $$('.acc').forEach(function (x) { if (x.tagName === 'BUTTON') x.setAttribute('aria-expanded', 'false'); });
        b.setAttribute('aria-expanded', o ? 'false' : 'true');
      });
    });

    /* Panel de cotización */
    if (qp) {
      $$('[data-open-quote]').forEach(function (b) {
        b.addEventListener('click', function (e) {
          e.preventDefault();
          qp.classList.add('open'); sc.classList.add('open');
          document.body.style.overflow = 'hidden'; atrapar(qp);
        });
      });
      if ($('#qClose')) $('#qClose').addEventListener('click', closeAll);

      $('#qBody').addEventListener('click', function (e) {
        var b = e.target.closest('[data-act]');
        if (!b) return;
        var id = b.closest('.qrow').dataset.id;
        var inp = $('input', b.closest('.qrow'));
        if (b.dataset.act === 'inc') Quote.set(id, +inp.value + 1);
        if (b.dataset.act === 'dec') Quote.set(id, +inp.value - 1);
        if (b.dataset.act === 'del') Quote.remove(id);
      });
      $('#qBody').addEventListener('change', function (e) {
        if (e.target.tagName !== 'INPUT') return;
        Quote.set(e.target.closest('.qrow').dataset.id, +e.target.value);
      });
      if ($('#qWa')) {
        $('#qWa').addEventListener('click', function (e) {
          if (!Quote.items.length) { e.preventDefault(); return; }
          this.href = Quote.waLink();
        });
      }
    }

    /* Cualquier botón [data-add] agrega a la cotización */
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-add]');
      if (!b) return;
      var id = b.dataset.add;
      var qEl = b.dataset.qtyFrom ? $(b.dataset.qtyFrom) : null;
      Quote.add(id, qEl ? +qEl.value : 1);
      toast('“' + (byId[id] ? byId[id].n : 'Producto') + '” se agregó a tu cotización');
      var prev = b.innerHTML;
      b.innerHTML = IC.check + 'Agregado';
      b.disabled = true;
      setTimeout(function () { b.innerHTML = prev; b.disabled = false; }, 1500);
    });

    /* Revelado */
    iniciarRevelado();

    /* Buscador del cascarón → listado */
    $$('form[role="search"]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = $('input', f).value.trim();
        location.href = 'categoria.html' + (v ? '?q=' + encodeURIComponent(v) : '');
      });
    });
  }

  root.SuonoApp = {
    revelar: revelar,
    $: $, $$: $$, esc: esc, IC: IC, WA: WA, sol: sol, cuandoRespondemos: cuandoRespondemos,
    Quote: Quote, toast: toast, card: card, byId: byId, reduce: reduce,
    atrapar: atrapar, soltar: soltar
  };

  document.addEventListener('DOMContentLoaded', function () {
    Quote.load();
    shell();
    Quote.render();
  });
})(window);
