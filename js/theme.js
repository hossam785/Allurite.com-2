/* ============================================================================
   ALLURITE - LIGHT MODE LOCK ENGINE
   ============================================================================ */

(function () {
  // Always lock theme to light mode
  document.documentElement.setAttribute('data-theme', 'light');
  localStorage.setItem('allurite_theme', 'light');
})();
