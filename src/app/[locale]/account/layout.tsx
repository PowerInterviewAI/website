import React from 'react';

import Container from '@/components/Container';
import { PageChrome } from '@/components/PageChrome';
import { AccountFooter } from '@/components/user/AccountFooter';
import { AccountGuard } from '@/components/user/AccountGuard';
import { UserNav } from '@/components/user/UserNav';
import { UserMessagesProvider } from '@/i18n/UserMessagesProvider';
import { getUserMessages } from '@/i18n/messages';
import { type LocaleParams, getLocale } from '@/i18n/server';

/**
 * The signed-in pages. The shell is static; each page loads its own data in the browser,
 * because the session cookie belongs to the API's host and this server never sees it.
 * `src/proxy.ts` has already sent a visitor without the signed-in hint to sign-in.
 */
export default async function UserLayout({
  children,
  params,
}: LocaleParams & { children: React.ReactNode }) {
  const locale = await getLocale({ params });

  return (
    <UserMessagesProvider messages={getUserMessages(locale)}>
      <AccountGuard />
      <PageChrome footer={<AccountFooter />} showStickyBar={false}>
        <Container className="py-8 md:py-12">
          <div className="grid gap-6 lg:grid-cols-[13rem_1fr] lg:gap-10">
            <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
              <UserNav />
            </aside>
            <div className="min-w-0">{children}</div>
          </div>
        </Container>
      </PageChrome>
    </UserMessagesProvider>
  );
}
