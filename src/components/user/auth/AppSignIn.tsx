'use client';

import React, { useEffect, useRef, useState } from 'react';

import { Loader2 } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/config/routes';
import { useLocale } from '@/i18n/LocaleProvider';
import { useUserMessages } from '@/i18n/UserMessagesProvider';
import { localizePath } from '@/i18n/config';
import { ApiError, api } from '@/lib/api/client';
import { markNewSignIn, markSignedIn, markSignedOut, safeNextPath } from '@/lib/api/session';

import { formatNodes } from '../formatNodes';
import { AuthCard } from './AuthCard';

type Stage =
  | { kind: 'loading' }
  /** `current`: the browser's own account; null signed out, undefined could not be checked. */
  | { kind: 'confirm'; code: string; email: string; current: string | null | undefined }
  | { kind: 'signing' };

const HELD_CODE_KEY = 'pia-app-sign-in-code';
/** The backend's code lifetime: a held code older than this is spent anyway. */
const HELD_CODE_TTL_MS = 5 * 60 * 1000;

/**
 * The unspent code, kept for this tab only (sessionStorage) until it is used or declined, so a
 * language change on the confirm card does not lose it. Never in a URL, never past its lifetime.
 */
function holdCode(code: string): void {
  try {
    sessionStorage.setItem(HELD_CODE_KEY, JSON.stringify({ code, at: Date.now() }));
  } catch {
    // Storage refused (private mode, quota): the code still works on this page.
  }
}

function heldCode(): string | null {
  try {
    const raw = sessionStorage.getItem(HELD_CODE_KEY);
    if (!raw) return null;
    const { code, at } = JSON.parse(raw) as { code?: unknown; at?: unknown };
    if (typeof code !== 'string' || typeof at !== 'number' || Date.now() - at > HELD_CODE_TTL_MS) {
      sessionStorage.removeItem(HELD_CODE_KEY);
      return null;
    }
    return code;
  } catch {
    return null;
  }
}

function dropCode(): void {
  try {
    sessionStorage.removeItem(HELD_CODE_KEY);
  } catch {
    // Nothing held.
  }
}

/**
 * Where the desktop app sends the browser when it opens the account area: `?next=<path>` and
 * `#code=<code>`, a single-use code the backend issued the app a moment ago.
 *
 * The code rides in the fragment because a fragment is never sent to a server or in a Referer,
 * and it is cleared from the address bar before anything else happens, so it does not survive in
 * history either. A missing or spent code is not an error page: it goes to sign-in with the same
 * `next`, so the user still ends up where the app was taking them.
 *
 * The page names the account and asks before it spends the code. A code arrives in a link that
 * anyone can send, so signing straight in would let a stranger put this browser on their own
 * account, and whatever the user then bought or typed would land there. A browser already signed
 * in as that same account goes straight on.
 */
export const AppSignIn: React.FC = () => {
  const t = useUserMessages();
  const router = useRouter();
  const locale = useLocale();
  const params = useSearchParams();
  const next = safeNextPath(params.get('next'), ROUTES.user);
  const [stage, setStage] = useState<Stage>({ kind: 'loading' });
  // Strict mode runs the effect twice, and the second run would find the fragment already gone.
  const started = useRef(false);

  const toSignIn = React.useCallback(
    (reason?: string) => {
      const query = new URLSearchParams({ next, ...(reason ? { reason } : {}) });
      router.replace(`${localizePath(locale, ROUTES.signIn)}?${query.toString()}`);
    },
    [next, locale, router]
  );

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const fromHash = new URLSearchParams(window.location.hash.slice(1)).get('code');
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    if (fromHash) holdCode(fromHash);
    // The language switcher never carries the code into another URL, so a reader who changes
    // language on the confirm card arrives here without it; this tab still holds it.
    const code = fromHash ?? heldCode();

    if (!code) {
      toSignIn('handoff');
      return;
    }
    Promise.all([
      api.previewHandoff(code),
      api.me().then(
        (me) => me.email,
        (err: unknown) => {
          // A stale hint would keep offering a user menu for a session that is gone.
          if (err instanceof ApiError && err.isUnauthorized) {
            markSignedOut();
            return null;
          }
          // Offline, a 5xx: not "signed out", and the card says it does not know.
          return undefined;
        }
      ),
    ])
      .then(([{ email }, current]) => {
        if (current && current.toLowerCase() === email.toLowerCase()) {
          // `api.me()` just proved the session; the hint cookie the proxy reads may be missing.
          dropCode();
          markSignedIn();
          router.replace(localizePath(locale, next));
          return;
        }
        setStage({ kind: 'confirm', code, email, current });
      })
      // Only a refused code is "the link expired"; an unreachable server is not the link's fault.
      .catch((err: unknown) => {
        // A 429 is not the code's fault, and the code may still work a minute later.
        const refused =
          err instanceof ApiError && err.status >= 400 && err.status < 500 && err.status !== 429;
        if (refused) dropCode();
        toSignIn(refused ? 'handoff' : 'handoff-retry');
      });
  }, [next, locale, router, toSignIn]);

  if (stage.kind !== 'confirm') {
    return (
      <div
        role="status"
        className="flex w-full max-w-[26rem] flex-col items-center gap-3 rounded-2xl border border-border bg-card p-8 text-center shadow-elevation-2"
      >
        <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
        <p className="text-sm font-medium">{t.appSignIn.signingIn}</p>
      </div>
    );
  }

  const { code, email, current } = stage;
  const strong = (value: string) => (
    <strong className="font-medium text-foreground">{value}</strong>
  );

  const proceed = () => {
    setStage({ kind: 'signing' });
    api
      .exchangeHandoff(code)
      .then(() => {
        dropCode();
        markNewSignIn();
        router.replace(localizePath(locale, next));
      })
      .catch((err: unknown) => {
        // As for the preview: only a refusal means the link is spent. A network blip, a 5xx or a
        // 429 leaves the code held, so coming back to this page can still use it.
        const refused =
          err instanceof ApiError && err.status >= 400 && err.status < 500 && err.status !== 429;
        if (refused) dropCode();
        toSignIn(refused ? 'handoff' : 'handoff-retry');
      });
  };

  // Not this account: keep whoever is signed in here, or offer a plain sign-in.
  const cancel = () => {
    dropCode();
    if (!current) return toSignIn('switch');
    markSignedIn();
    router.replace(localizePath(locale, next));
  };

  return (
    <AuthCard
      title={t.appSignIn.confirmTitle}
      description={formatNodes(t.appSignIn.confirmBody, { email: strong(email) })}
    >
      {current === undefined && (
        <p className="mb-4 rounded-lg border border-border bg-muted/40 p-3 text-sm text-muted-foreground">
          {formatNodes(t.appSignIn.unknownCurrent, { email: strong(email) })}
        </p>
      )}
      {current && (
        <p className="mb-4 rounded-lg border border-border bg-muted/40 p-3 text-sm text-muted-foreground">
          {formatNodes(t.appSignIn.switchNote, { current: strong(current), email: strong(email) })}
        </p>
      )}
      <div className="flex flex-col gap-2">
        <Button size="lg" className="w-full" onClick={proceed} autoFocus>
          {t.appSignIn.continue}
        </Button>
        <Button size="lg" variant="ghost" className="w-full" onClick={cancel}>
          {current ? t.appSignIn.stay : t.appSignIn.notYou}
        </Button>
      </div>
    </AuthCard>
  );
};
