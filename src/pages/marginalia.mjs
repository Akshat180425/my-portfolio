import { writing } from '../data/prose.mjs';
import { poems } from '../data/poems.mjs';
import { fragments, fragmentPath } from '../data/fragments.mjs';
import { pageHead, esc, link, arrow } from '../components/ui.mjs';
import { poemCard } from '../components/writing.mjs';

function featuredLine(fragment) {
  return `<figure data-featured-line="${esc(fragment.slug)}"><blockquote>${esc(fragment.text)}</blockquote><figcaption class="featured-credit"><span>Akshat Bawa</span>${link(fragmentPath(fragment), 'Read this piece & its reflection')}</figcaption></figure>`;
}

function startingPoints() {
  const poem = poems.find(piece => piece.slug === 'hijr');
  const choices = [
    ['An essay', writing.essays.find(piece => piece.slug === 'forgiveness')],
    ['A letter', writing.letters.find(piece => piece.slug === 'dear-kafka')],
    ['A lighter read', writing.essays.find(piece => piece.slug === 'ambition-vs-insecurity')],
  ];

  return `<section class="poetry-collection first-reads wrap" aria-labelledby="first-reads-title">
    <div class="poetry-tools">
      <div><p class="eyebrow">Four from the notebook</p><h2 id="first-reads-title">A place to begin.</h2></div>
    </div>
    <div class="first-reads-grid">
      ${poemCard(poem)}
      <div class="first-reads-prose">
        ${choices.map(([label, piece]) => `<a href="${piece.href}">
          <div><p class="eyebrow">${label}</p><h3>${esc(piece.title)}</h3></div>
          ${arrow}
        </a>`).join('')}
      </div>
    </div>
  </section>`;
}

export default function marginaliaPage() {
  const fragment = fragments.find(piece => piece.slug === 'two-kinds-of-waiting');
  return `${pageHead('07', 'Marginalia', 'Notes from<br><em>the margins.</em>', 'Original writing by Akshat Bawa.<br>Poetry, essays, letters and short prose.')}<section class="writing-doors wrap" aria-label="Writing collections"><a href="/marginalia/fragments/"><p class="eyebrow">Short pieces · ${fragments.length} entries</p><h2>Lines that linger ${arrow}</h2><p>Love, becoming, and the quiet work of self-respect.</p></a><a href="/marginalia/poems/"><p class="eyebrow">${poems.length} poems · English &amp; Hindi</p><h2>Room for a poem ${arrow}</h2><p>Longer thoughts, in their own rhythm.</p></a><a class="prose-door" href="/marginalia/yours-in-thought/"><p class="eyebrow">Essays &amp; Letters</p><h2>Yours, in Thought ${arrow}</h2><p>An attempt to think in sentences.</p></a></section>
  ${startingPoints()}
  <section class="paper-section marginalia-excerpt"><div class="wrap"><p class="eyebrow">A line from my margins</p><div class="featured-slot" data-featured-slot>${featuredLine(fragment)}</div><div class="featured-controls"><button class="text-link featured-next" type="button" data-next-line hidden>Another line <span aria-hidden="true">↻</span></button><span class="sr-only" data-featured-status role="status"></span></div><template data-featured-lines>${fragments.map(featuredLine).join('')}</template></div></section><section class="marginalia-paths wrap"><a href="/library/"><span class="eyebrow">Where a thought might begin</span><h3>Visit the Library ${arrow}</h3></a><a href="/listening-room/"><span class="eyebrow">Or follow a different rhythm</span><h3>The Listening Room ${arrow}</h3></a></section>`;
}
