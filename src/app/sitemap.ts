import type { MetadataRoute } from 'next';

import { HOME_IMAGES, TOUR_VIDEO } from '@/config/homeMedia';
import { ROUTES, SITEMAP_ROUTES, docPath, isEnglishOnly } from '@/config/routes';
import { absoluteUrl as absolute } from '@/config/site';
import { VIDEO_META } from '@/config/videos';
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, type Locale, localizePath } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { getDocLastModified, getDocLocales, getDocMedia, getDocSlugs } from '@/lib/docs';
import { getVideoPoster } from '@/lib/media';

type SitemapVideo = NonNullable<MetadataRoute.Sitemap[number]['videos']>[number];

/** hreflang map for a translated page, `x-default` pointing at the English URL. */
const languagesFor = (route: string, locales: readonly Locale[] = LOCALES) => ({
  ...Object.fromEntries(
    locales.map((locale) => [LOCALE_META[locale].htmlLang, absolute(localizePath(locale, route))])
  ),
  'x-default': absolute(localizePath(DEFAULT_LOCALE, route)),
});

/** Next writes video titles and descriptions into the XML as they are, so escape them here. */
const xml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * A video sitemap entry, or nothing when its poster or its length and date (VIDEO_META, from
 * scripts/media/video-meta.mjs) are unknown: Google requires a thumbnail, and a guessed date is
 * worse than none.
 */
function videoEntry(src: string, poster: string | undefined, title: string, description: string) {
  const meta = VIDEO_META[src];
  if (!poster || !meta) return [];
  const video: SitemapVideo = {
    title: xml(title),
    description: xml(description),
    thumbnail_loc: absolute(poster),
    content_loc: absolute(src),
    duration: meta.seconds,
    publication_date: meta.uploadDate,
  };
  return [video];
}

/** The home page's pictures and its narrated tour, titled in the page's language. */
function homeMedia(locale: Locale) {
  const { tour } = getMessages(locale).story;
  return {
    images: HOME_IMAGES.map(absolute),
    videos: videoEntry(TOUR_VIDEO.src, TOUR_VIDEO.poster, tour.title, tour.description),
  };
}

// Generated from src/config/routes.ts + the docs system's own slug list, so it
// can't drift out of sync with the actual routes the way the old
// hand-maintained public/sitemap.xml did (which still listed a /legal-notice
// URL with no corresponding page). SITEMAP_ROUTES holds only pages in their own
// right - a sitemap should never list a URL that 3xx's, which rules out the
// four legacy routes that now redirect to home-page anchors.
//
// A translated page is listed once per locale, each entry carrying the full
// hreflang set. English-only pages (see ENGLISH_ONLY_ROUTES) are listed once,
// in English: /ru/privacy is the same English text and is not a URL to promote.
//
// Each page also lists the images and videos it shows (Google's image and video sitemap
// extensions): the home page from src/config/homeMedia.ts, which its sections render, and each
// doc from its own markdown. The players load nothing before play, so this and the VideoObject
// blocks are how a crawler learns the videos exist.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = SITEMAP_ROUTES.flatMap((route) => {
    const isHome = route === ROUTES.home;
    // No lastModified: these pages are assembled from components and the
    // message catalogue, so there is no single file whose date is the page's.
    // `new Date()` stamped every URL as changed on every deploy, which is the
    // kind of lastmod crawlers learn to ignore - for the docs below too.
    const entry = {
      changeFrequency: isHome ? ('weekly' as const) : ('monthly' as const),
      priority: isHome ? 1 : 0.7,
    };

    if (isEnglishOnly(route)) {
      return [{ url: absolute(route), ...entry }];
    }

    return LOCALES.map((locale) => ({
      url: absolute(localizePath(locale, route)),
      ...entry,
      alternates: { languages: languagesFor(route) },
      ...(isHome && homeMedia(locale)),
    }));
  });

  // Each doc once per language it is written in (English, plus every translation), each entry
  // carrying the hreflang set of those languages; an untranslated locale is not listed, since its
  // URL shows the English text and canonicalises to it. lastModified is the last commit to that
  // language's markdown (see getDocLastModified), and is left out when git cannot say.
  const docEntries: MetadataRoute.Sitemap = getDocSlugs().flatMap((slug) => {
    const locales = getDocLocales(slug, LOCALES);
    return locales.map((locale) => {
      const { images, videos } = getDocMedia(slug, locale);
      return {
        url: absolute(localizePath(locale, docPath(slug))),
        lastModified: getDocLastModified(slug, locale),
        changeFrequency: 'monthly' as const,
        priority: 0.5,
        ...(locales.length > 1 && {
          alternates: { languages: languagesFor(docPath(slug), locales) },
        }),
        ...(images.length > 0 && { images: images.map(({ src }) => absolute(src)) }),
        ...(videos.length > 0 && {
          videos: videos.flatMap(({ src, alt, description }) =>
            videoEntry(src, getVideoPoster(src), alt, description)
          ),
        }),
      };
    });
  });

  return [...staticEntries, ...docEntries];
}
