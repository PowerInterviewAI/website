import React from 'react';

import Image from 'next/image';

import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { SkipToContent } from '@/components/SkipToContent';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ROUTES } from '@/config/routes';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { UserMessagesProvider } from '@/i18n/UserMessagesProvider';
import { getMessages, getUserMessages } from '@/i18n/messages';
import { type LocaleParams, getLocale } from '@/i18n/server';

const QUIET_LINK =
  'rounded text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

/**
 * Sign-in, sign-up and reset: a focused page with no marketing nav to wander off through, but
 * still the brand, the language and theme controls, and a way home.
 */
export default async function AuthLayout({
  children,
  params,
}: LocaleParams & { children: React.ReactNode }) {
  const locale = await getLocale({ params });
  const { user } = getMessages(locale);

  return (
    <UserMessagesProvider messages={getUserMessages(locale)}>
      <div className="relative flex min-h-dvh flex-col bg-background">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,hsl(var(--primary)/0.12),transparent)]"
        />
        <SkipToContent />
        <header className="relative flex h-16 items-center justify-between px-4 sm:px-6">
          <LocalizedLink
            href={ROUTES.home}
            prefetch={false}
            className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Power Interview AI, ${user.authLayout.backHome}`}
          >
            <Image
              src="/brand/logo.png"
              alt=""
              width={32}
              height={32}
              className="size-8 rounded-lg"
            />
            <span className="font-display text-base font-semibold tracking-tight max-[399px]:sr-only">
              Power Interview AI
            </span>
          </LocalizedLink>
          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main
          id="main"
          className="relative flex flex-1 items-start justify-center px-4 pb-10 pt-6 sm:items-center sm:pt-0"
        >
          {children}
        </main>
        <footer className="relative flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 pb-6 text-xs">
          <LocalizedLink href={ROUTES.home} prefetch={false} className={QUIET_LINK}>
            {user.authLayout.backHome}
          </LocalizedLink>
          <LocalizedLink href={ROUTES.terms} prefetch={false} className={QUIET_LINK}>
            {user.authLayout.terms}
          </LocalizedLink>
          <LocalizedLink href={ROUTES.privacy} prefetch={false} className={QUIET_LINK}>
            {user.authLayout.privacy}
          </LocalizedLink>
        </footer>
      </div>
    </UserMessagesProvider>
  );
}
