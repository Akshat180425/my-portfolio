import { readingShelf } from './reading-shelf.mjs';

// The Library is the single source of the book on Now.
const shelf = Object.entries(readingShelf).find(([, books]) => books.current?.length);
export const currentBook = shelf && { author: shelf[0], title: shelf[1].current[0] };
export const updated = '2026-12-18';

// Newest first for items published together. Include only meaningful additions.
export const additions = [
  { date: '2026-12-18', section: 'Poetry', title: 'Hijr in Devanagari and Roman script', href: '/marginalia/hijr/' },
  { date: '2026-12-18', section: 'Marginalia', title: 'Beneath the Words · Lost', href: '/marginalia/lost/#beneath-the-words' },
  { date: '2026-12-18', section: 'Now', title: 'A question about identity', href: '/now/#question' },
].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

export function displayDate(date, includeDay = true) {
  return new Date(date).toLocaleDateString('en-GB', {
    timeZone: 'UTC', day: includeDay ? 'numeric' : undefined, month: includeDay ? 'short' : 'long', year: 'numeric',
  });
}
