/**
 * JSON-LD blocks, one per thing they describe.
 *
 * These used to all live in the root layout, which meant every route - /privacy,
 * /terms, every docs page - claimed to be a SoftwareApplication AND an FAQPage.
 * Structured data is supposed to describe the page it is on, so each block is
 * now mounted only where its content actually is:
 *
 *   Organization         root layout (site-wide identity, correct everywhere)
 *   SoftwareApplication  the home page, which is the page about the app
 *   FAQPage              /faq, the page that renders the full question list
 *
 * Everything asserted here must be true of the page it sits on and visible to a
 * reader of that page. Markup that contradicts the page - invented ratings,
 * prices that don't match the ones rendered, platforms with no build - is a
 * Search policy violation, and the penalty lands on the whole domain.
 */
import { getFaqItems } from '@/config/faq';
import { LIVE_CALL_IMAGE, MODE_VIDEOS } from '@/config/homeMedia';
import { LANGUAGE_COUNT, VOICE_LANGUAGE_COUNT } from '@/config/languages';
import { DOWNLOAD_HREF, ROUTES } from '@/config/routes';
import {
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
  SOFTWARE_ID,
  SUPPORT_EMAIL,
  WEBSITE_ID,
  absoluteUrl,
} from '@/config/site';
import { VIDEO_META } from '@/config/videos';
import { LOCALES, LOCALE_META, type Locale, localizePath } from '@/i18n/config';
import { format } from '@/i18n/format';
import { getMessages } from '@/i18n/messages';
import { Plan } from '@/types';

/**
 * The home page's SoftwareApplication block.
 *
 * Takes the live plans so `offers` describes the plans the page actually
 * renders. It used to hardcode lowPrice 20 / highPrice 500 / offerCount 3
 * against a price list fetched at request time, so the markup was free to
 * drift from the visible pricing - and structured data that contradicts the
 * page is a Search policy violation, not just a stale number.
 *
 * There is deliberately no `aggregateRating`. It used to claim 4.8 from 156
 * ratings that nobody had collected, and no rating or review appears on the
 * site. Google requires review markup to reflect ratings genuinely visible on
 * the page; inventing them risks a manual action against the whole domain.
 * Restore it only when real ratings are collected and shown, and derive it
 * from that same data.
 */
export function buildSoftwareApplicationJsonLd(plans: Plan[] | null, locale: Locale) {
  const messages = getMessages(locale);
  const { structured } = messages.meta;
  const { planNames } = messages.pricing;
  const validPlans = (plans ?? []).filter((plan) => Number.isFinite(plan.price_usd));

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': SOFTWARE_ID,
    name: SITE_NAME,
    url: absoluteUrl(localizePath(locale, ROUTES.home)),
    inLanguage: LOCALE_META[locale].htmlLang,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Interview preparation',
    // Only platforms with a downloadable build: the latest release ships a
    // Windows .exe and Apple Silicon + Intel .dmg files. No Linux build.
    operatingSystem: 'Windows, macOS',
    downloadUrl: absoluteUrl(localizePath(locale, DOWNLOAD_HREF)),
    description: structured.softwareDescription,
    image: `${SITE_URL}/brand/open-graph.jpg`,
    // The Organization block in the root layout carries the full record.
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
    // Frames of the real app UI, recorded with sample data: the ones the home page shows, from
    // the same list its sections render, so the markup never names a picture the page lacks.
    screenshot: [MODE_VIDEOS.mock.poster, MODE_VIDEOS.live.poster, LIVE_CALL_IMAGE].map(
      absoluteUrl
    ),
    // One Offer per plan the pricing section renders, so an assistant asked
    // "how much is it?" reads the actual price list rather than a range.
    ...(validPlans.length > 0 && {
      offers: validPlans.map((plan) => ({
        '@type': 'Offer',
        name: planNames[plan.plan],
        price: String(plan.price_usd),
        priceCurrency: 'USD',
        url: absoluteUrl(localizePath(locale, ROUTES.pricing)),
        availability: 'https://schema.org/InStock',
      })),
    }),
    // Grouped the way the page groups them: the mock interview first, the
    // live interview second, then what holds for both. A flat list here while
    // the page is organized around two named features is markup that no longer
    // describes the page it sits on.
    featureList: structured.featureList.map((feature) =>
      format(feature, { languages: LANGUAGE_COUNT, voices: VOICE_LANGUAGE_COUNT })
    ),
  };
}

/**
 * Site-wide identity. `@id` lets the page-level blocks point at it instead of
 * restating it, and `sameAs` lists every profile the Contact section links to -
 * it is how search engines and assistants join the brand to those accounts.
 */
export const buildOrganizationJsonLd = (locale: Locale) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/brand/logo.png`,
  },
  description: getMessages(locale).meta.structured.organizationDescription,
  email: SUPPORT_EMAIL,
  sameAs: [...SOCIAL_PROFILES],
  contactPoint: {
    '@type': 'ContactPoint',
    email: SUPPORT_EMAIL,
    contactType: 'customer support',
    availableLanguage: LOCALES.map((l) => LOCALE_META[l].label),
  },
});

/**
 * WebSite, on the home page only - Google reads it there to choose the site
 * name it shows above a result. `inLanguage` lists every locale the site is
 * published in. No SearchAction: the site has no search to point it at.
 */
export const buildWebSiteJsonLd = (locale: Locale) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  description: getMessages(locale).meta.home.description,
  inLanguage: LOCALES.map((l) => LOCALE_META[l].htmlLang),
  publisher: { '@id': ORGANIZATION_ID },
});

export interface BreadcrumbItem {
  name: string;
  /** Locale-neutral site path; the last item's may be omitted (it is the page itself). */
  path?: string;
}

/**
 * BreadcrumbList for a page that renders a visible breadcrumb - currently the
 * docs (DocsBreadcrumb). It must mirror the trail a reader actually sees.
 */
export const buildBreadcrumbJsonLd = (items: BreadcrumbItem[], locale: Locale) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    ...(item.path && { item: absoluteUrl(localizePath(locale, item.path)) }),
  })),
});

/**
 * TechArticle for a documentation page, in the language its text is in: a translated doc's own
 * URL and language, or the English ones for a doc not yet translated (matching the page's
 * canonical). `dateModified` is the last commit to the
 * markdown and is left out when git cannot say (see getDocLastModified): the
 * file's mtime on a fresh build clone is the build time, and a date that moves
 * on every deploy is a claim, not a fact.
 */
export const buildDocArticleJsonLd = ({
  title,
  description,
  path,
  inLanguage = 'en',
  dateModified,
}: {
  title: string;
  description: string;
  /** The page's own path, locale prefix included. */
  path: string;
  /** BCP 47 tag of the text, as `LOCALE_META[...].htmlLang`. */
  inLanguage?: string;
  dateModified?: Date;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: title,
  description,
  url: absoluteUrl(path),
  mainEntityOfPage: absoluteUrl(path),
  inLanguage,
  image: `${SITE_URL}/brand/open-graph.jpg`,
  author: { '@id': ORGANIZATION_ID },
  publisher: { '@id': ORGANIZATION_ID },
  about: { '@id': SOFTWARE_ID },
  isPartOf: { '@id': WEBSITE_ID },
  ...(dateModified && { dateModified: dateModified.toISOString() }),
});

/**
 * FAQPage for /faq (and /ru/faq). Derived from the same array FAQSection
 * renders, in the page's own language, so the rich result can't drift from the
 * page the way two hand-maintained copies did - and a Russian page never
 * carries English questions it does not show.
 */
export const buildFaqPageJsonLd = (locale: Locale) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: LOCALE_META[locale].htmlLang,
  mainEntity: getFaqItems(locale).map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
});

/** Whole seconds as an ISO 8601 duration: 89 -> PT1M29S. */
const isoDuration = (seconds: number) =>
  `PT${Math.floor(seconds / 60) ? `${Math.floor(seconds / 60)}M` : ''}${seconds % 60}S`;

/**
 * VideoObject for a video a page shows: the hero's tour, and every clip the docs embed. The
 * players load nothing before play (`TourPlayer` has no `src` until then), so without this block
 * a crawler finds a poster and no video. Length and publish date come from `VIDEO_META`
 * (generated by scripts/media/video-meta.mjs); a video missing there gets no block rather than
 * a guessed date, which Google requires.
 */
export function buildVideoJsonLd({
  src,
  poster,
  name,
  description,
  inLanguage,
}: {
  src: string;
  poster: string;
  name: string;
  description: string;
  /** The language the video is narrated in, which is not always the page's. */
  inLanguage: string;
}) {
  const meta = VIDEO_META[src];
  if (!meta) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl: absoluteUrl(poster),
    contentUrl: absoluteUrl(src),
    uploadDate: meta.uploadDate,
    duration: isoDuration(meta.seconds),
    inLanguage,
    publisher: { '@id': ORGANIZATION_ID },
    about: { '@id': SOFTWARE_ID },
  };
}
