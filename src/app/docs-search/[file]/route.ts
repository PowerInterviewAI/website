import { getDocContent, getDocNavItems, getDocSections } from '@/lib/docs';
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
}

/**
 * The docs search index: every section of every doc as plain text. Fetched when a reader first
 * opens the search, so a doc page does not carry the words of all the others.
 *
 * Regenerated hourly, like the docs, because the installation page names the latest release.
 */
export const revalidate = 3600;

export async function GET() {
  const version = await getLatestVersion();
  const entries: DocSearchEntry[] = getDocNavItems().flatMap(({ slug }) => {
    const sections = getDocSections(applyReleaseTokens(getDocContent(slug) ?? '', version));
    const page = sections.find((section) => section.depth === 1)?.title ?? slug;
    return sections.map((section) => ({
      slug,
      page,
      heading: section.depth === 1 ? null : section.title,
      id: section.depth === 1 ? '' : section.id,
      text: section.text,
    }));
  });

  return Response.json(entries, { headers: { 'X-Robots-Tag': 'noindex' } });
}
