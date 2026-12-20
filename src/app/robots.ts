import type { MetadataRoute } from 'next';

import { SITE_URL } from '@/config/site';

/**
 * Search and AI crawlers named explicitly, each allowed everywhere.
 *
 * `*` already allows them, so this changes nothing for a crawler that honours
 * the wildcard. It is here so the intent is on record: the site wants to be
 * quoted by AI assistants and answer engines (that is what public/llms.txt
 * and /llms-full.txt are for). A future `Disallow` aimed at scrapers must
 * not quietly shut these out as well. Some operators also treat a bot that is
 * only covered by `*` more conservatively than one that is named.
 */
const AI_AND_SEARCH_CRAWLERS = [
  // Search
  'Googlebot',
  'Bingbot',
  'DuckDuckBot',
  'YandexBot',
  'Baiduspider',
  'Applebot',
  // AI search and assistants
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'Claude-SearchBot',
  'Claude-User',
  'ClaudeBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Amazonbot',
  'meta-externalagent',
  'MistralAI-User',
  'DuckAssistBot',
  'cohere-ai',
  'CCBot',
];

// The account and sign-in pages are kept out of results by their `noindex`, not by a Disallow here:
// a crawler that obeys robots.txt never fetches a blocked page, so it never sees the noindex, and
// a URL linked from every footer is then listed bare ("indexed, though blocked by robots.txt").
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: AI_AND_SEARCH_CRAWLERS, allow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    // No `host`: it is a Yandex-only directive (retired by Yandex in 2018) that Bing's robots.txt
    // tester reports as an error. The canonical tags and the apex-to-www redirect say the same.
  };
}
