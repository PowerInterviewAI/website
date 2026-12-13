import React from 'react';

import { Download, FileText, Radio, Volume2 } from 'lucide-react';

import { StartCta } from '@/components/StartCta';
import { Backdrop } from '@/components/ui/backdrop';
import { Reveal } from '@/components/ui/reveal';
import { Section, SectionHeading } from '@/components/ui/section';
import { SECTIONS } from '@/config/routes';
import type { Locale } from '@/i18n/config';
import { format } from '@/i18n/format';
import { getMessages } from '@/i18n/messages';

// Same order as `howItWorks.steps` in src/i18n/messages.
const STEP_ICONS = [Download, FileText, Volume2, Radio] as const;

interface HowItWorksSectionProps {
  locale: Locale;
  /** Set on the standalone /how-it-works route so the section owns the h1. */
  standalone?: boolean;
}

/**
 * The four steps. The home page gives each one sentence (`brief`), since the sections above have
 * already shown what the app does; /how-it-works carries the full text (`steps[].body`).
 *
 * The mock interview is step three and the live call is step four: the order
 * a candidate uses them in, not a ranking - the two are equal features (see
 * ModesSection).
 */
export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
  locale,
  standalone = false,
}) => {
  const t = getMessages(locale);
  const copy = t.howItWorks;

  return (
    <Section id={SECTIONS.howItWorks} aria-labelledby="how-it-works-heading">
      <Backdrop pattern="grid" fade="center" beams />
      <SectionHeading
        id="how-it-works-heading"
        as={standalone ? 'h1' : 'h2'}
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={standalone ? copy.description : copy.homeDescription}
      />

      {/* On a wide screen the four steps hang off one glowing rail. */}
      <ol className="relative mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:before:absolute lg:before:inset-x-[10%] lg:before:top-[2.6rem] lg:before:h-px lg:before:bg-gradient-to-r lg:before:from-transparent lg:before:via-primary/50 lg:before:to-transparent lg:before:content-['']">
        {copy.steps.map((step, index) => {
          const Icon = STEP_ICONS[index];
          return (
            <Reveal as="li" key={step.title} delay={index * 90} className="relative">
              <div className="surface-card flex h-full flex-col rounded-2xl">
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 text-primary ring-1 ring-inset ring-primary/25">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-medium text-muted-foreground">
                      {format(t.common.step, { n: index + 1 })}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {standalone ? step.body : copy.brief[index]}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </ol>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
        <StartCta size="lg" placement="how_it_works" signedInLabel={copy.cta}>
          {t.hero.account.create}
        </StartCta>
      </div>
    </Section>
  );
};

export default HowItWorksSection;
