/* ============================================================
   SUONO MASTER 3.0 — Cascarón generado
   Menú de categorías, drawer y footer se construyen desde el
   mismo árbol de datos para que las 4 páginas no se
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
  var CARET = '<svg class="caret" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 4.5 6 8.5l4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CHEV  = '<svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 4.5 6 8.5l4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function url(g, s) {
    var u = 'categoria.html?g=' + encodeURIComponent(g);
    return s ? u + '&s=' + encodeURIComponent(s) : u;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var ARBOL = (root.SUONO && root.SUONO.ARBOL) || [];

    /* ---------- Navegación principal ---------- */
    var nav = document.getElementById('nav');
    if (nav) {
      nav.innerHTML = ARBOL.map(function (g) {
        return '<div class="nav-item">' +
          '<a class="nav-link" href="' + url(g[0]) + '">' + esc(g[0]) + ' ' + CARET + '</a>' +
          '<div class="mega">' +
            '<h4>' + esc(g[0]) + '</h4>' +
            '<ul>' + g[1].map(function (s) {
              return '<li><a href="' + url(g[0], s) + '">' + esc(s) + '</a></li>';
            }).join('') + '</ul>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    /* ---------- Drawer ---------- */
    var dw = document.getElementById('drawerBody');
    if (dw) {
      dw.innerHTML =
        '<div class="drawer-head">' +
          '<img src="' + LOGO + '" alt="Suono Master" style="height:26px;width:auto">' +
          '<button class="icon-btn" id="closeMenu" aria-label="Cerrar menú"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button>' +
        '</div>' +
        ARBOL.map(function (g) {
          return '<button class="acc" aria-expanded="false">' + esc(g[0]) + ' ' + CHEV + '</button>' +
            '<div class="apanel"><div>' +
              '<a href="' + url(g[0]) + '"><b>Ver todo en ' + esc(g[0]) + '</b></a>' +
              g[1].map(function (s) { return '<a href="' + url(g[0], s) + '">' + esc(s) + '</a>'; }).join('') +
            '</div></div>';
        }).join('') +
        '<a class="acc" href="categoria.html">Todo el catálogo</a>' +
        '<a class="acc" href="index.html#asesoria">Contacto</a>' +
        '<a class="btn btn-wa btn-block" style="margin-top:22px" href="https://wa.me/51936765053" target="_blank" rel="noopener"><span>Escríbenos por WhatsApp</span></a>';
    }

    /* ---------- Footer ---------- */
    var ft = document.getElementById('footer');
    if (ft) {
      ft.innerHTML =
      '<div class="wide">' +
        '<div class="foot-grid">' +
          '<div class="foot-brand">' +
            '<img src="' + LOGO + '" alt="Suono Master">' +
            '<p>Llevamos el mejor audio y los mejores instrumentos a manos de quienes hacen que el sonido cobre vida.</p>' +
            '<p><a href="mailto:hola@suonomaster.com">Jr. Paruro 1401, Tienda 227</a><br><a class="num" href="tel:+51936765053">+51 936 765 053</a></p>' +
            '<p>Lun a Sáb: 11:00 a.m. a 6:00 p.m.</p>' +
          '</div>' +
          '<div class="foot-col"><h4>Catálogo</h4><ul>' +
            ARBOL.slice(0, 5).map(function (g) {
              return '<li><a href="' + url(g[0]) + '">' + esc(g[0]) + '</a></li>';
            }).join('') +
          '</ul></div>' +
          '<div class="foot-col"><h4>Políticas</h4><ul>' +
            '<li><a href="#">Políticas de envío</a></li>' +
            '<li><a href="#">Devoluciones y cambios</a></li>' +
            '<li><a href="#">Garantía de productos</a></li>' +
            '<li><a href="#">Términos y condiciones</a></li>' +
            '<li><a href="#">Política de privacidad</a></li>' +
          '</ul></div>' +
          '<div class="foot-col"><h4>La tienda</h4><ul>' +
            '<li><a href="index.html">Inicio</a></li>' +
            '<li><a href="categoria.html">Todo el catálogo</a></li>' +
            '<li><a href="checkout.html">Mi cotización</a></li>' +
            '<li><a href="index.html#asesoria">Contacto</a></li>' +
          '</ul></div>' +
        '</div>' +
        '<div class="foot-pay">' +
          '<span class="lbl">Medios de pago aceptados</span>' +
          '<div class="pays"><span>Visa</span><span>Mastercard</span><span>Amex</span><span>Diners</span><span>Yape</span><span>Plin</span><span>Transferencia</span><span>BBVA Powerpay</span></div>' +
          '<a class="rq" href="#" aria-label="Libro de reclamaciones"><img src="' + RQ + '" alt="Libro de reclamaciones" loading="lazy"></a>' +
        '</div>' +
        '<div class="foot-bot">' +
          '<span>© 2026 Suono Master. Todos los derechos reservados.</span>' +
          '<div class="links"><a href="index.html">Inicio</a><a href="categoria.html">Catálogo</a><a href="index.html#asesoria">Contacto</a></div>' +
        '</div>' +
      '</div>';
    }
  });
})(window);
