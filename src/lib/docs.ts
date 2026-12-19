import fs from 'node:fs';
import path from 'node:path';

// Canonical grouping and order for every doc surface: the sidebar, the index page, the search
// dialog and the previous/next pager. Previously the index page and sidebar each hardcoded their
// own list and had drifted out of sync - this is the single source of truth for all of them.
//
// Grouped by what the reader came to do. mock-interview sits ahead of live-interview on purpose:
// a reader who has just installed the app can run a practice session tonight, while the
// live-session guide is only useful once a real interview is booked.
const GROUPS = [
  { key: 'start', slugs: ['introduction', 'video-tutorials', 'installation'] },
  { key: 'use', slugs: ['mock-interview', 'live-interview', 'best-practices'] },
  { key: 'reference', slugs: ['how-it-works', 'troubleshooting'] },
] as const;

/** Names a group; its label is `docs.sidebar.groups` in the message catalogue. */
export type DocGroupKey = (typeof GROUPS)[number]['key'];

const ORDER: string[] = GROUPS.flatMap((group) => [...group.slugs]);

const DOCS_DIR = path.join(process.cwd(), 'src/content/docs');

export interface DocListItem {
  slug: string;
  title: string;
  excerpt: string;
}

function bySlugOrder(a: { slug: string }, b: { slug: string }): number {
  const ai = ORDER.indexOf(a.slug);
  const bi = ORDER.indexOf(b.slug);
  return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
}

export function getDocSlugs(): string[] {
  return fs
    .readdirSync(DOCS_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''))
    .sort((a, b) => bySlugOrder({ slug: a }, { slug: b }));
}

export function getDocContent(slug: string): string | null {
  const filePath = path.join(DOCS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, 'utf-8');
}

/**
 * When a doc last changed: the date of the last commit that touched its markdown, worked out at
 * build time in next.config.ts (`DOC_DATES`), or `undefined` when git could not say, in which case
 * the sitemap and the structured data leave the date out rather than guess.
 *
 * Not the file's mtime: a deploy checks the repository out fresh, which stamps every file with the
 * clone time, so every doc claimed to change on every deploy. Not git at request time either: a
 * page regenerated on the server has no repository to ask.
 */
const DOC_DATES: Record<string, string> = (() => {
  try {
    return JSON.parse(process.env.DOC_DATES ?? '{}') as Record<string, string>;
  } catch {
    return {};
  }
})();

export function getDocLastModified(slug: string): Date | undefined {
  const date = DOC_DATES[slug];
  return date ? new Date(date) : undefined;
}

export function getDocTitle(slug: string, raw: string): string {
  const titleMatch = raw.match(/^#\s+(.+)$/m);
  return titleMatch ? titleMatch[1].trim() : slug.replace(/-/g, ' ');
}

// Excerpts render as plain text on the index cards, so the markdown has to come
// off them first - best-practices.md opens with a blockquote and was printing a
// literal `> **Be Careful:** > >` onto its card.
function stripMarkdown(text: string): string {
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

function getDocExcerpt(raw: string, title: string, titleMatched: boolean): string {
  const blocks = raw
    .split(/\r?\n\r?\n/)
    // Strip before collapsing newlines - the blockquote rule is per-line, and
    // a `>` on every line of a quote block survives a flatten-first order.
    .map((b) => stripMarkdown(b))
    .filter(
      (b) => b && !/^#{1,6}\s/.test(b) && !/^!\[/.test(b) && !/^\|/.test(b) && !/^---/.test(b)
    );

  let excerpt: string;
  if (titleMatched) {
    const idx = blocks.findIndex((b) => b.includes(title));
    excerpt = blocks[idx + 1] || blocks[0] || '';
  } else {
    excerpt = blocks[0] || '';
  }
  return excerpt.length > 220 ? `${excerpt.slice(0, 217).trim()}...` : excerpt;
}

/**
 * Meta description for a doc page: its opening paragraph, as plain text,
 * trimmed to a length Google will actually show.
 *
 * Doc pages used to describe themselves as `Documentation: ${title}` - 27 to 39
 * characters of nothing, identical in shape across all seven pages, which is a
 * snippet Google will discard in favour of scraping the page itself.
 */
export function getDocDescription(slug: string): string {
  const raw = getDocContent(slug);
  if (!raw) return 'Power Interview AI documentation.';

  const titleMatch = raw.match(/^#\s+(.+)$/m);
  const excerpt = getDocExcerpt(raw, getDocTitle(slug, raw), Boolean(titleMatch));
  if (!excerpt) return 'Power Interview AI documentation.';

  if (excerpt.length <= 160) return excerpt;
  // Cut on a word boundary so the snippet doesn't end mid-word.
  const cut = excerpt.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(' ')).trim()}...`;
}

export function getAllDocs(): DocListItem[] {
  return getDocSlugs().map((slug) => {
    const raw = getDocContent(slug) ?? '';
    const titleMatch = raw.match(/^#\s+(.+)$/m);
    const title = getDocTitle(slug, raw);
    return { slug, title, excerpt: getDocExcerpt(raw, title, Boolean(titleMatch)) };
  });
}

// Sidebar nav titles are slug-derived (not the doc's H1), matching the
// original DocsSidebar behavior - this can differ from getAllDocs()'s
// H1-extracted titles shown on the index page.
export function getDocNavItems(): { slug: string; title: string }[] {
  return getDocSlugs().map((slug) => ({ slug, title: slug.replace(/-/g, ' ') }));
}

/** `items` under their group. A doc missing from GROUPS lands in the last one, so it still shows. */
export function groupDocs<T extends { slug: string }>(
  items: T[]
): { key: DocGroupKey; docs: T[] }[] {
  return GROUPS.map((group, index) => ({
    key: group.key,
    docs: items.filter(
      (item) =>
        (group.slugs as readonly string[]).includes(item.slug) ||
        (index === GROUPS.length - 1 && !ORDER.includes(item.slug))
    ),
  }));
}

export const getDocNavGroups = () => groupDocs(getDocNavItems());

/** Heading text to a URL-friendly id. Letters of any script survive, so a Japanese heading has one. */
const slugifyHeading = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}_\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');

/** Hands out heading ids in document order, numbering a repeat so no two share one. */
export function createHeadingIds(): (text: string) => string {
  const seen = new Map<string, number>();
  return (text) => {
    const base = slugifyHeading(text) || 'section';
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };
}

export interface DocSection {
  /** 1 for the page title and the text under it, then 2 and 3. Deeper headings stay in the text. */
  depth: 1 | 2 | 3;
  id: string;
  title: string;
  /** The section's own prose as plain text, without its subsections. */
  text: string;
}

/**
 * A doc cut at its headings. The table of contents and the search index both come from here, and
 * the ids match the rendered page's because both sides number them with `createHeadingIds`.
 */
export function getDocSections(raw: string): DocSection[] {
  const nextId = createHeadingIds();
  // Fenced code keeps its characters; only the prose around it is markdown to strip.
  const sections: (Omit<DocSection, 'text'> & { runs: { code: boolean; text: string }[] })[] = [];
  const add = (code: boolean, line: string) => {
    const runs = sections.at(-1)?.runs;
    const last = runs?.at(-1);
    if (last?.code === code) last.text += `\n${line}`;
    else runs?.push({ code, text: line });
  };
  let inFence = false;

  for (const line of raw.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    const match = inFence ? null : /^(#{1,6})\s+(.+?)\s*$/.exec(line);
    if (match) {
      const title = stripMarkdown(match[2]);
      const id = nextId(title);
      const depth = match[1].length;
      if (depth === 1 || depth === 2 || depth === 3) {
        sections.push({ depth, id, title, runs: [] });
        continue;
      }
      add(false, title);
      continue;
    }
    if (inFence) {
      add(true, line);
      continue;
    }
    // Table rules and horizontal rules are layout, not words anyone searches for.
    if (/^\s*\|?[\s:|-]+\|?\s*$/.test(line)) continue;
    add(false, line.replace(/\|/g, ' '));
  }

  return sections.map(({ runs, ...section }) => ({
    ...section,
    text: runs
      .map(({ code, text }) => (code ? text.replace(/\s+/g, ' ').trim() : stripMarkdown(text)))
      .filter(Boolean)
      .join(' '),
  }));
}

// The troubleshooting entries readers look for first, shown on the docs index. Ids rather than
// text, so the link and its label always come from the page itself.
const POPULAR_PROBLEMS = [
  'no-transcription-appearing-at-all',
  'only-your-voice-is-being-transcribed-not-the-interviewers',
  'no-reply-suggestions-are-generated',
  'screen-recording-stops-working-after-updating-the-app-on-macos',
  'the-app-does-not-launch-after-installation',
  'hotkeys-are-not-working',
];

/** Throws at build time when an entry was renamed, rather than shipping a link to nowhere. */
export function getPopularProblems(): { slug: string; id: string; title: string }[] {
  const slug = 'troubleshooting';
  const sections = getDocSections(getDocContent(slug) ?? '');
  return POPULAR_PROBLEMS.map((id) => {
    const section = sections.find((s) => s.id === id);
    if (!section) throw new Error(`docs: no heading #${id} in ${slug}.md`);
    return { slug, id, title: section.title };
  });
}

export interface DocNeighbours {
  previous: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
}

/**
 * The doc before and after `slug` in ORDER, for the pager at the foot of a doc
 * page. Ends of the list return null rather than wrapping - a "next" that
 * loops back to the introduction reads like a bug to a reader working through
 * the set in order.
 */
export function getDocNeighbours(slug: string): DocNeighbours {
  const items = getDocNavItems();
  const index = items.findIndex((item) => item.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: items[index - 1] ?? null,
    next: items[index + 1] ?? null,
  };
}

export interface DocMedia {
  /** Site path, as written in the markdown. */
  src: string;
  /** The alt text, which the page also shows as the figure's caption. */
  alt: string;
  /**
   * What the reader is told about it: the paragraph just above it in the same section, as plain
   * text, without a trailing length such as "(2 minutes)". Falls back to the alt text.
   */
  description: string;
}

const MEDIA_PATTERN = /!\[([^\]]*)\]\((\/[^)\s]+)(?:\s+"[^"]*")?\)/g;

/**
 * The images and videos a doc embeds, in page order, read from its markdown (`![alt](src)`,
 * outside code blocks). The sitemap's image and video entries and the page's VideoObject blocks
 * come from here, so they list exactly what the page renders. External URLs are left out.
 */
export function getDocMedia(slug: string): { images: DocMedia[]; videos: DocMedia[] } {
  const images: DocMedia[] = [];
  const videos: DocMedia[] = [];
  const seen = new Set<string>();
  let fence: string | null = null;
  // The last paragraph line in the current section; a heading starts a new section.
  let paragraph = '';

  for (const line of (getDocContent(slug) ?? '').split(/\r?\n/)) {
    const marker = line.trim().match(/^(```|~~~)/)?.[1];
    if (marker && (fence === null || fence === marker)) {
      fence = fence === null ? marker : null;
      continue;
    }
    if (fence !== null) continue;

    if (/^#{1,6}\s/.test(line)) {
      paragraph = '';
      continue;
    }
    const media = [...line.matchAll(MEDIA_PATTERN)];
    if (media.length === 0) {
      const text = stripMarkdown(line);
      if (text && !/^([-*_])\1{2,}$/.test(line.trim())) paragraph = text;
      continue;
    }
    const description = paragraph.replace(/\s*\(\d+ minutes?\)$/, '');
    for (const [, rawAlt, src] of media) {
      if (seen.has(src)) continue;
      seen.add(src);
      const alt = rawAlt.trim();
      (src.endsWith('.mp4') ? videos : images).push({ src, alt, description: description || alt });
    }
  }
  return { images, videos };
}
