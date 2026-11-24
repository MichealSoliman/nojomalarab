/* Conversion tracking for Google Analytics 4 (G-926DDSDZX2).
 * Sends one event per click on a phone or WhatsApp link:
 *   click_call      — any href="tel:..."
 *   click_whatsapp  — any wa.me / api.whatsapp.com / whatsapp:// link
 * Uses event delegation on document, so links injected later (e.g. the footer
 * loaded by footer.js) are tracked too.
 */
(function () {
  function sectionOf(el) {
    if (el.closest('#mobile-cta-bar')) return 'mobile_bar';
    if (el.closest('.fixed.bottom-6')) return 'floating_button';
    if (el.closest('header, nav')) return 'header';
    if (el.closest('footer, #global-site-footer')) return 'footer';
    var s = el.closest('section[id], [id]');
    return s ? s.id : 'body';
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || typeof window.gtag !== 'function') return;
    var href = a.getAttribute('href') || '';
    var name = null;
    if (/^tel:/i.test(href)) name = 'click_call';
    else if (/(wa\.me|api\.whatsapp\.com|^whatsapp:)/i.test(href)) name = 'click_whatsapp';
    if (!name) return;
    window.gtag('event', name, {
      link_location: sectionOf(a),
      link_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80),
      page_path: location.pathname
    });
  }, true);
})();
