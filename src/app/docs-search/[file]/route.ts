import { LOCALES, type Locale } from '@/i18n/config';
import { getDocContent, getDocLocale, getDocNavItems, getDocSections } from '@/lib/docs';
import { applyReleaseTokens, getLatestVersion } from '@/lib/release';

/** One searchable section of a doc, as the search dialog (DocsSearch) reads it. */
export interface DocSearchEntry {
  slug: string;
  /** The page's title. */
  page: string;
  /** The section's heading, or null for the text under the page title. */
  heading: string | null;
  id: string;
  text: string;
  /** The language of `page`, `heading` and `text`: English for a doc not translated yet. */
  lang: Locale;
}

/**
 * The docs search index for one language, at `/docs-search/<locale>.json`: every section of every
 * doc as plain text, in that language where the doc is translated and in English where it is not.
 * Fetched when a reader first opens the search, so a doc page does not carry the words of all the
 * others. The file name keeps its `.json` so the locale proxy (src/proxy.ts) leaves it alone.
 *
 * Regenerated hourly, like the docs, because the installation page names the latest release.
 */
export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ file: `${locale}.json` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const locale = LOCALES.find((candidate) => file === `${candidate}.json`);
  if (!locale) return new Response('Not found', { status: 404 });

  const version = await getLatestVersion();
  const entries: DocSearchEntry[] = getDocNavItems(locale).flatMap(({ slug }) => {
    const sections = getDocSections(applyReleaseTokens(getDocContent(slug, locale) ?? '', version));
    const page = sections.find((section) => section.depth === 1)?.title ?? slug;
    const lang = getDocLocale(slug, locale);
    return sections.map((section) => ({
      slug,
      page,
      heading: section.depth === 1 ? null : section.title,
      id: section.depth === 1 ? '' : section.id,
      text: section.text,
      lang,
    }));
  });

  return Response.json(entries, { headers: { 'X-Robots-Tag': 'noindex' } });
}
