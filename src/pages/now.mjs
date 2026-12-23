import { identityEssay, writing } from '../data/prose.mjs';
import { personal } from '../data/content.mjs';
import { authorAnchor } from '../data/reading-shelf.mjs';
import { currentBook, updated, displayDate } from '../data/present.mjs';
import { pageHead, esc, link, eyebrow } from '../components/ui.mjs';

export default function nowPage() {
  const forgiveness = writing.essays.find(piece => piece.slug === 'forgiveness');
  return `${pageHead('08','Now','The present<br><em>chapter.</em>','A few things occupying my days, and a question I keep coming back to.')}
  <div class="now-dateline wrap"><span class="status-dot" aria-hidden="true"></span><p>Last updated <time datetime="${updated}">${displayDate(updated, false)}</time></p><span>IIT Ropar, India</span></div>
  <section class="now-body wrap">
    <div class="now-main">
      <article>${eyebrow('01 / Life, lately')}<h2>The final year.</h2>
        <p>I’m in the last year of my Mathematics and Computing degree at IIT Ropar. It’s strange how much of a place you come to know by heart in the time it takes to finish a degree.</p>
        ${link('/about/', 'A little about me')}
      </article>
      <article>${eyebrow('02 / What I’m working on')}<h2>The paragraph he deletes.</h2>
        <p>I’ve been revising an essay about a man who betrays a friend’s confidence. In a message to that friend, he mentions how badly he’s been sleeping.</p>
        <p>He knows his friend will put aside his own hurt to ask if he’s all right. So he deletes the paragraph. I keep thinking about how much care can go into a sentence nobody gets to read.</p>
        ${link(forgiveness.href, esc(forgiveness.title))}
      </article>
      <article>${eyebrow('03 / What I’m learning')}<h2>Wheat, six months from now.</h2>
        <p>I’m studying finance, with a particular interest in futures and international markets. Imagine a miller in Cairo buying wheat for delivery in six months. How much difference could a forecast of rain in Kansas make to the price they’re willing to pay today?</p>
        ${link('/projects/tradescope/', 'Explore my trading simulator, TradeScope')}
      </article>
      <article id="question">${eyebrow('04 / A question I’m carrying')}<h2>How much of who I am is a consequence of who I once needed to be?</h2>
        <p>The next time I catch myself saying, “That’s just how I am,” I’d like to pause and try finishing a different sentence.</p>
        <p><em>“I first learnt to be this way when…”</em></p>
        ${link(identityEssay.href, 'Read the essay')}
      </article>
    </div>
    <aside class="now-sidebar" aria-label="Between the work">
      <span class="eyebrow">Between the work</span>
      ${currentBook ? `<div><h3>Between the pages</h3><p><em>${esc(currentBook.title)}</em><br>${esc(currentBook.author)}</p>${link('/library/#' + authorAnchor(currentBook.author), 'On my shelf')}</div>` : ''}
      <div><h3>On repeat</h3><p><em>${esc(personal.currentListening.title)}</em><br>${esc(personal.currentListening.artist)}</p>${link('/listening-room/', 'Enter the Listening Room')}</div>
      <div class="now-line"><h3>A line that stayed with me</h3><blockquote>“The day you teach the child the name of the bird, the child will never see the bird again.”</blockquote></div>
    </aside>
  </section>`;
}
