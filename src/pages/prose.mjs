import { sections, sectionPath, writing, root, prosePageSize } from '../data/prose.mjs';
import { esc, arrow } from '../components/ui.mjs';
import { readingTools } from '../components/reader.mjs';
import { pagination } from '../components/writing.mjs';

const row = piece => `<a class="prose-row" data-entry="${piece.slug}" href="${piece.href}"><span>${esc(piece.title)}</span>${arrow}</a>`;

export function proseIndex(kind, page) {
  const pieces = writing[kind];
  const start = (page - 1) * prosePageSize;
  const data = pieces.map(({ slug, search }) => ({ slug, search }));
  const letters = kind === 'letters';
  return `<div class="collection-page prose-index wrap" data-collection="${kind}" data-page-size="${prosePageSize}">
    <a class="text-link detail-back" href="/marginalia/">← Marginalia</a>
    <header class="collection-heading">
      <h1>Yours, <em>in Thought.</em></h1>
      <p class="prose-lead">An attempt to think in sentences.</p>
      <p class="page-intro">I write, occasionally, to discover what I believe. More often, to discover why I believe it, and sometimes, to find that I no longer do.</p>
    </header>
    <a data-collection-home href="${sectionPath(kind)}" hidden>Collection home</a>
    <div class="prose-tools">
      <nav aria-label="Writing collections">${Object.entries(sections).map(([id, label]) =>
        `<a href="${sectionPath(id)}"${id === kind ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
      <label class="collection-tools search-box" hidden><span class="sr-only">Search ${kind}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="7.5"/><path d="m16 16 6 6"/></svg>
        <input type="search" id="collection-search" placeholder="Search ${kind}…" autocomplete="off">
      </label>
    </div>
    ${letters ? '<p class="letters-intro">To the living, the departed, the imagined, and the occasionally impossible.</p>' : ''}
    <h2 class="sr-only" tabindex="-1" id="collection-title">${sections[kind]}</h2>
    <p class="sr-only" id="collection-status" role="status"></p>
    <div id="collection-results">${pieces.slice(start, start + prosePageSize).map(row).join('')}</div>
    <div class="collection-empty" hidden><h3>No matching ${kind}.</h3><button class="text-link" data-reset-collection>Show all ${kind}</button></div>
    <nav class="collection-pagination" aria-label="Collection pages">${pagination(letters ? root + '/letters' : root, page, Math.ceil(pieces.length / prosePageSize))}</nav>
    <template id="collection-cards">${pieces.map(row).join('')}</template>
    <script id="collection-data" type="application/json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>
  </div>`;
}

const format = str => esc(str).replace(/\*([^*\n]+)\*/g, '<em>$1</em>').replaceAll('\n', '<br>');

export function prosePage(piece) {
  const { kind, title, back, source, paragraphs, silent } = piece;
  const letter = kind === 'letters';
  const pieces = writing[kind];
  const i = pieces.indexOf(piece);
  const firstPostscript = letter ? paragraphs.findIndex(p => /^(?:P\.)+S\.\s/.test(p)) : -1;
  const body = firstPostscript < 0 ? paragraphs : paragraphs.slice(0, firstPostscript);
  const postscripts = paragraphs.slice(body.length);
  const neighbour = (entry, next) => entry ? `<a rel="${next ? 'next' : 'prev'}" href="${entry.href}">
    <span class="eyebrow">${next ? 'Next' : 'Previous'} ${letter ? 'letter' : 'essay'}</span>${esc(entry.title)}</a>` : '';
  return `<div class="poem-wrap prose-wrap wrap" data-reader>
    ${readingTools(back, sections[kind])}
    <article class="prose-reading${silent ? ' unspoken' : ''}">
      ${silent ? `<h1>${esc(body[0])}</h1>` : `<h1>${esc(title)}</h1>
        <div class="prose-body">
        ${body.map((p, n) => `<p${letter && n === 0 ? ' class="salutation"' : ''}>${format(p)}</p>`).join('\n')}
        ${letter ? '<p class="signature">Akshat Bawa</p>' : ''}
        ${postscripts.map(p => `<p class="postscript">${format(p)}</p>`).join('\n')}
        </div>`}
    </article>
    <div class="prose-after">
      ${source ? `<a class="text-link" href="${source.href}">In the Library · ${esc(source.book)} ${arrow}</a>` : ''}
      <nav class="prose-neighbours" aria-label="More ${kind}">${neighbour(pieces[i-1],false)}${neighbour(pieces[i+1],true)}</nav>
    </div>
  </div>`;
}
