'use client';

import { useEffect } from 'react';

import { useRouter } from 'next/navigation';

import { ROUTES } from '@/config/routes';
import { useLocale } from '@/i18n/LocaleProvider';
import { localizePath, stripLocale } from '@/i18n/config';
import { isMarkedSignedIn, signInStamp } from '@/lib/api/session';

/**
 * Keeps an open account page honest about who is signed in. Every tab shares one session, so
 * signing out in another tab, or pressing Back after signing out (the browser restores the page as
 * it was), would leave the account's details on screen; and signing in as someone else there would
 * leave this page naming one account while its buttons, checkout included, act on the other.
 *
 * Checked on arrival and whenever the reader comes back, which is before they can act on it.
 */
export const AccountGuard: React.FC = () => {
  const router = useRouter();
  const locale = useLocale();

  useEffect(() => {
    const stamp = signInStamp();
    const check = () => {
      if (document.visibilityState === 'hidden') return;
      if (!isMarkedSignedIn()) {
        const here = stripLocale(window.location.pathname) + window.location.search;
        router.replace(`${localizePath(locale, ROUTES.signIn)}?next=${encodeURIComponent(here)}`);
      } else if (signInStamp() !== stamp) {
        window.location.reload();
      }
    };
    // Now as well: Back within the site reaches this page without a request the proxy could turn away.
    check();
    window.addEventListener('focus', check);
    window.addEventListener('pageshow', check);
    document.addEventListener('visibilitychange', check);
    return () => {
      window.removeEventListener('focus', check);
      window.removeEventListener('pageshow', check);
      document.removeEventListener('visibilitychange', check);
    };
  }, [router, locale]);

  return null;
};
