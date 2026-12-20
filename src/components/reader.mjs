export function readingTools(href = '/marginalia/poems/', label = 'All poems') {
  return `<div class="reader-bar">
    <a class="poem-back text-link" href="${href}"><span aria-hidden="true">←</span> ${label}</a>
    <div class="reader-tools" hidden>
      <div class="reader-options" role="group" aria-label="Reading preferences" hidden>
        <button type="button" data-size="-1" aria-label="Decrease text size">A−</button>
        <button type="button" data-size="1" aria-label="Increase text size">A+</button>
        <button type="button" data-spacing aria-pressed="false" aria-label="Relaxed line spacing">Spacing <span>Standard</span></button>
        <button type="button" data-reset>Reset</button>
      </div>
      <button type="button" class="reader-toggle" aria-pressed="false">
        <svg viewBox="0 0 24 20" width="19" height="16" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><path d="M12 5Q8 1 1 3v14q7-2 11 1 4-3 11-1V3Q16 1 12 5v13"/></svg>
        <span>Reading mode</span>
      </button>
      <span class="sr-only" role="status" data-reader-status></span>
    </div>
  </div>`;
}
