import React from 'react';

import { Backdrop } from '@/components/ui/backdrop';
import { Section } from '@/components/ui/section';
import { SECTIONS } from '@/config/routes';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { CodingPanel } from './CodingPanel';
import { LivePanel } from './LivePanel';
import { NotesPanel } from './NotesPanel';
import { StoryTabs } from './StoryTabs';

/**
 * The live story in one section: the live assistant during the call, the coding round, and the
 * notes it leaves after. They were three full-height sections in a row, which put the price
 * several screens further down. Each is now a tab with all of its copy, media, CTA and the
 * "only where AI tools are allowed" note, labelled by its old eyebrow. `#coding` and
 * `#interview-notes` still work: they open their tab (see StoryTabs).
 *
 * The section is the counterpart of PracticeSection, so it keeps `#live-interview`.
 */
export const LiveStorySection: React.FC<{ locale: Locale }> = ({ locale }) => {
  const { live, coding, notes } = getMessages(locale).story;

  return (
    <Section id={SECTIONS.liveInterview} aria-label={live.eyebrow}>
      <Backdrop pattern="dots" fade="bottom" beams />
      <StoryTabs
        label={live.eyebrow}
        tabs={[
          { value: 'live', label: live.eyebrow, panel: <LivePanel locale={locale} /> },
          {
            value: 'coding',
            label: coding.eyebrow,
            anchor: SECTIONS.coding,
            panel: <CodingPanel locale={locale} />,
          },
          {
            value: 'notes',
            label: notes.eyebrow,
            anchor: SECTIONS.interviewNotes,
            panel: <NotesPanel locale={locale} />,
          },
        ]}
      />
    </Section>
  );
};

export default LiveStorySection;
