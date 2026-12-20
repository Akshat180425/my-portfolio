import { readingShelf } from './reading-shelf.mjs';
import { sectionPath } from './prose.mjs';

// The Library is the single source of the book on Now.
const shelf = Object.entries(readingShelf).find(([, books]) => books.current?.length);
export const currentBook = shelf && { author: shelf[0], title: shelf[1].current[0] };
export const updated = '2026-12-18';

// Newest first for items published together. Include only meaningful additions.
export const additions = [
  { date: '2026-12-20', section: 'Essays', title: 'Yours, in Thought', href: sectionPath('essays') },
  { date: '2026-12-20', section: 'Letters', title: 'Letters to No One', href: sectionPath('letters') },
  { date: '2026-12-20', section: 'Library', title: 'Further along the shelf', href: '/library/#further-along-the-shelf' },
].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

export function displayDate(date, includeDay = true) {
  return new Date(date).toLocaleDateString('en-GB', {
    timeZone: 'UTC', day: includeDay ? 'numeric' : undefined, month: includeDay ? 'short' : 'long', year: 'numeric',
  });
}
