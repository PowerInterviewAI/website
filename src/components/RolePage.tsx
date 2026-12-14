import React from 'react';

import { ArrowRight, Check, Lightbulb, MessageSquareText, Mic, MonitorPlay } from 'lucide-react';

import { EnglishOnlyNotice } from '@/components/EnglishOnlyNotice';
import { StartCta } from '@/components/StartCta';
import { AmbientVideo } from '@/components/ui/ambient-video';
import { Backdrop } from '@/components/ui/backdrop';
import { Reveal } from '@/components/ui/reveal';
import { Section, SectionHeading } from '@/components/ui/section';
import { LANGUAGE_COUNT } from '@/config/languages';
import { ROLE_SLUGS, ROUTES, docPath, rolePath } from '@/config/routes';
import { ROLES, type RoleContent } from '@/content/roles';
import { LocalizedLink } from '@/i18n/LocalizedLink';

const LINK_CLASS =
  'inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline';

/**
 * One role's interview-prep page. The role-specific copy is `src/content/roles.ts`; what the app
 * does is said here once for every role, and has to match the client the way the mock-interview
 * page does (CLAUDE.md, "Anything describing the mock interview"). Both modes get a card of the
 * same shape, mock first, the same balance as the home page.
 *
 * The clip is the role's home-page slide: a generated, fictional candidate over the real app's
 * score card (MEDIA.md), and the caption says so.
 */
export const RolePage: React.FC<{ role: RoleContent }> = ({ role }) => {
  const others = ROLE_SLUGS.filter((slug) => slug !== role.slug).map((slug) => ROLES[slug]);

  return (
    <>
      <Section size="sm" aria-labelledby="role-heading">
        <Backdrop aurora="strong" pattern="grid" fade="top" />
        <EnglishOnlyNotice className="mb-8" />
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col gap-6">
            <SectionHeading
              id="role-heading"
              as="h1"
              align="left"
              eyebrow="Interview prep"
              title={role.title}
              description={role.intro}
            />
            <div className="flex flex-col gap-3">
              <StartCta size="lg" className="w-fit max-w-full" placement={`role_${role.slug}`}>
                Practice free for 15 minutes
              </StartCta>
              <p className="text-sm text-muted-foreground">
                No credit card. Windows and macOS. {LANGUAGE_COUNT} interview languages.
              </p>
            </div>
          </div>

          <Reveal className="min-w-0">
            <figure>
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border">
                <AmbientVideo
                  src={`/media/roles/${role.slug}.mp4`}
                  poster={`/media/roles/${role.slug}.webp`}
                />
              </div>
              <figcaption className="mt-3 text-center text-xs text-muted-foreground">
                A fictional candidate, with the real app&rsquo;s score card.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="questions-heading">
        <SectionHeading
          id="questions-heading"
          title={`${role.label} interview questions`}
          description="The app writes its own questions from your CV and the job description. These show the kind of question to expect, and what a strong answer covers."
        />
        <ol className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-2">
          {role.questions.map((item, index) => (
            <li key={item.question} className="surface-card flex flex-col gap-3 rounded-2xl p-6">
              <p className="flex gap-3 font-semibold leading-snug">
                <span className="font-mono text-sm text-primary" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>&ldquo;{item.question}&rdquo;</span>
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-medium text-foreground">A strong answer: </span>
                {item.strong}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section aria-labelledby="tests-heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-8">
            <SectionHeading id="tests-heading" align="left" title="What the interview is testing" />
            <ul className="flex flex-col gap-6">
              {role.tests.map((test) => (
                <li key={test.title}>
                  <p className="font-semibold">{test.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{test.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card flex flex-col gap-5 rounded-2xl p-6 md:p-8">
            <p className="flex items-center gap-2 font-semibold">
              <Lightbulb className="size-5 text-primary" aria-hidden="true" />
              Tips before the interview
            </p>
            <ul className="flex flex-col gap-3">
              {role.tips.map((tip) => (
                <li key={tip} className="flex gap-2.5 text-sm leading-relaxed">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="help-heading">
        <SectionHeading
          id="help-heading"
          eyebrow="Power Interview AI"
          title="Practice before, help during"
          description="One desktop app, two modes. Use one, or both."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="surface-card flex flex-col gap-5 rounded-2xl p-6 md:p-8">
            <p className="flex items-center gap-2 font-semibold">
              <Mic className="size-5 text-primary" aria-hidden="true" />
              Before: mock interview
            </p>
            <ul className="flex flex-col gap-3 text-sm leading-relaxed">
              {[
                'Add your CV and the job description. The interviewer writes questions for the role and your seniority.',
                'Choose junior to staff level, easy to hard, and 3 to 12 questions.',
                'It asks out loud and follows up, up to twice, when an answer is thin.',
                'A scored report: strengths and gaps, then a score, the reasoning and a stronger answer for every question. Export as Word or Markdown.',
              ].map((point) => (
                <li key={point} className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <LocalizedLink href={ROUTES.mockInterview} className={`${LINK_CLASS} mt-auto`}>
              How the mock interview works
              <ArrowRight className="size-4" aria-hidden="true" />
            </LocalizedLink>
          </div>

          <div className="surface-card flex flex-col gap-5 rounded-2xl p-6 md:p-8">
            <p className="flex items-center gap-2 font-semibold">
              <MonitorPlay className="size-5 text-primary" aria-hidden="true" />
              During: live interview
            </p>
            <ul className="flex flex-col gap-3 text-sm leading-relaxed">
              {[
                'Live transcription of both sides of a Zoom, Google Meet or Teams call.',
                'Short talking points from your CV and the job you applied for. No bot joins the meeting.',
                role.live,
                'Afterwards, save notes of the call: a summary, the transcript and your suggestions.',
              ].map((point) => (
                <li key={point} className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <LocalizedLink href={docPath('live-interview')} className={`${LINK_CLASS} mt-auto`}>
              How live help works
              <ArrowRight className="size-4" aria-hidden="true" />
            </LocalizedLink>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
          Use live help only in interviews that allow AI tools. Always follow each employer&rsquo;s
          rules.
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <StartCta size="lg" className="max-w-full" placement={`role_${role.slug}_modes`}>
            Start with 15 free minutes
          </StartCta>
          <p className="text-sm text-muted-foreground">
            Then a prepaid pass with unlimited mock and live interviews, never renewed
            automatically.{' '}
            <LocalizedLink href={ROUTES.pricing} className="font-medium text-foreground underline">
              See pricing
            </LocalizedLink>
          </p>
        </div>
      </Section>

      <Section size="sm" aria-labelledby="other-roles-heading">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <h2 id="other-roles-heading" className="flex items-center gap-2 text-lg font-semibold">
            <MessageSquareText className="size-5 text-primary" aria-hidden="true" />
            Practice for another role
          </h2>
          <ul className="flex flex-wrap justify-center gap-2">
            {others.map((other) => (
              <li key={other.slug}>
                <LocalizedLink
                  href={rolePath(other.slug)}
                  className="inline-flex rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {other.title}
                </LocalizedLink>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground">
            Not on the list? Every question is written from your own CV and job description, so it
            works for any role.
          </p>
        </div>
      </Section>
    </>
  );
};

export default RolePage;
