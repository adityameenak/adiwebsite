import entries from 'virtual:writing';

/** Everything on /writing, newest first. Drafts are only present in local development. */
export const allWriting = entries;
export const publishedWriting = entries.filter((e) => !e.draft);

/** An article with its own page, or undefined. Entries with a `link` go straight to a file. */
export const findArticle = (slug) => entries.find((e) => e.slug === slug && e.load);

/** "2026-11-05" → "Nov 5, 2026"; "2026-11" → "Nov 2026". */
export function formatDate(date) {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day || 1).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: day ? 'numeric' : undefined });
}
