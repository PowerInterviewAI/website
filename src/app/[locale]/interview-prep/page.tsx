import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

import { EnglishOnlyNotice } from '@/components/EnglishOnlyNotice';
import { PageChrome } from '@/components/PageChrome';
import { InstallPanel } from '@/components/sections';
import { Backdrop } from '@/components/ui/backdrop';
import { Section, SectionHeading } from '@/components/ui/section';
import { ROLE_SLUGS, ROUTES, rolePath } from '@/config/routes';
import { ROLES } from '@/content/roles';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Interview Practice by Role',
  description:
    'Interview questions and practice for developers, sales, nurses, teachers and finance, with an AI interviewer that scores every answer. 15 minutes free.',
  path: ROUTES.interviewPrep,
  translated: false,
});

/** The hub for the role pages, so each is two clicks from anywhere and the set has one URL. */
export default function InterviewPrepPage() {
  return (
    <PageChrome>
      <Section aria-labelledby="interview-prep-heading">
        <Backdrop aurora="strong" pattern="grid" fade="top" />
        <EnglishOnlyNotice className="mx-auto mb-8 max-w-3xl" />
        <SectionHeading
          id="interview-prep-heading"
          as="h1"
          eyebrow="Interview prep"
          title="Interview practice by role"
          description="Common questions for each role, what a strong answer covers, and how to rehearse them out loud. The app writes your own questions from your CV, so it works for any job."
        />
        <ul className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ROLE_SLUGS.map((slug) => {
            const role = ROLES[slug];
            return (
              <li key={slug}>
                <LocalizedLink
                  href={rolePath(slug)}
                  className="surface-card group flex h-full flex-col gap-3 rounded-2xl p-6 transition-colors hover:border-primary/40"
                >
                  <span className="font-semibold group-hover:text-primary">{role.title}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {role.intro}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    {role.label} interview questions
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </LocalizedLink>
              </li>
            );
          })}
        </ul>
      </Section>
      <InstallPanel />
    </PageChrome>
  );
}
