/**
 * How doc headings get their ids, and markdown becomes plain text. No imports, on purpose:
 * src/lib/docs.ts uses it for the pages, the table of contents and the search index, and
 * scripts/docs-translations.mjs runs it directly in Node to give translated headings the English
 * ids, so the two can never compute an id differently.
 */

const HEADING_ID = /\s*\{#([\p{L}\p{N}\p{M}_-]+)\}\s*$/u;

/** A heading's text and its explicit `{#id}`, if it ends with one: `Titel {#title}`. */
export function splitHeadingId(text: string): { text: string; id?: string } {
  const match = HEADING_ID.exec(text);
  return match ? { text: text.slice(0, match.index), id: match[1] } : { text };
}

// Excerpts render as plain text on the index cards, so the markdown has to come
// off them first - best-practices.md opens with a blockquote and was printing a
// literal `> **Be Careful:** > >` onto its card.
export function stripMarkdown(text: string): string {
  // Inline code is set aside first: what is in it is literal, not markup.
  const code: string[] = [];
  return (
    text
      .replace(/`([^`]*)`/g, (_, literal: string) => `\uE000${code.push(literal) - 1}\uE000`)
      .replace(/^\s*>\s?/gm, '') // blockquote markers
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // images
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // links keep their text
      .replace(/\*\*(.*?)\*\*/g, '$1') // bold
      .replace(/\*(.*?)\*/g, '$1') // italic
      // Underscores only around whole words, as in markdown: `t.me/power_interview_ai` keeps its own.
      .replace(/(?<![\p{L}\p{N}_])(__?)(?=\S)(.*?\S)\1(?![\p{L}\p{N}_])/gu, '$2')
      .replace(/\uE000(\d+)\uE000/g, (_, index: string) => code[Number(index)])
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/** Heading text to a URL-friendly id. Letters of any script survive, so a Japanese heading has one. */
const slugifyHeading = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}_\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');

/**
 * Hands out heading ids in document order, numbering a repeat so no two share one. A heading
 * ending in `{#id}` (every heading of a translation) takes that id as it is.
 */
export function createHeadingIds(): (text: string) => string {
  const seen = new Map<string, number>();
  return (raw) => {
    const { text, id } = splitHeadingId(raw);
    if (id) {
      seen.set(id, (seen.get(id) ?? 0) + 1);
      return id;
    }
    const base = slugifyHeading(text) || 'section';
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };
}
