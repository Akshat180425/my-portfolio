import { readFileSync, readdirSync } from 'node:fs';
import { collectionPath } from './fragments.mjs';
import { authorAnchor, otherReads, readingShelf } from './reading-shelf.mjs';
import { compareBy } from '../utils/sort.mjs';

// Only listed files are published. Titles determine their reading order.
const published = {
  essays: [
    'how-much-did-i-choose', 'things-we-call-fate', 'forgiveness',
    'shared-silence', 'rehearsed-conversations', 'difficult-to-know',
    'convenient-statistic', 'being-busy', 'ambition-vs-insecurity',
    'practical-overthinking', 'who-i-once-needed-to-be',
  ],
  letters: [
    'dear-kafka', 'dear-dreamer', 'dear-nastenka', 'dear-obrien', 'dear-santiago',
    'dear-esther', 'man-i-am-afraid-of-becoming', 'person-i-once-needed-to-be',
    'version-i-knew-briefly', 'god-i-occasionally-disagree-with', 'silence-we-broke',
    'dying-hope', 'stranded-pages', 'dear-certainty', 'to-perfection',
  ],
};

// Both essays and letters can be connected to a book by slug.
const bookBySlug = {
  'dear-kafka': 'Before the Law',
  'dear-dreamer': 'White Nights',
  'dear-nastenka': 'White Nights',
  'dear-obrien': '1984',
  'dear-santiago': 'The Alchemist',
  'dear-esther': 'The Bell Jar',
};

export const root = 'yours-in-thought';
export const prosePageSize = 12;
export const sectionPath = (kind, page = 1) => collectionPath(kind === 'essays' ? root : root + '/letters', page);
export const sections = { essays: 'Essays', letters: 'Letters to No One' };

function sourceBook(book) {
  if (!book) return null;
  const author = Object.keys(readingShelf).find(name => readingShelf[name].read?.includes(book));
  const other = otherReads.find(item => item.title === book);
  if (!author && !other) throw new Error('Missing book in Library: ' + book);
  return { book, author: author ?? other.author, href: '/library/#' + (author ? authorAnchor(author) : other.id) };
}

function loadSection(kind) {
  const folder = new URL(`../../content/${root}/${kind}/`, import.meta.url);
  const names = published[kind];
  const files = readdirSync(folder).filter(f => f.endsWith('.md'));
  if (new Set(names).size !== names.length || files.length !== names.length ||
      names.some(name => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name))) {
    throw new Error('Check files and published slugs for ' + kind);
  }
  const entries = names.map(slug => {
    const file = readFileSync(new URL(slug + '.md', folder), 'utf8').trim().replaceAll('\r\n', '\n');
    const [heading, ...paragraphs] = file.split(/\n\s*\n/);
    const silent = slug === 'dear-obrien';
    if (!/^# [^\n]+$/.test(heading) || (silent ? paragraphs.join('') !== 'Dear O’Brien,' : !paragraphs.length)) {
      throw new Error('Check title or body for ' + slug);
    }
    const source = sourceBook(bookBySlug[slug]);
    const title = heading.slice(2);
    return {
      kind, slug, title, paragraphs, silent, source,
      href: `/marginalia/${root}/${slug}/`,
      search: [title, ...paragraphs, source?.book, source?.author].filter(Boolean).join(' '),
    };
  });
  return entries.sort(compareBy('title')).map((entry, i) => ({
    ...entry, back: sectionPath(kind, 1 + Math.floor(i / prosePageSize)),
  }));
}

export const writing = { essays: loadSection('essays'), letters: loadSection('letters') };
export const identityEssay = writing.essays.find(entry => entry.slug === 'who-i-once-needed-to-be');
export const writingFor = title => [...writing.letters, ...writing.essays].filter(entry => entry.source?.book === title);
