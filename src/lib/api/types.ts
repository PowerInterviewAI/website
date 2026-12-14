/**
 * Response shapes of the backend endpoints the user area calls, mirrored by hand from
 * `backend/app/schemas/payment.py`, `backend/app/models/payment.py` and `models/user.py`.
 * There is no shared package between the repos; when a field changes there, change it here.
 */

export type PaymentPlan = 'monthly' | 'quarterly' | 'yearly' | 'starter' | 'pro' | 'enterprise';

/** The passes on sale. The credit packs only appear on orders placed before subscriptions. */
export type PassPlan = 'monthly' | 'quarterly' | 'yearly';

export const PASS_PLANS: readonly PassPlan[] = ['monthly', 'quarterly', 'yearly'];

export const isPassPlan = (value: unknown): value is PassPlan =>
  typeof value === 'string' && (PASS_PLANS as readonly string[]).includes(value);

/** NOWPayments statuses as the backend stores them. Unknown values fall through as raw text. */
export type PaymentStatus =
  | 'waiting'
  | 'confirming'
  | 'confirmed'
  | 'sending'
  | 'partially_paid'
  | 'finished'
  | 'failed'
  | 'refunded'
  | 'expired';

export interface Me {
  _id?: string;
  id?: string;
  username: string;
  email: string;
  role: string;
  created_at?: number | null;
}

export interface Credits {
  /** Legacy spendable balance; see CreditBalanceResponse in the backend. */
  credits: number;
  /** The free time left, in credits. */
  free_credits: number;
  subscribed: boolean;
  /** Unix ms; null for an account that never subscribed. */
  subscription_expires_at: number | null;
  subscription_plan: PaymentPlan | null;
}

export interface Currency {
  code: string;
  name: string;
  logo_url: string;
  priority: number;
}

export interface CreatedPayment {
  payment_id: string;
  pay_address: string;
  pay_amount: number;
  pay_currency: string;
  price_amount: number;
  price_currency: string;
  order_id: string;
  payment_url: string;
  expiration_estimate_date: string | null;
}

export interface PaymentStatusResponse {
  payment_id: string;
  order_id: string;
  payment_status: PaymentStatus | string;
  pay_address: string;
  pay_amount: number;
  pay_currency: string;
  price_amount: number;
  price_currency: string;
  actually_paid: number | null;
  outcome_amount: number | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface PaymentHistoryEntry {
  _id?: string;
  id?: string;
  plan: PaymentPlan;
  payment_id: string | null;
  order_id: string;
  status: PaymentStatus | string;
  pay_address: string | null;
  pay_amount: number | null;
  pay_currency: string | null;
  price_amount: number;
  credits_applied: boolean;
  created_at: number | null;
  /** Set on a follow-up payment that collects the rest of an underpaid order: the order's id. */
  root_payment_id?: string | null;
}

/** Statuses after which an order no longer changes on its own. */
export const TERMINAL_STATUSES: readonly string[] = ['finished', 'failed', 'expired', 'refunded'];

/** Statuses where the money has arrived and only confirmation is left. */
export const FUNDS_RECEIVED_STATUSES: readonly string[] = ['confirming', 'confirmed', 'sending'];

/** Mirrors the backend's MIN_PASSWORD_LENGTH for a password being set (sign-up, reset, change). */
export const MIN_PASSWORD_LENGTH = 8;
/**
 * Counted in characters (code points) as the backend does. `length` and the browser's `minLength`
 * count UTF-16 units, where an emoji is two, so they pass a password the backend then refuses.
 */
export const passwordTooShort = (value: string): boolean =>
  Array.from(value).length < MIN_PASSWORD_LENGTH;
/** The backend's MAX_USERNAME_LENGTH, applied at signup and rename. */
export const MAX_USERNAME_LENGTH = 64;

/** bcrypt reads only the first 72 bytes; the backend refuses a new password longer than that. */
export const MAX_PASSWORD_BYTES = 72;
export const passwordTooLong = (value: string): boolean =>
  new TextEncoder().encode(value).length > MAX_PASSWORD_BYTES;
