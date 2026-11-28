(() => {
  const key = 'lintao-ye-theme';
  const darkSystem = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let preference;
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch {
    // Site previews can run with browser storage disabled.
  }

  if (preference) root.dataset.theme = preference;

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;

    function isDark() {
      return preference ? preference === 'dark' : darkSystem.matches;
    }

    function updateButton() {
      toggle.setAttribute('aria-pressed', String(isDark()));
    }

    toggle.addEventListener('click', () => {
      preference = isDark() ? 'light' : 'dark';
      root.dataset.theme = preference;
      try {
        localStorage.setItem(key, preference);
      } catch {
        // The current page still honors the toggle when storage is unavailable.
      }
      updateButton();
    });
    darkSystem.addEventListener('change', updateButton);
    updateButton();
    toggle.hidden = false;
  });
})();
