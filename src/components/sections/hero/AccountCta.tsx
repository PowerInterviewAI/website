'use client';

import React from 'react';

import { ArrowRight, UserRound } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/config/routes';
import { useSignedIn } from '@/hooks/user/useSignedIn';
import { useMessages } from '@/i18n/LocaleProvider';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { cn } from '@/lib/utils';

/**
 * The hero's primary action: create the account first, since the account is where the free
 * minutes, the plan and the download (its overview carries a download card) all live. A reader
 * already signed in is sent to that account instead. Until the signed-in hint resolves, and for
 * crawlers, it renders the sign-up link, which is the right answer for nearly every visitor.
 */
export const AccountCta: React.FC<{ className?: string }> = ({ className }) => {
  const t = useMessages().hero.account;
  const signedIn = useSignedIn();
  const href = signedIn ? ROUTES.user : ROUTES.signUp;

  return (
    // The column is narrowest between lg and xl, where the longer languages would lose the label's end.
    <Button
      size="xl"
      asChild
      className={cn(
        'max-w-full max-[399px]:px-5 lg:max-xl:px-4 lg:max-xl:text-[0.9375rem]',
        className
      )}
    >
      <LocalizedLink
        href={href}
        prefetch={false}
        data-track={signedIn ? 'account_cta' : 'signup_cta'}
        data-placement="hero"
      >
        {signedIn && <UserRound />}
        <span className="truncate">{signedIn ? t.open : t.create}</span>
        {!signedIn && <ArrowRight className="rtl:rotate-180" />}
      </LocalizedLink>
    </Button>
  );
};

export default AccountCta;
