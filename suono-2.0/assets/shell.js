/* ============================================================
   SUONO MASTER 2.0 — Cascarón generado
   Barra de categorías, menú móvil y footer se construyen desde
   el mismo árbol de datos, para que las 4 páginas no se
   desincronicen. Se ejecuta antes que app.js.
   ============================================================ */
(function (root) {
  'use strict';

  var LOGO = 'assets/img/sm_suono2.png';
  var RQ   = 'assets/img/sm_librodereclamaciones.png';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  var CHEV = '<svg class="chev" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 4.5 6 8.5l4-4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CHEV2 = '<svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 4.5 6 8.5l4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function catUrl(g, s) {
    var u = 'categoria.html?g=' + encodeURIComponent(g);
    return s ? u + '&s=' + encodeURIComponent(s) : u;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var ARBOL = (root.SUONO && root.SUONO.ARBOL) || [];

    /* ---------- Barra de categorías ---------- */
    var bar = document.getElementById('catbar');
    if (bar) {
      bar.innerHTML = ARBOL.map(function (g) {
        return '<div class="cnav">' +
          '<a href="' + catUrl(g[0]) + '">' + esc(g[0]) + ' ' + CHEV + '</a>' +
          '<div class="drop">' + g[1].map(function (s) {
            return '<a href="' + catUrl(g[0], s) + '">' + esc(s) + '</a>';
          }).join('') + '</div>' +
        '</div>';
      }).join('');
    }

    /* ---------- Menú móvil ---------- */
    var dw = document.getElementById('drawerBody');
    if (dw) {
      dw.innerHTML =
        '<div class="dhead">' +
          '<img src="' + LOGO + '" alt="Suono Master" style="height:30px;width:auto">' +
          '<button class="ibtn" id="closeMenu" aria-label="Cerrar menú"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>' +
        '</div>' +
        '<form class="dsearch" role="search" style="position:relative;margin-bottom:20px">' +
          '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" style="position:absolute;left:13px;top:50%;translate:0 -50%;width:16px;height:16px;color:var(--mute)"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.8"/><path d="m16.5 16.5 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
          '<input type="search" placeholder="Buscar producto o marca…" aria-label="Buscar" style="width:100%;background:var(--raise);border:1px solid var(--line-2);border-radius:2px;padding:12px 14px 12px 40px;color:var(--paper);outline:none;font-size:14px">' +
        '</form>' +
        ARBOL.map(function (g) {
          return '<button class="acc" aria-expanded="false">' + esc(g[0]) + ' ' + CHEV2 + '</button>' +
            '<div class="apanel"><div>' +
              '<a href="' + catUrl(g[0]) + '"><b>Ver todo en ' + esc(g[0]) + '</b></a>' +
              g[1].map(function (s) { return '<a href="' + catUrl(g[0], s) + '">' + esc(s) + '</a>'; }).join('') +
            '</div></div>';
        }).join('') +
        '<a class="acc" href="categoria.html">Todo el catálogo</a>' +
        '<a class="acc" href="index.html#asesoria">Contacto</a>' +
        '<a class="btn btn-wa btn-block" style="margin-top:20px" href="https://wa.me/51936765053" target="_blank" rel="noopener">Escríbenos por WhatsApp</a>';
    }

    /* ---------- Footer ---------- */
    var ft = document.getElementById('footer');
    if (ft) {
      ft.innerHTML =
      '<div class="wide">' +
        '<div class="ft-grid">' +
          '<div class="ft-brand">' +
            '<img src="' + LOGO + '" alt="Suono Master">' +
            '<p><b>SUONO MASTER</b> nace con un objetivo claro: llevar el mejor audio y los mejores instrumentos a manos de quienes hacen que el sonido cobre vida.</p>' +
          '</div>' +
          '<div class="ft-col"><h4>Catálogo</h4><ul>' +
            ARBOL.slice(0, 5).map(function (g) {
              return '<li><a href="' + catUrl(g[0]) + '">' + esc(g[0]) + '</a></li>';
            }).join('') +
          '</ul></div>' +
          '<div class="ft-col"><h4>Políticas y soporte</h4><ul>' +
            '<li><a href="#">Políticas de envío</a></li>' +
            '<li><a href="#">Devoluciones y cambios</a></li>' +
            '<li><a href="#">Garantía de productos</a></li>' +
            '<li><a href="#">Términos y condiciones</a></li>' +
            '<li><a href="#">Política de privacidad</a></li>' +
          '</ul></div>' +
          '<div class="ft-col"><h4>Contacto</h4><ul>' +
            '<li><a class="num" href="tel:+51936765053">+51 936 765 053</a></li>' +
            '<li><a href="#">Jr. Paruro 1401, Tienda 227</a></li>' +
            '<li><a href="#">Galería Shopping Center, Lima</a></li>' +
            '<li><a href="#">Lun a Sáb · 11:00 – 18:00</a></li>' +
          '</ul></div>' +
        '</div>' +
        '<div class="ft-pay">' +
          '<span class="lbl">Medios de pago aceptados</span>' +
          '<div class="pays"><span>Visa</span><span>Mastercard</span><span>Amex</span><span>Diners</span><span>Yape</span><span>Plin</span><span>Transferencia</span><span>BBVA Powerpay</span></div>' +
          '<a class="rq" href="#" aria-label="Libro de reclamaciones"><img src="' + RQ + '" alt="Libro de reclamaciones" loading="lazy"></a>' +
        '</div>' +
        '<div class="ft-bot">' +
          '<span>© 2026 Suono Master. Todos los derechos reservados.</span>' +
          '<span>Jr. Paruro 1401, Tienda 227 — Lima, Perú</span>' +
        '</div>' +
      '</div>';
    }
  });
})(window);
