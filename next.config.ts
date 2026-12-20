import type { NextConfig } from 'next';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import {
  LEGACY_ANCHOR_REDIRECTS,
  LEGACY_ASSET_REDIRECTS,
  LEGACY_DOC_REDIRECTS,
} from './src/config/routes';
import { LOCALES, localizePath } from './src/i18n/config';

/**
 * When each doc last changed, from git, worked out once here and inlined as `DOC_DATES` (read by
 * `getDocLastModified`). The build has the repository; a page regenerated later (ISR, in a
 * serverless function) has neither `.git` nor a `git` binary, and asking git there would drop the
 * date from the sitemap and the structured data an hour after every deploy. A parentless commit
 * is a shallow clone's cut-off only in a shallow clone, so its date is kept in a full one.
 */
function docDates(): Record<string, string> {
  const dir = path.join(process.cwd(), 'src/content/docs');
  const git = (args: string[]) =>
    execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  const dates: Record<string, string> = {};
  try {
    const shallow = git(['rev-parse', '--is-shallow-repository']) !== 'false';
    // English at `<slug>.md`, keyed `<slug>`; translations at `<locale>/<slug>.md`, keyed so.
    const files = fs
      .readdirSync(dir, { recursive: true, encoding: 'utf8' })
      .filter((name) => name.endsWith('.md'));
    for (const file of files) {
      const [date, ...parents] = git([
        'log',
        '-1',
        '--format=%cI %P',
        '--',
        path.join(dir, file),
      ]).split(' ');
      if (!date || (parents.filter(Boolean).length === 0 && shallow)) continue;
      const key = file.split(path.sep).join('/').replace(/\.md$/, '');
      if (!Number.isNaN(new Date(date).getTime())) dates[key] = date;
    }
  } catch {
    // No git where this ran: the docs go without a date rather than a wrong one.
  }
  return dates;
}

const nextConfig: NextConfig = {
  // `NEXT_DIST_DIR=.next-verify pnpm build` builds beside a running `pnpm dev` instead of
  // overwriting the `.next` it is serving from (see CLAUDE.md).
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
  env: { DOC_DATES: JSON.stringify(docDates()) },
  // `next dev` otherwise writes an AGENTS.md whenever an AI agent starts it. CLAUDE.md already
  // carries this repo's instructions, so the generated file is only untracked noise.
  agentRules: false,
  // src/lib/media.ts reads image headers from `public/` with a computed path, so the tracer
  // cannot tell which files it opens and copies all of `public/` into the docs page's server
  // function, videos included. No server code ever reads a video (they are served as static
  // files), so leaving them out keeps about 74 MB of duplicate video out of every deployment.
  outputFileTracingExcludes: {
    '/**': ['./public/**/*.mp4'],
  },
  // Sourced from src/config/routes.ts so the redirect table, the sitemap and
  // the nav can't drift apart - they each used to carry their own copy, and
  // had. See that file for why those four routes became anchors, and why
  // /docs/usage moved to /docs/live-interview.
  //
  // Deliberately NOT a `/` -> `/#home` entry: a server-issued redirect is a
  // fresh navigation, not a same-document hash change, so the browser
  // re-requests the target's *path* - which is still `/` - and the rule
  // matches itself again. Infinite redirect loop. Fragment-only redirects to
  // the same path can't work this way; Home's `/#home` link (see NAV_LINKS)
  // has to be enough on its own.
  async redirects() {
    // Each legacy URL also existed, or could be guessed, under /ru, so every
    // locale gets its own copy that stays inside that locale.
    const pages = [...LEGACY_ANCHOR_REDIRECTS, ...LEGACY_DOC_REDIRECTS].flatMap(
      ({ source, destination }) =>
        LOCALES.map((locale) => ({
          source: localizePath(locale, source),
          destination: localizePath(locale, destination),
          permanent: true,
        }))
    );
    // Files have one URL each, so they are not repeated per locale.
    const assets = LEGACY_ASSET_REDIRECTS.map((redirect) => ({ ...redirect, permanent: true }));
    return [...pages, ...assets];
  },
  // The account area takes payments and changes passwords, and nothing embeds this site, so no
  // page may be framed: a page in someone else's invisible iframe is how a click gets stolen
  // (clickjacking). `frame-ancestors` is the modern control, `X-Frame-Options` the one older
  // browsers read. This is deliberately not a full CSP: one strict enough to matter would have
  // to account for the analytics script and the inline anti-FOUC theme script, and a wrong one
  // breaks the page rather than failing safe.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
