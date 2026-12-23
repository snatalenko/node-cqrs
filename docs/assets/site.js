(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  if (!button) return;

  const currentTheme = () => root.dataset.theme || (systemTheme.matches ? 'dark' : 'light');

  const updateLabel = () => {
    const nextTheme = currentTheme() === 'dark' ? 'light' : 'dark';
    const label = `Use ${nextTheme} theme`;
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
  };

  button.addEventListener('click', () => {
    const nextTheme = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nextTheme;
    try { localStorage.setItem('theme', nextTheme); } catch (_) {}
    updateLabel();
  });

  // Safari can keep the system palette for external SVGs after a site theme change.
  const diagrams = document.querySelectorAll('.prose img[src^="docs/images/"][src$=".svg"]');
  diagrams.forEach(image => {
    let source;
    const applyTheme = async () => {
      source ??= fetch(image.src)
        .then(response => response.ok ? response.text() : null)
        .catch(() => null);
      const svg = await source;
      if (!svg) return; // Keep the original image if the request failed.

      const media = currentTheme() === 'dark' ? 'all' : 'not all';
      const themed = svg.replace('@media (prefers-color-scheme: dark)', '@media ' + media);
      image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(themed);
    };
    button.addEventListener('click', applyTheme);
    if (root.dataset.theme) applyTheme();
  });

  systemTheme.addEventListener?.('change', () => {
    if (!root.dataset.theme) updateLabel();
  });
  updateLabel();
})();
