import { Download, ExternalLink } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { JsonLd } from '@/components/JsonLd';
import { CodeBlock } from '@/components/docs/CodeBlock';
import { DocsBreadcrumb } from '@/components/docs/DocsBreadcrumb';
import { DocsHelp } from '@/components/docs/DocsHelp';
import { DocsLayout } from '@/components/docs/DocsLayout';
import { DocsPager } from '@/components/docs/DocsPager';
import { DocsToc, DocsTocInline } from '@/components/docs/DocsToc';
import { MarkdownImage } from '@/components/docs/MarkdownImage';
import { TUTORIALS } from '@/components/sections/hero/constants';
import { ROUTES, docPath } from '@/config/routes';
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, type Locale, localizePath } from '@/i18n/config';
import { format } from '@/i18n/format';
import { getMessages } from '@/i18n/messages';
import { getLocale } from '@/i18n/server';
import {
  createHeadingIds,
  getDocContent,
  getDocDescription,
  getDocLastModified,
  getDocLocale,
  getDocLocales,
  getDocMedia,
  getDocNavGroups,
  getDocNeighbours,
  getDocSections,
  getDocSlugs,
  getDocTitle,
  splitHeadingId,
} from '@/lib/docs';
import { buildBreadcrumbJsonLd, buildDocArticleJsonLd, buildVideoJsonLd } from '@/lib/jsonLd';
import { getMediaSize, getVideoPoster } from '@/lib/media';
import { buildMetadata } from '@/lib/metadata';
import { applyReleaseTokens, getLatestVersion } from '@/lib/release';

interface DocPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return getDocSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: DocPageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = await getLocale({ params: Promise.resolve({ locale: localeParam }) });
  const raw = getDocContent(slug, locale);
  if (!raw) {
    return buildMetadata({
      title: 'Not Found',
      description: 'No documentation found for this page.',
      path: docPath(slug),
      translated: false,
      noindex: true,
    });
  }
  // A translated doc is its own page with hreflang to the languages it exists in; an untranslated
  // one shows the English text and canonicalises to the English URL.
  const translated = getDocLocale(slug, locale) === locale;
  return buildMetadata({
    title: getDocTitle(slug, raw),
    description: getDocDescription(slug, locale),
    path: docPath(slug),
    locale,
    translated,
    locales: getDocLocales(slug, LOCALES),
  });
}

// The slices of the markdown and HTML trees read here: enough to take a heading's text and to tell
// an image-only paragraph from a real one.
interface MarkdownNode {
  type: string;
  tagName?: string;
  value?: string;
  children?: MarkdownNode[];
  data?: { hProperties?: Record<string, unknown> };
}

const nodeText = (node: MarkdownNode): string =>
  node.value ?? (node.children ?? []).map(nodeText).join('');

/**
 * Gives every heading its id on the parsed document, before rendering: from its whole text (a
 * heading holding inline code used to get the id "object-object"), and numbered in document order,
 * the same ids `getDocSections` puts in the table of contents and the search index. A translated
 * heading's trailing `{#id}` gives the id and is taken off the text the reader sees.
 */
const lastText = (node: MarkdownNode): MarkdownNode | undefined => {
  if (node.type === 'text') return node;
  const children = node.children ?? [];
  for (let i = children.length - 1; i >= 0; i -= 1) {
    const found = lastText(children[i]);
    if (found) return found;
  }
  return undefined;
};

const remarkHeadingIds = () => (tree: MarkdownNode) => {
  const nextId = createHeadingIds();
  for (const node of tree.children ?? []) {
    if (node.type !== 'heading') continue;
    const id = nextId(nodeText(node));
    const tail = lastText(node);
    if (tail?.value) tail.value = splitHeadingId(tail.value).text;
    node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id } };
  }
};

/**
 * A link inside the markdown, in the reader's language: `/docs/live-interview#hotkeys` becomes
 * `/ru/docs/live-interview#hotkeys` on a Russian page. Files (`/media/...`, a sample `.docx`) and
 * other sites are left alone.
 */
const localizeHref = (href: string | undefined, locale: Locale): string | undefined => {
  if (!href || locale === DEFAULT_LOCALE || !href.startsWith('/') || href.startsWith('//'))
    return href;
  const pathname = href.split(/[?#]/)[0];
  if (pathname.startsWith('/media/') || /\.[a-z0-9]+$/i.test(pathname)) return href;
  return localizePath(locale, href);
};

const heading =
  (Tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6', linkLabel: string) =>
  ({ id, children }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <Tag id={id} className="group relative">
      {children}
      {Tag !== 'h1' && (
        <a
          href={`#${id}`}
          className="ml-2 text-primary no-underline opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-60"
          aria-label={linkLabel}
        >
          #
        </a>
      )}
    </Tag>
  );

// Inline code that names keys (`Ctrl+Shift+Q`, `⌃⌥M`) is set as a key to press, not as code.
const KEY_COMBO = /^(?:(?:Ctrl|Control|Alt|Shift|Cmd|Win)\b|[⌃⌥⌘⇧])/;

// Downloadable sample assets linked from the docs (the exported DOCX report).
// A bare link to a binary gives no hint that clicking it starts a download.
const DOWNLOAD_EXTENSIONS = ['.docx', '.pdf', '.zip', '.md'];

const buildMarkdownComponents = (linkLabel: string, locale: Locale) => ({
  h1: heading('h1', linkLabel),
  h2: heading('h2', linkLabel),
  h3: heading('h3', linkLabel),
  h4: heading('h4', linkLabel),
  h5: heading('h5', linkLabel),
  h6: heading('h6', linkLabel),
  // The headings already separate the sections; a rule above each one says it twice.
  hr: () => null,
  pre: ({ children }: React.HTMLAttributes<HTMLPreElement>) => <CodeBlock>{children}</CodeBlock>,
  code: ({ className, children }: React.HTMLAttributes<HTMLElement>) =>
    !className && KEY_COMBO.test(String(children)) ? (
      <kbd>{children}</kbd>
    ) : (
      <code className={className}>{children}</code>
    ),
  table: ({ children }: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="my-4 w-full overflow-x-auto">
      {/* Focusable, so a wide one can be scrolled with the arrow keys: `.markdown-body` makes the
          table its own scroll container. */}
      <table tabIndex={0} className="w-full border-collapse text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead className="bg-muted text-foreground">{children}</thead>
  ),
  tbody: ({ children }: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <tbody className="divide-y divide-border">{children}</tbody>
  ),
  tr: ({ children }: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr className="even:bg-muted/40">{children}</tr>
  ),
  th: ({ children }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th className="border border-border px-3 py-2 text-left font-semibold text-foreground">
      {children}
    </th>
  ),
  td: ({ children }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td className="border border-border px-3 py-2 text-foreground">{children}</td>
  ),
  // A standalone markdown image parses as a paragraph containing an image, and
  // MarkdownImage renders a <figure> - which is invalid inside <p> and throws a
  // hydration error. Drop the paragraph when an image is all it holds; keep it
  // when there's real prose alongside.
  p: ({ children, node }: React.HTMLAttributes<HTMLParagraphElement> & { node?: MarkdownNode }) => {
    const significant = (node?.children ?? []).filter(
      (child) => child.type !== 'text' || (child.value ?? '').trim() !== ''
    );
    const imageOnly =
      significant.length === 1 &&
      significant[0].type === 'element' &&
      significant[0].tagName === 'img';

    return imageOnly ? <>{children}</> : <p>{children}</p>;
  },
  a: ({ href, children }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const external = Boolean(href && /^https?:\/\//.test(href));
    const download = Boolean(
      href && DOWNLOAD_EXTENSIONS.some((extension) => href.toLowerCase().endsWith(extension))
    );

    return (
      <a
        href={localizeHref(href, locale)}
        download={download || undefined}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="inline-flex items-center gap-1"
      >
        {children}
        {download && <Download className="size-3.5 shrink-0" aria-hidden="true" />}
        {external && <ExternalLink className="size-3 shrink-0 opacity-60" aria-hidden="true" />}
      </a>
    );
  },
  // Markdown can't carry width/height, so they're resolved from the file on
  // disk here (server side) and handed to the client component - without them
  // every screenshot reflows the prose below it as it decodes.
  img: ({ src, alt }: React.ImgHTMLAttributes<HTMLImageElement>) => {
    const source = typeof src === 'string' ? src : undefined;
    const size = source ? getMediaSize(source) : null;
    return (
      <MarkdownImage
        src={source}
        alt={alt}
        width={size?.width}
        height={size?.height}
        poster={source ? getVideoPoster(source) : undefined}
      />
    );
  },
});

export default async function DocPage({ params }: DocPageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = await getLocale({ params: Promise.resolve({ locale: localeParam }) });
  const t = getMessages(locale).docs;
  const content = getDocContent(slug, locale);
  const groups = getDocNavGroups(locale);
  // The language the text is in: the reader's, or English when this doc has no translation yet.
  const docLocale = getDocLocale(slug, locale);
  const englishOnly = docLocale !== locale;

  if (!content) {
    notFound();
  }

  // Docs are static markdown but the download links can't be - a pinned version
  // 404s the day the next release ships. See src/lib/release.ts.
  const rendered = applyReleaseTokens(content, await getLatestVersion());

  const { previous, next } = getDocNeighbours(slug, locale);
  const title = getDocTitle(slug, content);
  const updated = getDocLastModified(slug, locale);
  const toc = getDocSections(rendered).flatMap(({ id, title: name, depth }) =>
    depth === 1 ? [] : [{ id, title: name, depth }]
  );
  const crumbs = t.breadcrumb;

  return (
    <DocsLayout
      groups={groups}
      englishOnly={englishOnly}
      toc={toc.length > 1 ? <DocsToc items={toc} /> : undefined}
    >
      {/* Mirrors the visible DocsBreadcrumb trail. */}
      <JsonLd
        data={buildBreadcrumbJsonLd(
          [
            { name: crumbs.home, path: ROUTES.home },
            { name: crumbs.documentation, path: ROUTES.docs },
            { name: title },
          ],
          locale
        )}
      />
      <JsonLd
        data={buildDocArticleJsonLd({
          title,
          description: getDocDescription(slug, locale),
          path: localizePath(docLocale, docPath(slug)),
          inLanguage: LOCALE_META[docLocale].htmlLang,
          dateModified: updated,
        })}
      />
      {/* One VideoObject per clip the page embeds, named by its caption. */}
      {getDocMedia(slug, locale).videos.map(({ src, alt, description }) => {
        const poster = getVideoPoster(src);
        const video =
          poster &&
          buildVideoJsonLd({
            src,
            poster,
            name: alt,
            description,
            inLanguage: TUTORIALS.find((tutorial) => tutorial.src === src)?.lang ?? 'en',
          });
        return video ? <JsonLd key={src} data={video} /> : null;
      })}
      <div className="mx-auto max-w-3xl">
        <DocsBreadcrumb current={title} />
        {toc.length > 1 && <DocsTocInline items={toc} className="xl:hidden" />}

        {/* An untranslated doc says its body is English, so a /ru page's English text isn't read
            (or spoken) as Russian. */}
        <article className="markdown-body" lang={englishOnly ? 'en' : undefined}>
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkHeadingIds]}
            components={buildMarkdownComponents(t.linkToSection, locale)}
          >
            {rendered}
          </ReactMarkdown>
        </article>

        {updated && (
          <p className="mt-10 text-sm text-muted-foreground">
            {format(t.help.updated, {
              date: new Intl.DateTimeFormat(locale, {
                dateStyle: 'medium',
                timeZone: 'UTC',
              }).format(updated),
            })}
          </p>
        )}
        <DocsHelp copy={t.help} />
        <DocsPager previous={previous} next={next} />
      </div>
    </DocsLayout>
  );
}
