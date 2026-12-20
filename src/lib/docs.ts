import fs from 'node:fs';
import path from 'node:path';

import { DEFAULT_LOCALE, type Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { createHeadingIds, splitHeadingId, stripMarkdown } from './headingIds';

export { createHeadingIds, splitHeadingId };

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

/**
 * Where a doc's markdown lives: English at `src/content/docs/<slug>.md`, every other language at
 * `src/content/docs/<locale>/<slug>.md`. A translation keeps the English headings' anchors by
 * ending each heading with `{#english-id}` (see `splitHeadingId`), so a link to
 * `/docs/troubleshooting#hotkeys-are-not-working` lands on the same section in every language.
 */
const docFile = (slug: string, locale: Locale) =>
  locale === DEFAULT_LOCALE
    ? path.join(DOCS_DIR, `${slug}.md`)
    : path.join(DOCS_DIR, locale, `${slug}.md`);

/**
 * Whether `slug` names a doc: a plain slug with an English original. The slug comes from the URL,
 * so without this `/docs/ru%2Fintroduction` would decode to `ru/introduction` and serve a
 * translation at an English URL, and `..` could reach other markdown files.
 */
const isDocSlug = (slug: string): boolean =>
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && fs.existsSync(docFile(slug, DEFAULT_LOCALE));

/** Whether `slug` has its own text in `locale`; English always does when the doc exists. */
export function isDocTranslated(slug: string, locale: Locale): boolean {
  return isDocSlug(slug) && fs.existsSync(docFile(slug, locale));
}

/**
 * The language a doc is shown in under `locale`: that language when it is translated, otherwise
 * English, which the page then marks (`lang="en"`, the English-only notice, an English canonical).
 */
export const getDocLocale = (slug: string, locale: Locale): Locale =>
  isDocTranslated(slug, locale) ? locale : DEFAULT_LOCALE;

/** The locales `slug` is written in, English first: the page's hreflang set and sitemap entries. */
export const getDocLocales = (slug: string, locales: readonly Locale[]): Locale[] =>
  locales.filter((locale) => locale === DEFAULT_LOCALE || isDocTranslated(slug, locale));

/** A doc's markdown in `locale`, or in English when it has no translation; null if no such doc. */
export function getDocContent(slug: string, locale: Locale = DEFAULT_LOCALE): string | null {
  if (!isDocSlug(slug)) return null;
  const filePath = docFile(slug, getDocLocale(slug, locale));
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

/** Keyed `<slug>` for English and `<locale>/<slug>` for a translation, as next.config.ts writes them. */
export function getDocLastModified(
  slug: string,
  locale: Locale = DEFAULT_LOCALE
): Date | undefined {
  const shown = getDocLocale(slug, locale);
  const date = DOC_DATES[shown === DEFAULT_LOCALE ? slug : `${shown}/${slug}`];
  return date ? new Date(date) : undefined;
}

export function getDocTitle(slug: string, raw: string): string {
  const titleMatch = raw.match(/^#\s+(.+)$/m);
  return titleMatch ? splitHeadingId(titleMatch[1]).text.trim() : slug.replace(/-/g, ' ');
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
export function getDocDescription(slug: string, locale: Locale = DEFAULT_LOCALE): string {
  const raw = getDocContent(slug, locale);
  if (!raw) return 'Power Interview AI documentation.';

  const titleMatch = raw.match(/^#\s+(.+)$/m);
  const excerpt = getDocExcerpt(raw, getDocTitle(slug, raw), Boolean(titleMatch));
  if (!excerpt) return 'Power Interview AI documentation.';

  if (excerpt.length <= 160) return excerpt;
  // Cut on a word boundary so the snippet doesn't end mid-word.
  const cut = excerpt.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(' ')).trim()}...`;
}

export function getAllDocs(locale: Locale = DEFAULT_LOCALE): (DocListItem & { locale: Locale })[] {
  return getDocSlugs().map((slug) => {
    const raw = getDocContent(slug, locale) ?? '';
    const titleMatch = raw.match(/^#\s+(.+)$/m);
    const title = getDocTitle(slug, raw);
    return {
      slug,
      title,
      excerpt: getDocExcerpt(raw, title, Boolean(titleMatch)),
      locale: getDocLocale(slug, locale),
    };
  });
}

// Sidebar and pager titles are short labels from the catalogue (`docs.pages`), not the doc's H1,
// which is the longer title the index cards show. A doc missing there falls back to its slug.
export function getDocNavItems(locale: Locale = DEFAULT_LOCALE): { slug: string; title: string }[] {
  const pages: Record<string, string> = getMessages(locale).docs.pages;
  return getDocSlugs().map((slug) => ({ slug, title: pages[slug] ?? slug.replace(/-/g, ' ') }));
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

export const getDocNavGroups = (locale: Locale = DEFAULT_LOCALE) =>
  groupDocs(getDocNavItems(locale));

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
      const plain = stripMarkdown(match[2]);
      const id = nextId(plain);
      const title = splitHeadingId(plain).text;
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
export function getPopularProblems(
  locale: Locale = DEFAULT_LOCALE
): { slug: string; id: string; title: string }[] {
  const slug = 'troubleshooting';
  const sections = getDocSections(getDocContent(slug, locale) ?? '');
  return POPULAR_PROBLEMS.map((id) => {
    const section = sections.find((s) => s.id === id);
    if (!section) throw new Error(`docs: no heading #${id} in ${locale}/${slug}.md`);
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
export function getDocNeighbours(slug: string, locale: Locale = DEFAULT_LOCALE): DocNeighbours {
  const items = getDocNavItems(locale);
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
export function getDocMedia(
  slug: string,
  locale: Locale = DEFAULT_LOCALE
): { images: DocMedia[]; videos: DocMedia[] } {
  const images: DocMedia[] = [];
  const videos: DocMedia[] = [];
  const seen = new Set<string>();
  let fence: string | null = null;
  // The last paragraph line in the current section; a heading starts a new section.
  let paragraph = '';

  for (const line of (getDocContent(slug, locale) ?? '').split(/\r?\n/)) {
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
