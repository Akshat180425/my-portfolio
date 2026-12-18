import { personal, libraryNotes } from '../data/content.mjs';
import { authorAnchor } from '../data/reading-shelf.mjs';
import { currentBook, updated, displayDate } from '../data/present.mjs';
import { fragments, fragmentPath } from '../data/fragments.mjs';
import { pageHead, esc, link, eyebrow } from '../components/ui.mjs';

export default function nowPage() {
  const line = fragments.find(piece => piece.slug === 'familiar-roads');
  return `${pageHead('08','Now','The present<br><em>chapter.</em>','A few things occupying my days, and a question I keep coming back to.')}
  <div class="now-dateline wrap"><span class="status-dot" aria-hidden="true"></span><p>Last updated <time datetime="${updated}">${displayDate(updated, false)}</time></p><span>IIT Ropar, India</span></div>
  <section class="now-body wrap">
    <div class="now-main">
      <article>${eyebrow('01 / Life, lately')}<h2>The final year.</h2>
        <p>I’m in the last year of my Mathematics and Computing degree at IIT Ropar. It’s strange how much of a place you come to know by heart in the time it takes to finish a degree.</p>
        ${link('/about/', 'A little about me')}
      </article>
      <article>${eyebrow('02 / What I’m working on')}<h2>A poem in two languages.</h2>
        <p>I’ve been making a little more room for poetry here. You can now read my Hindi poems in Devanagari, follow their sound in Roman script, or read an English interpretation.</p>
        <p>In <em>Hijr</em>, the same wish comes back again and again. What happens to the sound of that wish when the words change?</p>
        ${link('/marginalia/hijr/', 'Read Hijr')}
      </article>
      <article>${eyebrow('03 / What I’m learning')}<h2>How to explain a shortcut.</h2>
        <p>In my first lecture I taught a way to find the closest pair of points. I keep coming back to the step where we stop comparing every pair. How do you show someone, with a picture, that the comparisons you skipped couldn’t have changed the answer?</p>
        ${link('/experience/awadh/#the-idea', 'See the geometry')}
      </article>
      <article id="question">${eyebrow('04 / A question I’m carrying')}<h2>${esc(libraryNotes.Homer.text)}</h2>
        <p>It’s a question I left beside Homer in the Library. It feels a little different to ask it in my last year here.</p>
        ${link('/library/#homer', 'Read the note on Homer')}
      </article>
    </div>
    <aside class="now-sidebar" aria-label="Between the work">
      <span class="eyebrow">Between the work</span>
      ${currentBook ? `<div><h3>Between the pages</h3><p><em>${esc(currentBook.title)}</em><br>${esc(currentBook.author)}</p>${link('/library/#' + authorAnchor(currentBook.author), 'On my shelf')}</div>` : ''}
      <div><h3>On repeat</h3><p><em>${esc(personal.currentListening.title)}</em><br>${esc(personal.currentListening.artist)}</p>${link('/listening-room/', 'Enter the Listening Room')}</div>
      <div class="now-line"><h3>A line that stayed with me</h3><blockquote>“${esc(line.text)}”</blockquote>${link(fragmentPath(line), 'From my margins')}</div>
    </aside>
  </section>`;
}
