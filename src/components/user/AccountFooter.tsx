'use client';

import React from 'react';

import Container from '@/components/Container';
import { ROUTES } from '@/config/routes';
import { SUPPORT_EMAIL } from '@/config/site';
import { useMessages } from '@/i18n/LocaleProvider';
import { LocalizedLink } from '@/i18n/LocalizedLink';

const LINK =
  'rounded transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

/**
 * The account pages' footer: one line. The marketing footer is taller than most of these pages,
 * and its product links are for someone still deciding.
 */
export const AccountFooter: React.FC = () => {
  const t = useMessages().chrome.footer;
  return (
    <footer className="border-t border-border" role="contentinfo">
      <Container className="flex flex-col gap-3 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} VectorLeap Pulse Innovation LTD.</p>
        <nav aria-label={t.resources}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <LocalizedLink href={ROUTES.docs} prefetch={false} className={LINK}>
                {t.documentation}
              </LocalizedLink>
            </li>
            <li>
              <a href={`mailto:${SUPPORT_EMAIL}`} className={LINK}>
                {t.support}
              </a>
            </li>
            <li>
              <LocalizedLink href={ROUTES.privacy} prefetch={false} className={LINK}>
                {t.privacy}
              </LocalizedLink>
            </li>
            <li>
              <LocalizedLink href={ROUTES.terms} prefetch={false} className={LINK}>
                {t.terms}
              </LocalizedLink>
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  );
};
