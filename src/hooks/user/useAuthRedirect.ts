'use client';

import { useCallback, useEffect } from 'react';

import { useRouter, useSearchParams } from 'next/navigation';

import { ROUTES } from '@/config/routes';
import { useLocale } from '@/i18n/LocaleProvider';
import { localizePath } from '@/i18n/config';
import { ApiError, api } from '@/lib/api/client';
import { isMarkedSignedIn, markNewSignIn, markSignedOut, safeNextPath } from '@/lib/api/session';

/**
 * Where a sign-in, sign-up or reset ends: the validated `next` parameter, or the user area.
 * Also sends a reader who is already signed in straight there, after checking with the API
 * that the hint is still true - a stale hint would otherwise bounce between two pages. Not with
 * `forward: false` (the reset form, which a signed-in user who forgot the password still needs),
 * and not when the desktop app's code failed: the app may be on another account than this
 * browser, and carrying on silently would act on the wrong one.
 */
export function useAuthRedirect({ forward = true }: { forward?: boolean } = {}) {
  const router = useRouter();
  const locale = useLocale();
  const params = useSearchParams();
  const next = safeNextPath(params.get('next'), ROUTES.user);
  const reason = params.get('reason');
  const expired = reason === 'expired';
  /** Sent here by /app-sign-in when the code from the desktop app did not work. */
  const fromApp = reason === 'handoff';
  /** Sent here by /app-sign-in when the code could not be checked (offline, a 5xx, a 429). */
  const fromAppRetry = reason === 'handoff-retry';
  /** The account was created (or the password reset) but the automatic sign-in after it failed. */
  const created = reason === 'created';
  const passwordUpdated = reason === 'reset';

  const finish = useCallback(() => {
    markNewSignIn();
    router.replace(localizePath(locale, next));
  }, [router, locale, next]);

  useEffect(() => {
    // Only a plain visit forwards. Every reason means the reader was sent here to sign in: from
    // the desktop app (which may be on another account than this browser), from "Not you", or
    // after a step that already says what happened.
    if (!forward || reason || !isMarkedSignedIn()) return;
    let cancelled = false;
    api
      .me()
      .then(() => {
        if (!cancelled) router.replace(localizePath(locale, next));
      })
      .catch((err: unknown) => {
        // Not signed in after all: stay on the form, and drop the stale hint so the header
        // stops offering a user menu for a session that is gone.
        if (!cancelled && err instanceof ApiError && err.isUnauthorized) markSignedOut();
      });
    return () => {
      cancelled = true;
    };
  }, [forward, reason, router, locale, next]);

  /** `?next=...` for links between the auth pages, so the destination survives switching. */
  const carry = params.get('next') ? `?next=${encodeURIComponent(next)}` : '';

  /**
   * To the sign-in form with a notice, keeping `next`. For when the account was created or the
   * password reset and only the sign-in after it failed: retrying the form would repeat a step
   * that already succeeded (a second signup reads as "email already registered").
   */
  const toSignIn = useCallback(
    (why: 'created' | 'reset') => {
      const query = new URLSearchParams({ reason: why });
      if (params.get('next')) query.set('next', next);
      router.replace(`${localizePath(locale, ROUTES.signIn)}?${query.toString()}`);
    },
    [params, next, router, locale]
  );

  return {
    finish,
    next,
    expired,
    fromApp,
    fromAppRetry,
    created,
    passwordUpdated,
    carry,
    toSignIn,
  };
}
