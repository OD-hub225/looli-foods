/* Looli Food Industries — small progressive enhancements. The page works fully without this file. */
(function () {
  var d = document;

  // Mobile menu
  var btn = d.querySelector('.menu-btn');
  var nav = d.getElementById('nav');
  function closeMenu(focusBtn) {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    if (focusBtn) btn.focus();
  }
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu(false);
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) closeMenu(true);
    });
  }

  // Product range filter
  var buttons = d.querySelectorAll('[data-filter]');
  var cards = d.querySelectorAll('#range-grid [data-cat]');
  var status = d.getElementById('filter-status');
  Array.prototype.forEach.call(buttons, function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      var shown = 0;
      Array.prototype.forEach.call(buttons, function (x) {
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
      Array.prototype.forEach.call(cards, function (c) {
        var match = f === 'all' || c.getAttribute('data-cat') === f;
        c.hidden = !match;
        if (match) shown++;
      });
      if (status) status.textContent = status.getAttribute('data-msg').replace('{n}', shown);
    });
  });

  // Keep the visitor's place when switching language
  var switches = d.querySelectorAll('[data-lang-switch]');
  function syncLang() {
    Array.prototype.forEach.call(switches, function (a) {
      a.setAttribute('href', a.getAttribute('data-base') + location.hash);
    });
  }
  window.addEventListener('hashchange', syncLang);
  syncLang();

  var year = d.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
