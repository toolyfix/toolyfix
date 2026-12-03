/* Toolyfix Einwilligung: Google Analytics wird erst nach Zustimmung geladen (TDDDG / DSGVO). */
(function () {
  var KEY = 'tf_consent', GA = 'G-F9VY193ZMP';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function loadGA() {
    if (window.__tfGA) return; window.__tfGA = 1;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(s);
  }
  function banner() {
    if (document.getElementById('tf-cb')) return;
    var css = document.createElement('style');
    css.textContent = '#tf-cb{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:620px;margin:0 auto;background:#fff;color:#1A1A1A;border:1px solid #E4E2DB;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.12);padding:16px 18px;font:14px/1.5 Inter,system-ui,sans-serif}#tf-cb p{margin:0 0 12px}#tf-cb a{color:#1D3557}#tf-cb .b{display:flex;gap:8px;flex-wrap:wrap}#tf-cb button{font:inherit;font-weight:600;padding:9px 16px;border-radius:8px;border:1px solid #1D3557;cursor:pointer;background:#fff;color:#1D3557;flex:1 1 140px}#tf-cb button.y{background:#1D3557;color:#fff}';
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.id = 'tf-cb'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookie-Einstellungen');
    d.innerHTML = '<p><b>Darf ich anonym messen, welche Tools genutzt werden?</b> Mit deiner Zustimmung setze ich Google Analytics ein. Deine Eingaben in den Tools bleiben immer in deinem Browser. Mehr dazu in der <a href="/datenschutz">Datenschutzerklärung</a>.</p><div class="b"><button type="button" class="n">Nur notwendige</button><button type="button" class="y">Zustimmen</button></div>';
    document.body.appendChild(d);
    d.querySelector('.y').onclick = function () { set('y'); d.remove(); loadGA(); };
    d.querySelector('.n').onclick = function () { set('n'); d.remove(); };
  }
  function init() {
    var v = get();
    if (v === 'y') loadGA(); else if (v !== 'n') banner();
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-consent-reset]');
      if (a) { e.preventDefault(); try { localStorage.removeItem(KEY); } catch (x) {} banner(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
