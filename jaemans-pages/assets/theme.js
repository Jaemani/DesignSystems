/* Theme boot + toggle. Load this SYNCHRONOUSLY in <head>, before any stylesheet paints,
   or the page flashes the wrong theme.

     <script src="/assets/theme.js"></script>

   Resolution order: saved choice → system preference → dark.
   Modes are separate: set data-mode="editorial" on <html> yourself, per page. */
(function () {
  var KEY = 'jp-theme';
  var root = document.documentElement;

  function system() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function apply(theme, persist) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    if (persist) { try { localStorage.setItem(KEY, theme); } catch (e) {} }
    root.dispatchEvent(new CustomEvent('jp:themechange', { detail: { theme: theme } }));
  }

  apply(saved() || system(), false);

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', function (e) {
      if (!saved()) apply(e.matches ? 'light' : 'dark', false);
    });
  }

  /* .jp-menu (2.5.0): close an open menu on an outside click or Escape. Delegated on the
     document, so it works for menus rendered after this script runs. */
  document.addEventListener('click', function (e) {
    var open = document.querySelectorAll('details.jp-menu[open]');
    for (var i = 0; i < open.length; i++) if (!open[i].contains(e.target)) open[i].removeAttribute('open');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var m = document.activeElement && document.activeElement.closest && document.activeElement.closest('details.jp-menu[open]');
    if (m) { m.removeAttribute('open'); var s = m.querySelector('summary'); if (s) s.focus(); }
  });

  window.jpTheme = {
    get: function () { return root.getAttribute('data-theme'); },
    set: function (t) { apply(t, true); },
    toggle: function () { apply(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true); },
    /** Forget the manual choice and follow the OS again. */
    clear: function () { try { localStorage.removeItem(KEY); } catch (e) {} apply(system(), false); }
  };
})();
