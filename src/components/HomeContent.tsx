import { type ReactNode } from 'react';

import { SkipToContent } from '@/components/SkipToContent';
import { StickyDownloadBar } from '@/components/StickyDownloadBar';
import {
  FAQSection,
  FooterSection,
  Header,
  HeroSection,
  InstallPanel,
  LanguagesSection,
  LiveStorySection,
  ModesSection,
  PracticeSection,
  RolesSection,
} from '@/components/sections';
import type { Locale } from '@/i18n/config';

interface HomeContentProps {
  locale: Locale;
  howItWorksSection: ReactNode;
  pricingSection: ReactNode;
  contactSection: ReactNode;
}

// The order follows a visitor's questions. What is it: the hero, with the 90-second tour, then two
// modes of equal weight side by side, then one deep dive each - the mock interview (before the
// call) and the live assistant (during it), with the coding helper and the notes it leaves as tabs
// of the live section, so the three take one screen rather than three. Is it for me: my job, then
// my language. What does it cost, how do I start, what am I still unsure of. Every section asks for the same next step, the free account (StartCta), and the
// solid button is kept for the two modes, the steps and the plans. Long reference material lives
// on /mock-interview, /languages, /how-it-works, /team and the docs.
export function HomeContent({
  locale,
  howItWorksSection,
  pricingSection,
  contactSection,
}: HomeContentProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SkipToContent />

      <Header />

      <main id="main" className="flex-1 scroll-mt-20">
        <HeroSection locale={locale} />
        <ModesSection locale={locale} />
        <PracticeSection locale={locale} />
        <LiveStorySection locale={locale} />
        <RolesSection locale={locale} />
        <LanguagesSection locale={locale} />
        {pricingSection}
        {howItWorksSection}
        <FAQSection locale={locale} />
        <InstallPanel />
        {contactSection}
      </main>

      <FooterSection showCta={false} />
      <StickyDownloadBar />
    </div>
  );
}

export default HomeContent;
