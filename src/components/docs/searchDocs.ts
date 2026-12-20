import type { DocSearchEntry } from '@/app/docs-search/[file]/route';

const MAX_RESULTS = 12;
const SNIPPET_LENGTH = 150;

/**
 * The query as lowercase words. `+` separates too, so "ctrl+shift+q" and "ctrl shift q" agree, and
 * the curly quotes phones type become the straight ones the docs are written with.
 */
export const searchTerms = (query: string): string[] => [
  ...new Set(
    query
      .toLowerCase()
      .replace(/[\u2018\u2019\u02bc]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .split(/[\s+]+/)
      .filter(Boolean)
  ),
];

const escape = (value: string): string => value.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

/**
 * A term as a pattern. One letter matches only on its own: the "q" of Ctrl+Shift+Q is a key, and
 * without this every "question" would count as a hit for it.
 */
const pattern = (term: string): string =>
  /^[a-z0-9]$/.test(term) ? `(?<![\\p{L}\\p{N}])${term}(?![\\p{L}\\p{N}])` : escape(term);

/** The terms in a row, as a phrase or a key combination: "ctrl shift q" finds "Ctrl+Shift+Q". */
const phrasePattern = (terms: string[]): RegExp | null =>
  terms.length > 1 ? new RegExp(terms.map(pattern).join('[\\s+]+'), 'iu') : null;

/**
 * Sections containing every term, best first. The terms in a row outrank the same terms scattered,
 * a match in a heading outranks one in the page title, and that outranks one in the prose; ties
 * keep the docs' own order.
 */
export function findInDocs(entries: DocSearchEntry[], terms: string[]): DocSearchEntry[] {
  const matchers = terms.map((term) => ({
    any: new RegExp(pattern(term), 'iu'),
    wordStart: new RegExp(`(?<![\\p{L}\\p{N}])${escape(term)}`, 'iu'),
  }));
  const phrase = phrasePattern(terms);

  const scored: { entry: DocSearchEntry; score: number }[] = [];
  for (const entry of entries) {
    const heading = entry.heading ?? entry.page;
    let score = 0;
    // On the page's title alone, only the page itself is a result, not each of its sections.
    let own = entry.heading === null;
    const everyTerm = matchers.every(({ any, wordStart }) => {
      const inHeading = any.test(heading);
      const inPage = any.test(entry.page);
      const inText = any.test(entry.text);
      if (inHeading) score += wordStart.test(heading) ? 10 : 6;
      if (inPage) score += 2;
      if (inText) score += 1;
      own ||= inHeading || inText;
      return inHeading || inPage || inText;
    });
    if (!everyTerm || !own) continue;
    if (phrase?.test(heading)) score += 20;
    if (phrase?.test(entry.text)) score += 12;
    scored.push({ entry, score });
  }
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_RESULTS)
    .map(({ entry }) => entry);
}

/** The part of `text` around the phrase, or else the first term in it, cut at word boundaries. */
export function snippet(text: string, terms: string[]): string {
  const phraseAt = phrasePattern(terms)?.exec(text)?.index;
  const hits = terms
    .map((term) => new RegExp(pattern(term), 'iu').exec(text)?.index)
    .filter((at): at is number => at !== undefined);
  const first = phraseAt ?? (hits.length > 0 ? Math.min(...hits) : 0);
  // Snap the cuts to a space when one is near, so a word is not split; Japanese and Chinese put
  // none between words, and there the cut stays at the character offset.
  let start = Math.max(0, first - 40);
  if (start > 0) {
    const space = text.indexOf(' ', start);
    if (space !== -1 && space < first) start = space + 1;
  }
  const cut = text.slice(start, start + SNIPPET_LENGTH);
  const atEnd = start + SNIPPET_LENGTH >= text.length;
  const lastSpace = cut.lastIndexOf(' ');
  const body = atEnd || lastSpace < SNIPPET_LENGTH / 2 ? cut : cut.slice(0, lastSpace);
  return `${start > 0 ? '… ' : ''}${body}${atEnd ? '' : ' …'}`;
}

/** Splits `text` at the matches, so they can be marked without injecting HTML. */
export function highlight(text: string, terms: string[]): { text: string; match: boolean }[] {
  if (terms.length === 0) return [{ text, match: false }];
  const longestFirst = [...terms].sort((a, b) => b.length - a.length).map(pattern);
  return text
    .split(new RegExp(`(${longestFirst.join('|')})`, 'giu'))
    .map((part, i) => ({ text: part, match: i % 2 === 1 }))
    .filter((part) => part.text !== '');
}
