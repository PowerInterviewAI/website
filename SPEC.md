# Power Interview AI — Project Spec

## Overview

Power Interview AI's marketing site, documentation and web account area: a Next.js App Router app with no database of its own, deployed to Vercel with normal server rendering.

- **Package name**: `power-interview-ai-website` (`package.json`); the desktop app's version is tracked in the `client-app` repository, not here
- **Stack**: React 18 + TypeScript + Next.js 16 (App Router) + Tailwind CSS 3
- **Languages**: nine (`en`, `de`, `es`, `fr`, `pt`, `ru`, `ja`, `ko`, `zh`); English URLs carry no prefix
- **Deployment**: Vercel, standard Next.js build; `vercel.json` sets the framework and limits automatic deployments to `main`

`CLAUDE.md` holds the detailed rules and the reasons behind them. This file is the short version.

## Goals

- Present the product's two equal halves, the mock interview before the call and live help during it, through a marketing site: hero, features, languages, roles, pricing, FAQ, install and contact.
- Host user-facing product documentation (`/docs`) rendered from Markdown on the server.
- Let users sign in, buy a pass and manage their account. The desktop app links here for checkout, payment history and the password.
- Give every route real, server-rendered per-page metadata (title, description, canonical, Open Graph, Twitter) so crawlers and social previews see the right content per page — not just the homepage's.

## Routes

Every page lives under `src/app/[locale]/`. `src/config/routes.ts` is the single source of truth for paths, section ids, nav links, the sitemap and redirects.

| Path | Route file (under `src/app/`) | Notes |
|---|---|---|
| `/` | `[locale]/page.tsx` | renders `HomeContent`, composed from `src/components/sections/*` |
| `/how-it-works` | `[locale]/how-it-works/page.tsx` | |
| `/mock-interview` | `[locale]/mock-interview/page.tsx` | |
| `/languages` | `[locale]/languages/page.tsx` | |
| `/pricing` | `[locale]/pricing/page.tsx` | |
| `/faq` | `[locale]/faq/page.tsx` | the complete FAQ; carries the `FAQPage` JSON-LD |
| `/team` | `[locale]/team/page.tsx` | GitHub profiles, revalidated hourly |
| `/privacy`, `/terms` | `[locale]/privacy/page.tsx`, `[locale]/terms/page.tsx` | English only |
| `/docs` | `[locale]/docs/page.tsx` | listing, built from `src/lib/docs.ts` reading `src/content/docs/*.md`; English only |
| `/docs/[slug]` | `[locale]/docs/[slug]/page.tsx` | individual doc; `generateStaticParams` prerenders all slugs |
| `/sign-in`, `/sign-up`, `/forgot-password`, `/app-sign-in` | `[locale]/(auth)/*/page.tsx` | `noindex` |
| `/account`, `/account/billing`, `/account/security` | `[locale]/account/**/page.tsx` | signed-in area, `noindex` |
| `/sitemap.xml` | `sitemap.ts` | generated from `SITEMAP_ROUTES` + doc slugs |
| `/robots.txt` | `robots.ts` | |
| `/llms-full.txt` | `llms-full.txt/route.ts` | the whole English reference in one file, generated |
| unmatched paths | `[locale]/[...rest]/page.tsx` → `[locale]/not-found.tsx` | real 404 page |

`/features`, `/benefits`, `/why-choose` and `/contact` are not pages: `next.config.ts` permanently redirects them to home-page sections, and `/docs/usage` to `/docs/live-interview`.

## Home page composition

`src/components/HomeContent.tsx` (Server Component) assembles, in order: `Header`, `HeroSection`, `ModesSection`, `PracticeSection`, `LiveStorySection` (tabs: `LivePanel`, `CodingPanel`, `NotesPanel`), `RolesSection`, `LanguagesSection` (with `LanguageMarquee` on top), `PricingSection`, `HowItWorksSection`, `FAQSection`, `InstallPanel`, `ContactSection`, `FooterSection`.

## Documentation content

Markdown docs live in `src/content/docs/`:

- `introduction.md`
- `video-tutorials.md`
- `installation.md`
- `mock-interview.md`
- `live-interview.md`
- `how-it-works.md`
- `best-practices.md`
- `troubleshooting.md`

Rendered server-side with `react-markdown` + `remark-gfm`. Adding a doc requires: drop the `.md` file in `src/content/docs/` and add its slug to the `ORDER` array in `src/lib/docs.ts` (the single source of truth for both the index listing and sidebar order).

## Configuration surface

- `src/config/routes.ts` — every internal route, section id, nav link and redirect
- `src/config/constants.ts` — `ENV` (reads `NEXT_PUBLIC_*` vars, currently only `NEXT_PUBLIC_API_BASE_URL`)
- `src/config/languages.ts`, `src/lib/plans.ts` — the interview languages and the plans, mirrored by hand from the backend
- `src/i18n/messages/<locale>/` — all site copy; English is the source type
- `src/types/index.ts` — shared types: `Status`, `ApiResponse<T>`, `User`, `Plan`, `Theme`
- Env vars must be prefixed `NEXT_PUBLIC_` to reach client code; copy `.env.example` → `.env.local`. `GITHUB_TOKEN` is optional and server-only

## Theming

`src/hooks/useTheme.ts` manages light/dark/system via `localStorage` (read only inside `useEffect`, never during render), toggling Tailwind's `dark` class on `<html>` (`darkMode: 'class'` in `tailwind.config.js`). An inline script in `src/app/[locale]/layout.tsx` sets the class before hydration to avoid a flash of the wrong theme.

## Styling

Tailwind CSS with HSL CSS variable theming in `src/styles/index.css` (imported globally in the root layout), which also holds custom scrollbar and markdown "prose" styles. `cn()` (clsx + tailwind-merge) in `src/lib/utils.ts` is the standard way to compose conditional classnames — no ad hoc string concatenation for class lists.

## SEO

Every page exports `metadata` or `generateMetadata` via the shared `buildMetadata()` helper in `src/lib/metadata.ts`. The root layout (`src/app/[locale]/layout.tsx`) holds sitewide defaults, the `Organization` JSON-LD and Google Analytics via `next/script`. Other JSON-LD sits on the page it describes: `WebSite` and `SoftwareApplication` on the home page, `FAQPage` on `/faq`, `BreadcrumbList` and `TechArticle` on each doc. `src/app/sitemap.ts` and `src/app/robots.ts` are generated; `public/llms.txt` is a hand-written product summary for AI systems and must be updated when routes, prices or languages change.

## Model naming

Power Interview AI's own included models are referred to by tier name in all marketing copy as **"Lite model"** (the free 15 minutes) and **"Max model"** (subscribers), not by the underlying model name, which changes over time. Lite and Max stay in Latin script in every locale, and free-trial copy says every feature is included.

Bring-your-own-key is not a product feature and must not appear in the copy. The model is always the provided one, so there are no LLM-vendor names (OpenAI, Anthropic, Groq, Google) presented as something the user connects, and no BYOK row in the pricing tables.

## Non-goals

- No database or authentication server here: accounts, payments and interviews belong to the backend, which the account pages call from the browser.
- No CMS integration for docs — Markdown files are static and deployed with the site.

## Tooling / quality gates

- `pnpm build` = `next build` (TypeScript errors fail the build).
- `pnpm lint` — ESLint, zero warnings allowed (`--max-warnings 0`).
- Husky + lint-staged run Prettier + ESLint on staged `.ts`/`.tsx` files pre-commit; Prettier auto-sorts imports (`@trivago/prettier-plugin-sort-imports`) and Tailwind classes (`prettier-plugin-tailwindcss`).
