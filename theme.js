/* Apply the saved or system theme before styles load, avoiding a light flash. */
(() => {
  const key = 'matekmuhely-theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const valid = value => value === 'dark' || value === 'light' ? value : null;
  let preference = null;
  try { preference = valid(localStorage.getItem(key)); } catch {}

  function apply() {
    const dark = (preference || (system.matches ? 'dark' : 'light')) === 'dark';
    const root = document.documentElement;
    root.dataset.theme = dark ? 'dark' : 'light';
    root.classList.toggle('dark', dark);
    root.classList.toggle('wa-dark', dark);
    root.classList.toggle('wa-light', !dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#101522' : '#3e63dd');
    const button = document.getElementById('themeToggle');
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Váltás világos módra' : 'Váltás sötét módra';
    }
  }

  apply();
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('themeToggle');
    button?.addEventListener('click', () => {
      preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, preference); } catch {}
      apply();
    });
    apply();
  }, { once: true });
  system.addEventListener('change', () => { if (!preference) apply(); });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      preference = valid(event.newValue);
      apply();
    }
  });
})();
