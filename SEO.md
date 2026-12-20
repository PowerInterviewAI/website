# Search engines and SEO operations

How the site is registered with search engines, what runs automatically after each deploy, and
what to check by hand. The rules the code has to follow (titles, descriptions, canonicals,
hreflang, JSON-LD, sitemap) are in `CLAUDE.md` under **SEO / Metadata** and **Localization**;
this file is about the accounts and the moving parts around them.

## Where things live

| What             | Where                                                          | Notes                                                                          |
| ---------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Page metadata    | `src/lib/metadata.ts` (`buildMetadata`)                        | Title, description, canonical, hreflang, OG for every route                    |
| Sitemap          | `src/app/sitemap.ts` → `/sitemap.xml`                          | Generated from `SITEMAP_ROUTES` and the docs; never lists a URL that redirects |
| robots.txt       | `src/app/robots.ts` → `/robots.txt`                            | Allows everything; names the search and AI crawlers                            |
| Structured data  | `src/lib/jsonLd.ts`                                            | Scoped per page, see `CLAUDE.md`                                               |
| AI crawler files | `public/llms.txt` (hand-written), `/llms-full.txt` (generated) |                                                                                |
| IndexNow         | `.github/workflows/indexnow.yml`, `scripts/indexnow.mjs`       | Runs after every production deploy                                             |
| Ownership proofs | `public/` root, see below                                      | Must stay                                                                      |

## Search engine accounts

| Engine | Covers                                                          | Account              | Verified by                           | Status                                                              |
| ------ | --------------------------------------------------------------- | -------------------- | ------------------------------------- | ------------------------------------------------------------------- |
| Google | Most markets; Yahoo! Japan uses Google's results                | Search Console       | `public/google4658df7dd5f89766.html`  | Verified                                                            |
| Bing   | Bing, Yahoo (US/EU), DuckDuckGo, Ecosia, much of ChatGPT search | Bing Webmaster Tools | Imported from Search Console          | Verified                                                            |
| Yandex | Russia (`/ru`)                                                  | Yandex Webmaster     | `public/yandex_b4ef5f797416ccb6.html` | File added 2026-12-20; check once deployed, then submit the sitemap |
| Naver  | South Korea (`/ko`)                                             | Naver Search Advisor | Not set up                            | Skipped on purpose: receives IndexNow, see **Decisions**            |
| Baidu  | Mainland China                                                  | Baidu 搜索资源平台   | Not set up                            | Skipped on purpose, see **Decisions**                               |

The accounts belong to the site owner; the repository only holds the verification files.

### Ownership proof files

These sit at the root of `public/` and are fetched by the engines to prove the site is ours.
**Do not move, rename or delete them**: the engines check again from time to time, and the site
loses its verification (and its reports) when the file disappears.

- `google4658df7dd5f89766.html`: Google Search Console
- `yandex_b4ef5f797416ccb6.html`: Yandex Webmaster
- `ef65e8befe4e7e39b14514164331a360.txt`: the IndexNow key

`src/proxy.ts` skips any path with a dot in it, so these are served as-is and never redirected
to a locale. To add another engine's file, drop it in `public/` unchanged; for a meta tag, use
`verification` in the root layout's metadata (`src/app/[locale]/layout.tsx`).

## IndexNow

IndexNow tells Bing, Yandex, Naver, Seznam and the other engines that share it which pages
changed, so they recrawl them within hours instead of waiting to find the change. Google does not
take part; it reads the sitemap.

**How it runs.** When Vercel reports a successful **production** deploy, GitHub fires a
`deployment_status` event and `indexnow.yml` runs `scripts/indexnow.mjs`. The script diffs the
deployed commit against the last one it reported and sends:

- a doc's markdown changed only → that doc's page in each language the sitemap lists it in
- anything else under `src/` or `public/` changed → every URL in the live sitemap
- nothing under `src/` or `public/` (CI, scripts, repo docs) → nothing

The last reported commit is stored at `refs/indexnow/last` in the GitHub repository (a ref that
is neither a branch nor a tag, so it shows nowhere and deploys nothing). It only moves after a
successful submission, so a failure is retried on the next deploy, and it never moves backwards,
so a redeploy or a rollback sends nothing.

**The key** is `ef65e8befe4e7e39b14514164331a360`, in `scripts/indexnow.mjs` and as
`public/<key>.txt`. It is public by design and is not tied to any account: the engines check it
by fetching the file. Bing's "get started" page shows a different random key on every visit;
ignore it. To change the key, replace the file and the constant in the same commit.

**Checking a run.**

```bash
gh run list --workflow indexnow.yml --limit 5
gh run view <run-id> --log | grep -A3 "IndexNow:"
```

The log lists the URLs sent and ends with `IndexNow: HTTP <status>`:

| Status    | Meaning                                                                            |
| --------- | ---------------------------------------------------------------------------------- |
| 200 / 202 | Received (202: received, key check still pending). This is not the same as indexed |
| 400       | Malformed request                                                                  |
| 403       | Key file missing or does not match                                                 |
| 422       | URLs not on this host, or key mismatch                                             |
| 429       | Too many requests; the next deploy retries                                         |

In Bing Webmaster Tools, **IndexNow** lists the URLs received, a day or two behind.

**Trying it locally** (prints the URLs, sends nothing):

```bash
node scripts/indexnow.mjs <previous-sha> HEAD --dry-run
node scripts/indexnow.mjs "" HEAD --dry-run   # as a first run: the whole sitemap
```

**Sending every URL again** (rarely needed, for example after a large rewrite that touched no
file the diff can see): delete the stored ref with `git push origin :refs/indexnow/last`; the
next production deploy then sends the whole sitemap.

## Cloudflare in front of Vercel

The domain is proxied through Cloudflare (`Server: cloudflare` and a `CF-RAY` header on every
response), which forwards to Vercel. Some of what a crawler sees therefore comes from Cloudflare,
not from this repository, and changes there take effect without a deploy:

- **AI Search ("search for agents")** adds four tags to the `<head>` of every HTML response,
  including the verification files in `public/`:
  `agent:instructions`, `agent:endpoint`, `agent:method` and `agent:documentation`. They tell AI
  agents to query `https://www.powerinterviewai.com/.well-known/search?q={query}` instead of
  crawling pages, and that endpoint answers in Markdown. Neither the tags nor the endpoint exist
  in this codebase; they are managed in the Cloudflare dashboard (AI Search). Noticed
  2026-12-20; they did not affect the Yandex verification, since the file's text is unchanged.
- When a page looks different live from what the code renders, compare with the Vercel URL of
  the deployment before debugging the app: the difference may be added by Cloudflare.
- A Cloudflare rule that blocks or challenges bots (Bot Fight Mode, a WAF rule, "Block AI
  bots") overrides `robots.txt`: a crawler that is allowed there can still be turned away. Check
  this first if a search engine reports fetch errors or 403s.

## robots.txt

- Everything is allowed. Pages that must stay out of results (account, sign-in, 404s) say so with
  `noindex`, not a `Disallow`: a blocked page is never fetched, so its `noindex` is never seen,
  and the URL can still be listed bare.
- The search and AI crawlers are named explicitly. A future `Disallow` aimed at scrapers must not
  catch them.
- There is no `Host:` line. It was Yandex-only, Yandex itself dropped it in 2018, and Bing's
  robots.txt Tester flags it as an error. The main domain is set by the canonical tags and the
  redirect from `powerinterviewai.com` to `www.powerinterviewai.com`.

## Routine checks

About once a month, or after a large change:

1. **Search Console → Pages**: new "Not indexed" reasons, especially "Duplicate without
   user-selected canonical" or "Alternate page with proper canonical tag" spikes across locales.
2. **Search Console and Bing → Sitemaps**: status OK, discovered URL count close to the number of
   `<loc>` entries in `/sitemap.xml`.
3. **Bing → robots.txt Tester** (and **Yandex → Diagnostics**): no errors.
4. **Bing → IndexNow**: recent deploys show up.
5. **`gh run list --workflow indexnow.yml`**: no failed runs.
6. **Search performance** in Google, Bing and Yandex: queries and pages per language.

## Changes that need an SEO step

- **New or removed route**: `src/config/routes.ts` (the sitemap follows), and `public/llms.txt`
  by hand. A removed route that had traffic gets a redirect in `next.config.ts`.
- **New doc**: see **Documentation System** in `CLAUDE.md`; the sitemap and IndexNow follow.
- **New locale**: see **Adding a locale** in `CLAUDE.md`; then consider that market's main engine
  (the table above).
- **Domain change**: every account above, `SITE_URL` in `src/config/site.ts`, `SITE` in
  `scripts/indexnow.mjs`, and a move notice in Search Console and Bing.

## Decisions

- **2026-12-19**: IndexNow added, submitting after each production deploy.
- **2026-12-20**: `Host:` removed from robots.txt (flagged as an error by Bing).
- **2026-12-20**: Baidu skipped. Reaching mainland Chinese users would need hosting inside China
  (an ICP licence), local payment (Alipay, WeChat Pay) and a download source that is not GitHub,
  before SEO matters. Baidu does not take part in IndexNow; it may still index `/zh` on its own.
  Chinese speakers outside the mainland use Google, which already covers `/zh`.
- **2026-12-20**: Yandex Webmaster set up with file verification.
- **2026-12-20**: Naver Search Advisor skipped. Naver already receives every change through
  IndexNow, and its results put Naver's own Blog and Café content first, so the account would add
  reports but little reach. Set it up (meta tag in the root layout, add `Yeti` to the named
  crawlers in `robots.ts`) if Korea becomes a focus.
