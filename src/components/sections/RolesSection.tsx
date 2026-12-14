import React from 'react';

import { Backdrop } from '@/components/ui/backdrop';
import { Section, SectionHeading } from '@/components/ui/section';
import { ROUTES, SECTIONS } from '@/config/routes';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { RolePicker } from './RolePicker';

/** Carries the old Benefits and Why Us anchors, which legacy URLs still redirect to. */
export const RolesSection: React.FC<{ locale: Locale }> = ({ locale }) => {
  const copy = getMessages(locale).story.roles;

  return (
    <Section id={SECTIONS.benefits} tone="muted" aria-labelledby="roles-heading">
      <Backdrop embers />
      <span id={SECTIONS.whyChoose} className="absolute -top-20" aria-hidden="true" />
      <SectionHeading
        id="roles-heading"
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />
      <RolePicker copy={copy} />
      <p className="mt-6 text-center">
        <LocalizedLink
          href={ROUTES.interviewPrep}
          prefetch={false}
          className="text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-primary"
        >
          {copy.allRoles}
        </LocalizedLink>
      </p>
    </Section>
  );
};

export default RolesSection;
