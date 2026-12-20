import { compareText } from '../utils/sort.mjs';

// Reading history and plans supplied by Akshat. Empty groups are not displayed.
// The current book is shown only for its author; the Now page remains the overview.
export const readingShelf = {
  'Dante Alighieri': {
    read: ['The Divine Comedy'],
    horizon: ['The Banquet', 'On Monarchy'],
  },
  'Franz Kafka': {
    read: ['The Metamorphosis', 'Before the Law'],
    horizon: ['The Trial'],
  },
  'Fyodor Dostoevsky': {
    read: ['White Nights', 'Notes from Underground', 'Bobok'],
    current: ['The Brothers Karamazov'],
    horizon: ['The Idiot', 'Crime and Punishment'],
  },
  'George R. R. Martin': {
    collection: 'A Song of Ice and Fire',
    read: ['A Game of Thrones', 'A Clash of Kings', 'A Storm of Swords', 'A Feast for Crows', 'A Dance with Dragons'],
  },
  'Homer': {
    read: ['The Iliad'],
    horizon: ['The Odyssey'],
  },
  'Leo Tolstoy': {
    read: ['The Death of Ivan Ilyich'],
    horizon: ['Anna Karenina', 'War and Peace'],
  },
  'Miguel de Cervantes': {
    read: ['Don Quixote'],
    horizon: ['The Trials of Persiles and Sigismunda'],
  },
  'Oscar Wilde': {
    read: ["Lady Windermere’s Fan"],
    horizon: ['The Picture of Dorian Gray', 'The Canterville Ghost'],
  },
  'Sylvia Plath': {
    read: ['The Bell Jar'],
    horizon: ['Ariel'],
  },
  'William Shakespeare': {
    read: ['Julius Caesar'],
    horizon: ['Hamlet', 'Macbeth', 'Romeo and Juliet', 'A Midsummer Night’s Dream'],
  },
};

for (const shelf of Object.values(readingShelf)) {
  // George R. R. Martin's linked series stays in publication order.
  if (shelf.collection === 'A Song of Ice and Fire') continue;
  for (const group of ['read', 'current', 'horizon']) shelf[group]?.sort(compareText);
}

export const authorAnchor = name => name.toLowerCase().normalize('NFKD').replaceAll('ø', 'o')
  .replace(/\p{Mark}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const shelfSearchText = shelf => shelf
  ? [shelf.collection || '', ...(shelf.read || []), ...(shelf.current || []), ...(shelf.horizon || [])].join(' ')
  : '';

// Individual titles without author reading shelves, including works cited in Philosophy.
export const bookStatus = { read: 'Read', horizon: 'On the horizon' };
export const otherReads = [
  { id: '1984', title: '1984', author: 'George Orwell', status: 'read' },
  { id: 'a-good-girls-guide-to-murder', title: 'A Good Girl’s Guide to Murder', author: 'Holly Jackson', status: 'horizon' },
  { id: 'and-then-there-were-none', title: 'And Then There Were None', author: 'Agatha Christie', status: 'read' },
  { id: 'dhammapada', title: 'Dhammapada', author: 'Sayings of the Buddha', status: 'horizon', category: 'Philosophy' },
  { id: 'meditations', title: 'Meditations', author: 'Marcus Aurelius', status: 'read', category: 'Philosophy' },
  { id: 'pride-and-prejudice', title: 'Pride and Prejudice', author: 'Jane Austen', status: 'read' },
  { id: 'the-alchemist', title: 'The Alchemist', author: 'Paulo Coelho', status: 'read' },
  { id: 'the-apology-of-socrates', title: 'The Apology of Socrates', author: 'Plato', status: 'horizon', category: 'Philosophy' },
  { id: 'the-great-gatsby', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', status: 'horizon' },
  { id: 'the-invisible-man', title: 'The Invisible Man', author: 'H. G. Wells', status: 'read' },
  { id: 'the-silent-patient', title: 'The Silent Patient', author: 'Alex Michaelides', status: 'read' },
  { id: 'thus-spoke-zarathustra', title: 'Thus Spoke Zarathustra', author: 'Friedrich Nietzsche', status: 'read', category: 'Philosophy' },
  { id: 'to-kill-a-mockingbird', title: 'To Kill a Mockingbird', author: 'Harper Lee', status: 'horizon' },
].sort((a, b) => compareText(a.title, b.title));
