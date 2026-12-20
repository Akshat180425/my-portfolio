import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { basePath, origin } from '../src/config/site.mjs';
import { identityEssay, sectionPath, writing, prosePageSize } from '../src/data/prose.mjs';
import { bookStatus, otherReads, readingShelf } from '../src/data/reading-shelf.mjs';
import { esc } from '../src/components/ui.mjs';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const files = [];
function walk(folder) {
  for (const item of fs.readdirSync(folder, { withFileTypes: true })) {
    const filename = path.join(folder, item.name);
    if (item.isDirectory()) walk(filename);
    else if (filename.endsWith('.html')) files.push(filename);
  }
}
walk(root);
let links = 0, socialPages = 0;
const metadata = (html, key) => html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`))?.[1];
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  for (const [, attribute, value] of html.matchAll(/\b(href|src)="([^"]+)"/g)) {
    if (!value.startsWith('/') || value.startsWith('//')) continue;
    assert.ok(!basePath || value.startsWith(`${basePath}/`), `${file}: unprefixed ${value}`);
    const route = decodeURIComponent(value.slice(basePath.length).split(/[?#]/)[0]);
    let target = path.resolve(root, '.' + route);
    assert.ok(target === path.resolve(root) || target.startsWith(path.resolve(root) + path.sep));
    if (fs.statSync(target, { throwIfNoEntry: false })?.isDirectory()) target = path.join(target, 'index.html');
    assert.ok(fs.existsSync(target), `${file}: broken ${attribute} ${value}`);
    links++;
  }
  if (!html.includes('og:title')) continue; // Legacy pagination redirects.
  const relative = path.relative(root, file).replaceAll('\\', '/');
  assert.ok(metadata(html, 'description'), `Missing description: ${relative}`);
  assert.equal(metadata(html, 'og:image'), `${origin}/assets/images/social-preview.png`);
  assert.equal(metadata(html, 'twitter:card'), 'summary_large_image');
  assert.equal(metadata(html, 'twitter:image'), metadata(html, 'og:image'));
  assert.equal(metadata(html, 'og:image:width'), '1200');
  assert.equal(metadata(html, 'og:image:height'), '630');
  assert.ok(metadata(html, 'og:image:alt'));
  if (relative !== '404.html') {
    const route = '/' + relative.replace(/index\.html$/, '');
    assert.equal(metadata(html, 'og:url'), origin + route);
    assert.ok(html.includes(`<link rel="canonical" href="${origin + route}">`));
    socialPages++;
  }
  assert.ok(!html.includes('${esc(revision)}'), 'Unexpanded teaching code template');
}
for (const id of ['convo', 'ledgerly', 'tradescope']) {
  const html = fs.readFileSync(path.join(root, 'projects', id, 'index.html'), 'utf8');
  assert.ok(html.includes('data-demo-gallery'));
  assert.ok((html.match(/data-demo-frame/g) || []).length >= 3);
  assert.ok(!html.includes('data-demo-frame hidden'), 'No-JavaScript frames must remain readable');
}
// Validate each static page before JavaScript replaces the list for search.
const pageAt = route => fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
const shelf = pageAt('/library/');
const hasLink = (html, url) => html.includes(`href="${basePath}${url}"`);
assert.ok(hasLink(pageAt('/now/'), identityEssay.href));
assert.ok(hasLink(pageAt('/marginalia/'), sectionPath('essays')));
assert.ok(shelf.includes('id="further-along-the-shelf"'));
const entries = Object.values(writing).flat();
assert.equal(new Set(otherReads.map(book => book.title)).size, otherReads.length, 'Duplicate shelf title');
assert.equal(new Set(otherReads.map(book => book.id)).size, otherReads.length, 'Duplicate shelf anchor');
for (const book of otherReads) {
  assert.ok(!readingShelf[book.author], 'Use the existing author shelf for ' + book.title);
  const row = shelf.split(`<li id="${book.id}"`)[1]?.split('</li>')[0];
  assert.ok(row?.includes(`class="book-status book-status-${book.status}">${bookStatus[book.status]}</span>`), book.title);
  assert.ok(row.includes(`data-category="${book.category ?? 'Literature'}"`), book.title);
  const tag = row.indexOf('class="book-status ');
  assert.ok(row.indexOf('class="book-byline"') < tag, book.title);
  const related = entries.filter(piece => piece.source?.book === book.title);
  assert.equal(row.includes('<details'), related.length > 0, book.title);
  assert.equal(row.includes('class="influence-plus"'), related.length > 0, book.title);
  if (related.length) assert.ok(tag < row.indexOf('class="influence-plus"'), book.title);
  for (const piece of related) assert.ok(hasLink(row.split('</summary>')[1], piece.href), piece.title);
}
for (const [, anchor] of shelf.matchAll(/class="book b\d+" href="#([^"]+)"/g)) {
  assert.ok(shelf.includes(`id="${anchor}"`), 'Missing author ' + anchor);
}
assert.equal(new Set(entries.map(p => p.href)).size, entries.length);
for (const [kind, pieces] of Object.entries(writing)) {
  const titles = pieces.map(piece => piece.title);
  assert.deepEqual(titles, [...titles].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' })));
  for (let start = 0; start < pieces.length; start += prosePageSize) {
    const indexPath = sectionPath(kind, start / prosePageSize + 1);
    const list = pageAt(indexPath).split('<template')[0];
    assert.ok(list.includes(`data-page-size="${prosePageSize}"`));
    const rows = [...list.matchAll(/class="prose-row" data-entry="([^"]+)"/g)];
    const expected = pieces.slice(start, start + prosePageSize);
    assert.deepEqual(rows.map(row => row[1]), expected.map(p => p.slug));
    for (const piece of expected) assert.equal(piece.back, indexPath);
  }
  for (const [i, p] of pieces.entries()) {
    const html = pageAt(p.href);
    const article = html.match(/<article[^>]*>([\s\S]*?)<\/article>/)?.[1];
    assert.ok(article?.includes(esc(p.title)), p.href);
    assert.ok(html.includes('data-reader') && hasLink(html, p.back));
    if (p.silent) assert.equal(article.trim(), '<h1>Dear O’Brien,</h1>');
    assert.equal(article.includes('class="signature"'), kind === 'letters' && !p.silent);
    if (kind === 'letters' && !p.silent) {
      const notes = p.paragraphs.filter(line => /^(?:P\.)+S\.\s/.test(line));
      const [body, afterSignature] = article.split('class="signature"');
      assert.ok(!body.includes('class="postscript"'), p.href);
      assert.equal(afterSignature.split('class="postscript"').length - 1, notes.length, p.href);
    }
    for (const other of [pieces[i-1], pieces[i+1]].filter(Boolean)) assert.ok(hasLink(html, other.href));
    if (p.source) {
      assert.ok(hasLink(shelf, p.href) && hasLink(html, p.source.href));
      assert.ok(shelf.includes(`id="${p.source.href.split('#')[1]}"`));
    }
  }
}
console.log(`Checked ${files.length} HTML files, ${links} local references, ${entries.length} essays and letters, and sharing metadata for ${socialPages} content pages.`);
