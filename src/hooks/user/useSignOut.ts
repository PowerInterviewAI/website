'use client';

import { useCallback, useState } from 'react';

import { useRouter } from 'next/navigation';

import { ROUTES } from '@/config/routes';
import { useLocale } from '@/i18n/LocaleProvider';
import { localizePath } from '@/i18n/config';
import { ApiError, api } from '@/lib/api/client';
import { markSignedOut } from '@/lib/api/session';

/**
 * Ends the session on the backend, then forgets it here; resolves to whether it did. Only once the
 * backend has answered: the session cookie is httpOnly, so nothing on this page can remove it, and a
 * page that said "signed out" after a lost request would leave a live session on what may be a
 * shared computer. A 401 means there was no session left to end, which is what was asked for.
 */
export async function endSession(): Promise<boolean> {
  try {
    await api.logout();
  } catch (err) {
    if (!(err instanceof ApiError && err.isUnauthorized)) return false;
  }
  markSignedOut();
  return true;
}

/** `endSession`, then home. `failed` is for the control to say so and offer another try. */
export function useSignOut() {
  const router = useRouter();
  const locale = useLocale();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  /** Resolves to whether the reader is now signed out. */
  const signOut = useCallback(async (): Promise<boolean> => {
    setPending(true);
    setFailed(false);
    const ended = await endSession();
    // Reset on success as well: signing out from the home page replaces to the same route, so this
    // component stays mounted and would keep its control disabled.
    setPending(false);
    if (!ended) {
      setFailed(true);
      return false;
    }
    router.replace(localizePath(locale, ROUTES.home));
    return true;
  }, [router, locale]);

  return { signOut, pending, failed };
}
