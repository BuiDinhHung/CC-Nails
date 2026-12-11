/* Cookie banner: Google Maps (the only third-party embed) loads only after consent. */
(function () {
  'use strict';
  var KEY = 'ccn-consent';           // 'all' | 'necessary'
  var banner;

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setChoice(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    apply(v);
    hide();
  }

  function apply(v) {
    var frames = document.querySelectorAll('iframe[data-consent-src]');
    for (var i = 0; i < frames.length; i++) {
      var f = frames[i], box = f.parentNode;
      if (v === 'all') {
        if (!f.src) f.src = f.getAttribute('data-consent-src');
        box.classList.add('is-consented');
      } else {
        f.removeAttribute('src');
        box.classList.remove('is-consented');
      }
    }
  }

  function build() {
    banner = document.createElement('div');
    banner.className = 'cookie';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.setAttribute('aria-label', 'Cookie-Einstellungen');
    banner.innerHTML =
      '<div class="cookie__box">' +
        '<p class="cookie__title">Cookies &amp; externe Inhalte</p>' +
        '<p class="cookie__text">Wir verwenden nur technisch notwendige Speicherungen. Mit Ihrer Zustimmung laden wir zusätzlich die Karte von Google Maps, wobei Google Daten (z.&nbsp;B. Ihre IP-Adresse) erhalten und Cookies setzen kann. Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ im Footer ändern. Mehr in der <a href="datenschutz.html">Datenschutzerklärung</a>.</p>' +
        '<div class="cookie__actions">' +
          '<button type="button" class="btn btn--outline-dark cookie__btn" data-consent="necessary"><span>Nur notwendige</span></button>' +
          '<button type="button" class="btn btn--dark cookie__btn" data-consent="all"><span>Alle akzeptieren</span></button>' +
        '</div>' +
      '</div>';
    banner.hidden = true;
    document.body.appendChild(banner);
  }

  function show() {
    if (!banner) build();
    banner.hidden = false;
    requestAnimationFrame(function () { banner.classList.add('is-open'); });
  }
  function hide() {
    if (!banner) return;
    banner.classList.remove('is-open');
    setTimeout(function () { banner.hidden = true; }, 400);
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-consent],[data-cookie-settings]');
    if (!t) return;
    if (t.hasAttribute('data-cookie-settings')) { e.preventDefault(); show(); return; }
    setChoice(t.getAttribute('data-consent'));
  });

  function init() {
    var c = getChoice();
    apply(c);
    if (c !== 'all' && c !== 'necessary') show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
