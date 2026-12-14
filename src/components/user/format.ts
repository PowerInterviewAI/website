import { LOCALE_META, type Locale } from '@/i18n/config';
import { format, pluralize } from '@/i18n/format';
import type { Messages } from '@/i18n/messages';
import type { Credits, PaymentPlan } from '@/lib/api/types';

type UserCopy = Messages['user'];

/** Credits the free trial spends per minute: backend `CREDITS_PER_MINUTE`. */
export const CREDITS_PER_MINUTE = 10;

/** What a new account starts with: backend `TRIAL_INITIAL_CREDITS`, 15 minutes. */
const TRIAL_CREDITS = 15 * CREDITS_PER_MINUTE;

/** What one started with until 9 December 2026. Those accounts kept the balance they had. */
const OLD_TRIAL_CREDITS = 30 * CREDITS_PER_MINUTE;

/**
 * What this balance started from. The backend does not say, so it is read off the balance: more
 * than today's grant can only be the old one. An old account below that reads as a new one.
 */
export const trialGrant = (freeCredits: number): number =>
  freeCredits > TRIAL_CREDITS ? OLD_TRIAL_CREDITS : TRIAL_CREDITS;

const DAY_MS = 24 * 60 * 60 * 1000;

export function formatDate(locale: string, value: number | string | null | undefined): string {
  if (value === null || value === undefined) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(date);
}

export function formatDateTime(locale: string, value: number | string | null | undefined): string {
  if (value === null || value === undefined) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}

export function formatMoney(locale: string, amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * NOWPayments codes fuse the token and its network (`usdttrc20`); wallets and exchanges
 * write them apart, as `USDT (TRC20)`.
 */
const NETWORK_SUFFIX = /^(usdt|usdc|dai|busd)(trc20|erc20|bsc|sol|matic|polygon|arb|op|ton|base)$/;

export function cryptoTicker(currency: string | null): string {
  const code = (currency ?? '').toLowerCase();
  const m = NETWORK_SUFFIX.exec(code);
  return m ? `${m[1].toUpperCase()} (${m[2].toUpperCase()})` : code.toUpperCase();
}

/**
 * A crypto amount with every digit and never in exponent form: `String(0.0000005)` is `5e-7`,
 * which a wallet will not take from a copied amount or a payment URI.
 */
export function plainAmount(amount: number): string {
  return amount.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 20 });
}

export function formatCrypto(amount: number | null | undefined, currency: string | null): string {
  if (amount === null || amount === undefined) return '';
  return `${plainAmount(amount)} ${cryptoTicker(currency)}`.trim();
}

export function planName(t: UserCopy, plan: PaymentPlan | string | null | undefined): string {
  if (plan === 'monthly' || plan === 'quarterly' || plan === 'yearly') return t.plans[plan];
  // Orders from before subscriptions bought credits, not time.
  if (plan === 'starter' || plan === 'pro' || plan === 'enterprise') return t.plans.creditPack;
  return t.plans.other;
}

/** Whole days left, rounded up, so the last day reads "1 day" rather than "0 days". */
export function daysLeft(expiresAt: number, now: number): number {
  return Math.max(0, Math.ceil((expiresAt - now) / DAY_MS));
}

export type PlanState = 'active' | 'trial' | 'expired';

/**
 * Active while the pass has time left, expired once one has ended, and the free trial
 * otherwise. Read off the clock as well as `subscribed`, which is only as fresh as the request.
 */
export function planState(credits: Credits, now: number): PlanState {
  const expiresAt = credits.subscription_expires_at;
  if (credits.subscribed && expiresAt !== null && expiresAt > now) return 'active';
  if (expiresAt !== null) return 'expired';
  return 'trial';
}

/** A trial nobody has used yet: no interview has run, so the app is likely not installed. */
export const isUntouchedTrial = (credits: Credits, now: number): boolean =>
  planState(credits, now) === 'trial' && credits.free_credits === trialGrant(credits.free_credits);

/** The free time left, in the locale: "42 minutes", "1 hour 5 minutes", "less than a minute". */
export function freeTimeLabel(t: UserCopy, locale: Locale, freeCredits: number): string {
  const minutes = Math.floor(freeCredits / CREDITS_PER_MINUTE);
  if (minutes <= 0) return t.duration.lessThanMinute;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const parts: string[] = [];
  if (hours > 0) parts.push(format(pluralize(locale, hours, t.duration.hours), { count: hours }));
  if (rest > 0) parts.push(format(pluralize(locale, rest, t.duration.minutes), { count: rest }));
  return parts.join(LOCALE_META[locale].space);
}

/** "mm:ss" or "h:mm:ss" for a countdown. */
export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

/**
 * A payment status as the reader should see it. `pending` is the backend's own state before the
 * provider has an order, which to the buyer is the same as waiting for their payment; anything
 * the catalogue does not know yet shows as the raw status rather than nothing.
 */
export function statusLabel(t: UserCopy, status: string): string {
  const labels = t.status as Record<string, string>;
  return labels[status] ?? (status === 'pending' ? t.status.waiting : status);
}
