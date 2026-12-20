# Power Interview AI

The marketing site, documentation and web account area (sign-in, plan checkout, payment history, password) for the Power Interview AI desktop app, built with Next.js (App Router), TypeScript, and Tailwind CSS. The site is published in nine languages.

## 🚀 Features

- ▲ **Next.js 16 (App Router)** - server-rendered routes, per-page SEO metadata
- ⚛️ **React 18** - Latest React features
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🎭 **shadcn/ui** - Beautiful, accessible components built with Radix UI
- 📝 **TypeScript** - Type safety and better developer experience
- 💅 **Prettier** - Code formatting with import sorting
- 🔍 **ESLint** - Code linting for best practices
- 🎣 **Husky & lint-staged** - Pre-commit hooks for code quality
- 📦 **Production-ready** - Optimized build configuration

## 📁 Project Structure

```
website/
├── src/
│   ├── app/             # Routes (Next.js App Router - file-based routing)
│   ├── components/      # Reusable React components
│   │   ├── docs/        # Docs section layout/sidebar/markdown rendering
│   │   ├── sections/    # Marketing sections (home page, and the pages that reuse them)
│   │   └── ui/          # shadcn/ui components
│   ├── config/          # routes.ts, faq.ts, hotkeys.ts, constants.ts
│   ├── content/docs/    # Markdown documentation content
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility libraries (cn function, metadata, docs, media, jsonLd)
│   ├── styles/          # Global styles
│   └── types/           # TypeScript type definitions
├── public/               # Public static files (media, llms.txt, logo)
└── package.json          # Project dependencies and scripts
```

## 🗺️ Pages

`src/config/routes.ts` is the single source of truth for every internal destination - the header, footer, sitemap and `next.config.ts` redirects all read from it. Add a route there, not in a second list.

| Route             | What it is                                                                      |
| ----------------- | ------------------------------------------------------------------------------- |
| `/`               | Home. The hero and tour video, the Before / During mode cards, a deep dive on each mode, coding help and smart notes, then languages, roles, an app showcase, how it works, pricing, FAQ, install and contact |
| `/how-it-works`   | Install, set up, rehearse a mock interview, then join the real call              |
| `/mock-interview` | The in-app spoken mock interview: setup, session loop, scored report, pricing    |
| `/languages`      | Every interview language, with the voiced ones first                            |
| `/pricing`        | The free trial vs a subscription, and the monthly, quarterly and annual passes   |
| `/faq`            | The FAQ, and the only page carrying `FAQPage` structured data                    |
| `/team`           | The people building it                                                           |
| `/docs`           | Docs index, with a page per markdown file under `src/content/docs/`              |
| `/privacy`, `/terms` | Legal                                                                        |
| `/account`, `/account/billing`, `/account/security` | Signed-in account area: plan, checkout, payment history, password. The desktop app links here |
| `/sign-in`, `/sign-up`, `/forgot-password`, `/app-sign-in` | Auth pages; `/app-sign-in` trades the desktop app's single-use handoff code for a browser session |

Every page is also served under a locale prefix (`/de`, `/es`, `/fr`, `/pt`, `/ru`, `/ja`, `/ko`, `/zh`); English is unprefixed.

`HowItWorksSection`, `PricingSection` and `FAQSection` appear on the home page and on a page of their own. Their `standalone` prop moves the heading from `h2` to `h1`, and on the home page `FAQSection` shows only the first two questions per category. `MockInterviewSection` and `TeamSection` render only on their own routes.

The home page presents the two modes as equals, in the order a candidate meets them: `ModesSection` shows a Before (mock interview) and a During (live assistant) card side by side, followed by `PracticeSection` and `LiveStorySection` (live help, coding and notes as tabs), and step three of `HowItWorksSection` is the rehearsal, step four the live call. Keep that balance when adding sections (see `CLAUDE.md`).

## 📚 Documentation content

The pages under `/docs` are markdown files in `src/content/docs/`, rendered server-side with `react-markdown` + `remark-gfm`.

To add one: drop the `.md` file in that folder and add its slug to the `ORDER` array in `src/lib/docs.ts`, which is what both the index listing and the sidebar read. Titles come from the file's `#` heading and meta descriptions from its opening paragraph, so write both for a reader.

Images live in `public/media/docs/` (see `MEDIA.md`); their intrinsic size is read off the file at render time (`src/lib/media.ts`), and alt text doubles as the visible caption. `public/llms.txt` lists the routes and docs for crawlers and is **not** generated - update it when either changes.

## 🛠️ Getting Started

### Prerequisites

- Node.js 22.13+ (required by pnpm 11) and [pnpm](https://pnpm.io/)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/PowerInterviewAI/website.git
   cd website
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

### Development

Start the development server:

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

### Building for Production

Build the application:

```bash
pnpm build
```

Serve the production build locally:

```bash
pnpm start
```

### Code Quality

Format code with Prettier:

```bash
pnpm format
```

Check formatting:

```bash
pnpm format:check
```

Lint code:

```bash
pnpm lint
```

## 🎨 shadcn/ui Components

This project uses [shadcn/ui](https://ui.shadcn.com/) for beautiful, accessible UI components.

### Available Components

In `src/components/ui/`: **Accordion**, **AmbientVideo**, **Backdrop**, **Badge**, **Button**, **Card**, **Dialog**, **DropdownMenu**, **Glow**, **Input**, **Kbd**, **Reveal**, **Section**/**SectionHeading**, **Sheet** and **Tabs**. Variants are declared with `cva`, and conditional classes always go through `cn()` from `src/lib/utils.ts`.

### Adding More Components

Due to peer dependency conflicts, components are added manually:

1. Install required dependencies:

   ```bash
   pnpm add @radix-ui/[package-name]
   ```

2. Copy component code from [ui.shadcn.com](https://ui.shadcn.com/) to `src/components/ui/`, adjusting it to the tokens in `src/styles/index.css`

### Using Components

```tsx
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

<Button variant="default" size="lg">
  Click me
</Button>;
```

Never nest a `<Button>` inside a `<Link>` - that renders a `<button>` inside an `<a>`. Use `<Button asChild><LocalizedLink …/></Button>`.

## 📦 Deployment

This project deploys to [Vercel](https://vercel.com), which runs the standard Next.js build. `vercel.json` sets the framework and limits automatic deployments to `main`. After each production deploy, a GitHub Action tells IndexNow which pages changed; the search engine accounts, verification files and routine checks are in [`SEO.md`](SEO.md).

## 🔧 Configuration

### Next.js Configuration

See [next.config.ts](next.config.ts) for Next.js configuration options.

### Tailwind Configuration

See [tailwind.config.js](tailwind.config.js) for Tailwind CSS customization.

### Prettier Configuration

See [.prettierrc](.prettierrc) for code formatting rules.

## 📝 License

This project is licensed under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 💬 Community & Support

- **Discord**: [Join our Discord community](https://discord.gg/TJJp5azK7Z)
- **Telegram**: [@power_interview_ai](https://t.me/power_interview_ai)
- **GitHub**: [PowerInterviewAI/client-app](https://github.com/PowerInterviewAI/client-app)
- **Email**: support@powerinterviewai.com
