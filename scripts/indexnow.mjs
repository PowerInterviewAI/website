#!/usr/bin/env node

/**
 * Tells IndexNow (Bing, Yandex, Seznam, Naver and the others that share it; not Google) which
 * pages changed, so they recrawl them in minutes rather than days. Run by
 * .github/workflows/indexnow.yml after each successful production deploy:
 *
 *   node scripts/indexnow.mjs <previous-sha | ""> <deployed-sha> [--dry-run]
 *
 * Which URLs: a change to a doc's markdown names that doc; any other change under src/ or
 * public/ can touch every page (components, the message catalogue, media), so it names every URL
 * in the live sitemap; a change only to scripts, docs about the repo or CI names nothing. With no
 * previous commit (the first run, or an expired cache) it names every URL once.
 *
 * The key is public by design: IndexNow proves ownership by fetching it from the site, at
 * public/<key>.txt.
 */
import { execFileSync } from 'node:child_process';

const SITE = 'https://www.powerinterviewai.com';
const KEY = 'ef65e8befe4e7e39b14514164331a360';

const [previous, current, flag] = process.argv.slice(2);
const dryRun = flag === '--dry-run';
if (!current) {
  console.error('usage: node scripts/indexnow.mjs <previous-sha | ""> <deployed-sha> [--dry-run]');
  process.exit(2);
}

async function sitemapUrls() {
  const response = await fetch(`${SITE}/sitemap.xml`);
  if (!response.ok) throw new Error(`sitemap.xml: HTTP ${response.status}`);
  return [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

function changedFiles() {
  if (!previous) return null;
  try {
    const out = execFileSync('git', ['diff', '--name-only', previous, current], {
      encoding: 'utf8',
    });
    return out.split('\n').filter(Boolean);
  } catch {
    // The previous commit is gone (a force-push) or not fetched: treat it as a first run.
    return null;
  }
}

async function urlsToSubmit() {
  const files = changedFiles();
  if (files === null) return sitemapUrls();

  const site = files.filter((file) => file.startsWith('src/') || file.startsWith('public/'));
  if (site.length === 0) return [];

  // src/content/docs/<slug>.md is the English page (/docs/<slug>), and
  // src/content/docs/<locale>/<slug>.md its translation (/<locale>/docs/<slug>).
  const docs = site.map((file) => {
    const match = file.match(/^src\/content\/docs\/(?:([a-z]{2})\/)?([\w-]+)\.md$/);
    return match && `${SITE}${match[1] ? `/${match[1]}` : ''}/docs/${match[2]}`;
  });
  if (docs.every(Boolean)) {
    // Only doc markdown changed: name those pages, as far as the live sitemap lists them (a
    // translation it does not list falls back to English and is not its own page).
    const live = new Set(await sitemapUrls());
    return [...new Set(docs)].filter((url) => live.has(url));
  }
  return sitemapUrls();
}

// No process.exit after a fetch: it can abort Node on Windows while sockets close.
async function main() {
  const urls = await urlsToSubmit();
  if (urls.length === 0) {
    console.log('No page changed; nothing to submit.');
    return;
  }
  console.log(`${urls.length} URL(s):\n${urls.join('\n')}`);
  if (dryRun) return;

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: new URL(SITE).host,
      key: KEY,
      keyLocation: `${SITE}/${KEY}.txt`,
      urlList: urls,
    }),
  });
  // 200 and 202 are both success (202: accepted, key check pending).
  console.log(`IndexNow: HTTP ${response.status} ${await response.text()}`);
  if (response.status !== 200 && response.status !== 202) process.exitCode = 1;
}

await main();
