import { poems, poemPath } from '../data/poems.mjs';
import { poemReading } from '../data/poem-readings.mjs';
import { esc, arrow } from '../components/ui.mjs';

function readingTools() {
  return `<div class="reader-bar">
    <a class="poem-back text-link" href="/marginalia/poems/"><span aria-hidden="true">←</span> All poems</a>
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

function stanzaText({ lines, meanings, lang, coda }) {
  const verses = lines.map((line, i) => {
    const original = `<span class="poem-line">${esc(line)}</span>`;
    if (!meanings) return original;
    return `<span class="poem-pair">${original}
      <span class="poem-line poem-meaning" lang="en">${esc(meanings[i])}</span></span>`;
  });
  return `<p class="poem-stanza${coda ? ' poem-coda' : ''}"${lang ? ` lang="${lang}"` : ''}>${verses.join('\n')}</p>`;
}

function editionText({ id, label, lang, stanzas }) {
  return `<div class="poem-verses edition-${id}" lang="${lang}" role="region" aria-label="${label}">
    ${stanzas.map(stanzaText).join('')}
  </div>`;
}

function poemEditions(editions) {
  if (editions.length === 1) return editionText(editions[0]);
  return `<div class="poem-editions" role="group" aria-label="Poem version">
    ${editions.map(({ id, label }, index) => `<input class="sr-only" type="radio" id="version-${id}" name="version" ${index === 0 ? 'checked' : ''}><label for="version-${id}">${label}</label>`).join('')}
    ${editions.map(editionText).join('')}
  </div>`;
}

export default function poemPage(poem) {
  const next = poems[(poems.indexOf(poem) + 1) % poems.length];
  const { editions, reflection } = poemReading(poem);
  return `<div class="poem-wrap wrap" data-reader>
    ${readingTools()}
    <article class="poem-reading" aria-labelledby="poem-title">
      <header class="poem-heading">
        <p class="eyebrow">Marginalia <span aria-hidden="true">/</span> Poetry <span aria-hidden="true">/</span> ${esc(poem.language)}</p>
        <h1 id="poem-title">${esc(poem.title)}</h1>
        <p class="poem-byline">By Akshat Bawa</p>
      </header>
      ${poemEditions(editions)}
      <span class="poem-endmark" aria-hidden="true">✦</span>
      ${reflection.length ? `<section class="poem-reflection" id="beneath-the-words" aria-labelledby="reading-title">
        <h2 id="reading-title">Beneath <em>the Words</em></h2>
        ${reflection.map(text => `<p>${esc(text)}</p>`).join('')}
      </section>` : ''}
      <footer class="poem-colophon"><a class="text-link" href="${esc(poem.pdf)}" download="${esc(poem.title)} — Akshat Bawa.pdf">Download original PDF <span aria-hidden="true">↓</span></a></footer>
    </article>
    <nav class="poem-navigation" aria-label="More writing"><a class="text-link" href="/marginalia/">Back to Marginalia ${arrow}</a>${next !== poem ? `<a class="next-poem" href="${poemPath(next)}"><span class="eyebrow">Another poem · ${esc(next.language)}</span><span class="next-poem-title">${esc(next.title)} ${arrow}</span></a>` : ''}</nav>
  </div>`;
}
