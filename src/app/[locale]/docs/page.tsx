import {
  AudioLines,
  ChevronRight,
  CirclePlay,
  Compass,
  Cpu,
  Download,
  FileText,
  ListChecks,
  type LucideIcon,
  MessagesSquare,
  Wrench,
} from 'lucide-react';
import type { Metadata } from 'next';

import { DocsHelp } from '@/components/docs/DocsHelp';
import { DocsLayout } from '@/components/docs/DocsLayout';
import { DocsSearchButton } from '@/components/docs/DocsSearch';
import { ROUTES, docPath } from '@/config/routes';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { getMessages } from '@/i18n/messages';
import { type LocaleParams, getLocale } from '@/i18n/server';
import {
  getAllDocs,
  getDocLocale,
  getDocNavGroups,
  getPopularProblems,
  groupDocs,
} from '@/lib/docs';
import { buildMetadata } from '@/lib/metadata';

export async function generateMetadata(props: LocaleParams): Promise<Metadata> {
  const locale = await getLocale(props);
  const t = getMessages(locale).meta.docs;
  return buildMetadata({ title: t.title, description: t.description, path: ROUTES.docs, locale });
}

const ICONS: Record<string, LucideIcon> = {
  introduction: Compass,
  'video-tutorials': CirclePlay,
  installation: Download,
  'mock-interview': MessagesSquare,
  'live-interview': AudioLines,
  'best-practices': ListChecks,
  'how-it-works': Cpu,
  troubleshooting: Wrench,
};

export default async function DocsIndexPage(props: LocaleParams) {
  const locale = await getLocale(props);
  const t = getMessages(locale).docs;

  return (
    <DocsLayout groups={getDocNavGroups(locale)}>
      <h1 className="mb-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
        {t.index.title}
      </h1>
      <p className="mb-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
        {t.index.description}
      </p>
      <DocsSearchButton size="lg" className="max-w-2xl" />

      {groupDocs(getAllDocs(locale)).map((group) => (
        <section key={group.key} aria-labelledby={`guides-${group.key}`} className="mt-10">
          <h2 id={`guides-${group.key}`} className="mb-4 text-lg font-semibold">
            {t.sidebar.groups[group.key]}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {group.docs.map((doc) => {
              const Icon = ICONS[doc.slug] ?? FileText;
              return (
                <li key={doc.slug}>
                  <LocalizedLink
                    href={docPath(doc.slug)}
                    prefetch={false}
                    className="surface-card flex h-full gap-4 rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    {/* A doc not translated yet shows its English title and opening. */}
                    <span lang={doc.locale === locale ? undefined : doc.locale}>
                      <span className="block font-semibold">{doc.title}</span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
                        {doc.excerpt}
                      </span>
                    </span>
                  </LocalizedLink>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <section aria-labelledby="popular-problems" className="mt-12">
        <h2 id="popular-problems" className="mb-2 text-lg font-semibold">
          {t.index.popular}
        </h2>
        <ul
          className="grid sm:grid-cols-2 sm:gap-x-8"
          lang={getDocLocale('troubleshooting', locale) === locale ? undefined : 'en'}
        >
          {getPopularProblems(locale).map((problem) => (
            <li key={problem.id} className="border-b border-border">
              <LocalizedLink
                href={`${docPath(problem.slug)}#${problem.id}`}
                prefetch={false}
                className="group flex min-h-12 items-center justify-between gap-3 rounded py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {problem.title}
                <ChevronRight
                  className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </LocalizedLink>
            </li>
          ))}
        </ul>
      </section>

      <DocsHelp copy={t.help} />
    </DocsLayout>
  );
}
