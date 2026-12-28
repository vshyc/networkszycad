// Light or dark: follows the device until the visitor uses the switch.
(() => {
  const KEY = 'cv-theme';
  const root = document.documentElement;
  const device = matchMedia('(prefers-color-scheme: dark)');
  let saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {
    // Storage is blocked: the choice lasts until the page is closed
  }

  const show = () => {
    const theme = saved ?? (device.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    const button = document.querySelector('.theme');
    if (!button) return;
    button.hidden = false;
    button.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  };

  show();
  device.addEventListener('change', show);
  document.addEventListener('DOMContentLoaded', () => {
    show();
    document.querySelector('.theme')?.addEventListener('click', () => {
      saved = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(KEY, saved);
      } catch {
        // See above
      }
      show();
    });
  });
})();
