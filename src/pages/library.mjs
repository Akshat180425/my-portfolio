import { influenceReflections, reflectionSearchText } from '../data/reflections.mjs';
import { reflectionPanel } from '../components/reflection.mjs';
import { authorShelf } from '../components/reading-shelf.mjs';
import { authorAnchor, bookStatus, otherReads, readingShelf, shelfSearchText } from '../data/reading-shelf.mjs';
import { fragments } from '../data/fragments.mjs';
import { fragmentCard } from '../components/writing.mjs';
import { library, libraryNotes } from '../data/content.mjs';
import { pageHead, esc, external, link } from '../components/ui.mjs';
import { writingFor } from '../data/prose.mjs';

function relatedWriting(entries, book) {
  return ['letters', 'essays'].map(kind => {
    const pieces = entries.filter(entry => entry.kind === kind);
    if (!pieces.length) return '';
    const label = kind === 'letters' ? 'Correspondence' : (pieces.length === 1 ? 'Essay' : 'Essays');
    return `<div class="correspondence"><p class="eyebrow">${label}${book ? ' · ' + esc(book) : ''}</p>${pieces.map(piece => link(piece.href, esc(piece.title))).join('')}</div>`;
  }).join('');
}

function libraryRow(index, heading, note, anchor) {
  const label = `<span class="influence-number">${String(index + 1).padStart(2, '0')}</span>${heading}`;
  if (!note) return `<div class="book-record">${label}</div>`;
  return `<details class="influence-details"${anchor ? ` id="${anchor}"` : ''}>
    <summary>${label}<span class="influence-plus" aria-hidden="true">+</span></summary>
    <div class="influence-note">${note}</div>
  </details>`;
}

function bookRow({ title, author, id, status }, index) {
  if (!Object.hasOwn(bookStatus, status)) throw new Error('Missing or invalid reading status for ' + title);
  const pieces = writingFor(title);
  const visible = [title, author, bookStatus[status]].join(' ').toLowerCase();
  const search = [visible, ...pieces.map(piece => piece.title)].join(' ').toLowerCase();
  // Keep the last word and its status together when a title wraps.
  const split = title.lastIndexOf(' ') + 1;
  const tag = `<span class="book-status book-status-${status}">${bookStatus[status]}</span>`;
  const heading = `<span class="book-heading">${esc(title.slice(0, split))}<span class="book-ending">${esc(title.slice(split))}${tag}</span>
    <span class="book-byline">${esc(author)}</span></span>`;
  return `<li id="${id}" class="other-book" data-name="${esc(visible)}" data-search="${esc(search)}">
    ${libraryRow(index, heading, relatedWriting(pieces))}
  </li>`;
}

function otherBooks() {
  return `<section class="library-group" id="further-along-the-shelf" data-category="Literature">
    <div class="library-group-title"><span class="eyebrow">03 / Other reads</span><h2>Further along the shelf.</h2><p>Other books I’ve read and those I hope to pick up soon.</p></div>
    <ul class="influence-list">${otherReads.map(bookRow).join('')}</ul>
  </section>`;
}

function spines() {
  const names = ['Dante Alighieri', 'Albert Camus', 'Fyodor Dostoevsky', 'Homer', 'Sylvia Plath', 'William Shakespeare'];
  return names.map((name,i) => `<a class="book b${i+1}" href="#${authorAnchor(name)}" aria-label="Open ${name}"><span>${name === 'Dante Alighieri' ? 'DANTE' : name.split(' ').at(-1).toUpperCase()}</span><i aria-hidden="true">◆</i></a>`).join('');
}

function libraryEntry(name,j) {
 const note=libraryNotes[name] || {type:'note',text:'A personal note to come.'};
 const books = readingShelf[name]?.read || [];
 const pieces = books.flatMap(writingFor);
 const searchText=[name,...pieces.map(entry=>entry.title),note.text,note.attribution||'',reflectionSearchText(influenceReflections[name]),shelfSearchText(readingShelf[name])].join(' ').toLowerCase();
 const noteBody = `${authorShelf(name)}<p class="eyebrow">What stayed with me</p>${note.type==='quote'?`<blockquote>“${esc(note.text)}”</blockquote><cite>${external(note.source,esc(note.attribution),'note-source')}</cite>`:`<p class="note-kind">${note.type==='question'?'A question to sit with':'A personal note'}</p><p class="reflection-text">${esc(note.text)}</p>${note.type==='question'?'<p class="reflection-caption">An open reflection prompt.</p>':''}`}${reflectionPanel(influenceReflections[name])}${books.map(title => relatedWriting(writingFor(title), title)).join('')}`;
 return `<li data-name="${esc(name.toLowerCase())}" data-search="${esc(searchText)}">
   ${libraryRow(j, `<span>${esc(name)}</span>`, noteBody, authorAnchor(name))}
 </li>`;
}

export default function libraryPage() {
 return `${pageHead('05','Library','A life between<br><em>the lines.</em>','Books I’ve read, those on the horizon, and the voices that stay with me. Open a name to explore.')}<section class="library-shelf wrap" aria-label="Open an author"><div class="shelf-books">${spines()}<div class="book b7"><span>MYTHOLOGIES</span><i>◆</i></div></div><p>Many worlds. One shelf.</p></section>
 <section class="library-content wrap"><div class="library-tools"><div class="filter-buttons" role="group" aria-label="Filter library">${['All',...library.map(group=>group.category)].map((c,i)=>`<button type="button" data-filter="${c}" aria-pressed="${i===0}">${c}</button>`).join('')}</div><label class="search-box"><span class="sr-only">Search the library</span><input type="search" id="library-search" placeholder="Find an author, book, or passage…" autocomplete="off"><span aria-hidden="true">⌕</span></label></div><p class="sr-only" id="library-status" role="status"></p><div id="library-results">${library.map((group,i)=>`<section class="library-group" data-category="${group.category}"><div class="library-group-title"><span class="eyebrow">0${i+1} / ${group.category}</span><h2>${group.title}</h2><p>${group.description}</p></div><ul class="influence-list">${group.entries.map(libraryEntry).join('')}</ul></section>`).join('')}${otherBooks()}</div><div id="library-empty" class="empty-search" hidden><h2>No matching entries.</h2><p>Try another author, book, or passage.</p><button class="button button-outline" type="button" id="reset-library">Show the whole library</button></div></section>
 <section class="own-margins wrap"><div class="section-head"><div><p class="eyebrow">Akshat Bawa / Original writing</p><h2>From my own margins.</h2></div>${link('/marginalia/fragments/', 'Lines that linger')}</div><div class="fragment-list">${fragments.filter(f => ['choose-your-fire', 'love-and-the-right-decision', 'beyond-the-darkness', 'two-kinds-of-waiting'].includes(f.slug)).map(f => fragmentCard(f, {preview: true})).join('')}</div></section><section class="paper-section"><div class="wrap reading-note"><div><p class="eyebrow">Room in the margins</p><h2>Books leave traces.</h2></div><div><p>A passage can be the beginning. Favourite editions, personal reflections, and the questions that stay will find a place alongside these notes.</p>${link('/marginalia/','Visit the notebook')}</div></div></section>`;
}
