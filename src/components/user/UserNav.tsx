'use client';

import React from 'react';

import { LogOut } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { useSignOut } from '@/hooks/user/useSignOut';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { useUserMessages } from '@/i18n/UserMessagesProvider';
import { stripLocale } from '@/i18n/config';
import { cn } from '@/lib/utils';

import { ACCOUNT_NAV } from './accountNav';

/**
 * The user area's own navigation: a column beside the content on wide screens, a row of tabs
 * above it on a phone. Real links either way, so each page has its own URL.
 */
export const UserNav: React.FC = () => {
  const { nav: t, menu } = useUserMessages();
  const signOutLabel = menu.signOut;
  const { signOut, pending, failed } = useSignOut();
  const pathname = stripLocale(usePathname());

  return (
    <nav
      aria-label={t.label}
      // Bleeds to the screen edge on a phone so a scrolled tab is not clipped mid-word: the
      // margins match Container's padding at each width.
      className="-mx-4 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:overflow-visible lg:px-0"
    >
      <ul className="flex gap-1 border-b border-border lg:flex-col lg:border-b-0">
        {ACCOUNT_NAV.map(({ key, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <li key={key}>
              <LocalizedLink
                href={href}
                prefetch={false}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-11 items-center gap-2.5 whitespace-nowrap px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  // Tabs on a phone: an underline marks the page.
                  '-mb-px border-b-2 lg:mb-0 lg:rounded-lg lg:border-b-0',
                  active
                    ? 'border-primary text-foreground lg:bg-accent'
                    : 'border-transparent text-muted-foreground hover:text-foreground lg:hover:bg-accent/60'
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {t[key]}
              </LocalizedLink>
            </li>
          );
        })}
        {/* Wide screens only: on a phone the header's menu and Security both have it, and a
            fourth tab that is not a page would crowd the row. */}
        <li className="hidden lg:mt-2 lg:block lg:border-t lg:border-border lg:pt-2">
          <button
            type="button"
            onClick={() => void signOut()}
            disabled={pending}
            className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
          >
            <LogOut className="size-4" aria-hidden="true" />
            {signOutLabel}
          </button>
          <p role="alert" className="px-3 text-xs text-destructive">
            {failed ? menu.signOutFailed : null}
          </p>
        </li>
      </ul>
    </nav>
  );
};
