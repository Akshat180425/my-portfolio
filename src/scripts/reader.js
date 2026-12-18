(() => {
  const reader = document.querySelector('[data-reader]');
  if (!reader) return;

  const tools = reader.querySelector('.reader-tools');
  const toggle = tools.querySelector('.reader-toggle');
  const options = tools.querySelector('.reader-options');
  const spacing = tools.querySelector('[data-spacing]');
  const sizes = [...tools.querySelectorAll('[data-size]')];
  const status = tools.querySelector('[data-reader-status]');
  const key = 'work-and-wonder:reader';
  let size = 0;
  let relaxed = false;
  let active = false;

  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Number.isInteger(saved?.size) && saved.size >= -2 && saved.size <= 4) size = saved.size;
    relaxed = saved?.relaxed === true;
  } catch { /* Storage can be unavailable in a private browser. */ }

  function applyPreferences(save = false) {
    reader.style.setProperty('--reader-size', String(1 + size * .1));
    reader.classList.toggle('relaxed', relaxed);
    spacing.setAttribute('aria-pressed', String(relaxed));
    spacing.querySelector('span').textContent = relaxed ? 'Relaxed' : 'Standard';
    sizes[0].disabled = size === -2;
    sizes[1].disabled = size === 4;
    if (save) {
      status.textContent = `Text size ${100 + size * 10}%, ${relaxed ? 'relaxed' : 'standard'} spacing.`;
      try { localStorage.setItem(key, JSON.stringify({ size, relaxed })); } catch {}
    }
  }

  function setMode(on) {
    active = on;
    document.body.classList.toggle('reading-mode', on);
    options.hidden = !on;
    toggle.setAttribute('aria-pressed', String(on));
    toggle.querySelector('span').textContent = on ? 'Exit' : 'Reading mode';
    toggle.setAttribute('aria-label', on ? 'Exit reading mode' : 'Reading mode');
    const focusTarget = on ? options.querySelector('button:not(:disabled)') : toggle;
    focusTarget.focus({ preventScroll: true });
  }

  sizes.forEach(button => button.addEventListener('click', () => {
    size += Number(button.dataset.size);
    applyPreferences(true);
  }));
  spacing.addEventListener('click', () => { relaxed = !relaxed; applyPreferences(true); });
  tools.querySelector('[data-reset]').addEventListener('click', () => {
    size = 0;
    relaxed = false;
    applyPreferences(true);
  });
  toggle.addEventListener('click', () => setMode(!active));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && active) setMode(false);
  });
  applyPreferences();
  tools.hidden = false;
})();
