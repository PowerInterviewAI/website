/**
 * The site's own record that this browser is signed in.
 *
 * The real session is the backend's httpOnly cookie on the API's host, which neither page
 * scripts nor this site's proxy can read. This hint is what lets the header show the user menu
 * and `src/proxy.ts` send a signed-out visitor to sign-in without a request to the API. It
 * proves nothing: a stale hint meets a 401 on the first API call, which clears it.
 *
 * Imports only the import-free `@/i18n/config` and `@/config/routes`: `src/proxy.ts` reads
 * `SIGNED_IN_COOKIE`.
 */
import { ROUTES } from '@/config/routes';
import { stripLocale } from '@/i18n/config';

export const SIGNED_IN_COOKIE = 'pia_signed_in';

// The backend's session lifetime (SESSION_EXPIRE_HOURS), sliding the same way: the backend counts
// from the last request, and `refreshSignedIn` renews this on every successful one, so the hint
// outlives the session by days at most rather than weeks.
const MAX_AGE_SECONDS = 7 * 24 * 60 * 60;

/**
 * Renews the hint after a request only a live session gets answered, if it is set: the backend's
 * session slides with every such request, so this must too, or a reader who only opens the header menu for a week is
 * sent to sign-in with a live session. Quiet, since nothing changed that a listener cares about.
 */
export function refreshSignedIn(): void {
  if (isMarkedSignedIn()) writeHint();
}

function writeHint(): void {
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${SIGNED_IN_COOKIE}=1; Path=/; Max-Age=${MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
}

export function markSignedIn(): void {
  writeHint();
  window.dispatchEvent(new Event(SIGNED_IN_EVENT));
}

const STAMP_KEY = 'pia_signed_in_at';

/**
 * A new sign-in, as opposed to `markSignedIn`, which also restores a missing hint for a session
 * that was already there: the account may have changed, so other tabs must not keep the old one.
 */
export function markNewSignIn(): void {
  try {
    localStorage.setItem(STAMP_KEY, `${Date.now()}-${Math.random()}`);
  } catch {
    // Storage refused: other tabs notice the change on their next load instead.
  }
  markSignedIn();
}

/** Changes with every new sign-in in this browser. Says nothing about who signed in. */
export function signInStamp(): string | null {
  try {
    return localStorage.getItem(STAMP_KEY);
  } catch {
    return null;
  }
}

export function markSignedOut(): void {
  document.cookie = `${SIGNED_IN_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
  window.dispatchEvent(new Event(SIGNED_IN_EVENT));
}

export function isMarkedSignedIn(): boolean {
  return document.cookie.split('; ').some((part) => part === `${SIGNED_IN_COOKIE}=1`);
}

/** Fired on this window when the hint changes, so the header updates without a reload. */
export const SIGNED_IN_EVENT = 'pia:signed-in-change';

// The sign-in steps, which a `next` never leads back into (see `safeNextPath`).
const AUTH_PATHS = new Set<string>([
  ROUTES.signIn,
  ROUTES.signUp,
  ROUTES.forgotPassword,
  ROUTES.appSignIn,
]);

/**
 * A `next` parameter is only ever a path on this site. Anything else - an absolute URL, a
 * protocol-relative `//evil.example`, a backslash trick, or `/\t/evil.example` (URL parsing drops
 * tabs and newlines, leaving `//evil.example`) - would make sign-in an open redirect. So the
 * value is resolved the way the browser will resolve it, and must stay on this origin.
 * Returns the locale-neutral path, or the fallback.
 */
export function safeNextPath(value: string | null | undefined, fallback: string): string {
  if (!value || !value.startsWith('/')) return fallback;
  const base = 'https://next.invalid';
  try {
    const url = new URL(value, base);
    if (url.origin !== base) return fallback;
    // Locale-neutral, since every caller localizes it: `/ru/account` would become `/ru/ru/account`.
    // Stripped first and checked after: `/ru//evil.example` only becomes `//evil.example` once the
    // locale is gone. Dot segments collapse during parsing too (`/.//evil.example`). A path that
    // starts with two slashes (or a slash and a backslash) is never one of ours, and the router
    // follows one off-site.
    const path = stripLocale(url.pathname);
    if (/^\/[/\\]/.test(path)) return fallback;
    // Never back into a sign-in step: the page that read `next` would replace itself with itself
    // and keep its spinner up (`/app-sign-in`), or forward a signed-in reader to a form again.
    if (AUTH_PATHS.has(path.replace(/\/+$/, ''))) return fallback;
    return path + url.search + url.hash;
  } catch {
    return fallback;
  }
}
