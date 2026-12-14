import { ENV } from '@/config/constants';
import { refreshSignedIn } from '@/lib/api/session';

import type {
  CreatedPayment,
  Credits,
  Currency,
  Me,
  PassPlan,
  PaymentHistoryEntry,
  PaymentStatusResponse,
} from './types';

/**
 * The browser calls the backend directly, with its own httpOnly `session_token` cookie. Going
 * through a hero route instead would put every visitor behind the server's one IP, and the
 * backend rate-limits sign-up codes and password resets per caller IP.
 *
 * Needs the backend's `ALLOWED_ORIGINS` to list this site's origin: with it empty, CORS is `*`
 * without credentials and the cookie is never sent.
 */
const BASE = ENV.apiBaseUrl.replace(/\/+$/, '');

// A server that accepts the connection and never answers would otherwise hold a form's spinner up for
// good. Longer than the backend waits on its own upstreams.
const TIMEOUT_MS = 45_000;

// The coin list is two provider calls one after the other, 30 seconds each at most.
const CURRENCIES_TIMEOUT_MS = 75_000;

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }

  /** No HTTP answer at all: offline, DNS, a CORS refusal, a dead server or a timeout. */
  get isNetwork(): boolean {
    return this.status === 0;
  }

  get isUnauthorized(): boolean {
    return this.status === 401;
  }

  /**
   * The request may have been carried out even though it failed here: the answer was lost, or the
   * server broke after doing the work. Repeating a one-time step then reports a false failure.
   */
  get isAmbiguous(): boolean {
    return this.isNetwork || this.status >= 500 || this.code === 'BAD_RESPONSE';
  }
}

/**
 * The backend answers `{ detail: { error_code, message } }` for its own errors and
 * `{ detail: [{ msg, ... }] }` for a 422 from request validation.
 */
async function toApiError(response: Response): Promise<ApiError> {
  let code = 'HTTP_ERROR';
  let message = response.statusText;
  try {
    const body = (await response.json()) as { detail?: unknown };
    const detail = body.detail;
    if (Array.isArray(detail)) {
      const first = detail[0] as { msg?: string } | undefined;
      if (first?.msg) message = first.msg;
      code = 'VALIDATION_ERROR';
    } else if (detail && typeof detail === 'object') {
      const d = detail as { error_code?: string; message?: string };
      code = d.error_code ?? code;
      message = d.message ?? message;
    } else if (typeof detail === 'string') {
      message = detail;
    }
  } catch {
    // Not JSON: keep the status text.
  }
  return new ApiError(response.status, code, message);
}

/**
 * Calls the backend answers only for a live session, which each one slides: the hint follows them.
 * The public auth steps and the currency list answer anyone, so they say nothing about a session.
 */
function slidesSession(path: string): boolean {
  return (
    path.startsWith('/api/users/') ||
    path === '/api/auth/change-password' ||
    (path.startsWith('/api/payment/') && path !== '/api/payment/currencies')
  );
}

async function request<T>(
  method: 'GET' | 'POST' | 'PATCH',
  path: string,
  body?: unknown,
  { timeoutMs = TIMEOUT_MS, needsBody = true }: { timeoutMs?: number; needsBody?: boolean } = {}
): Promise<T> {
  let response: Response | undefined;
  let text = '';
  try {
    response = await fetch(`${BASE}${path}`, {
      method,
      credentials: 'include',
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: 'no-store',
      signal: AbortSignal.timeout?.(timeoutMs),
    });
    // Inside the same guard: a connection can also drop between the headers and the body.
    if (response.ok) text = await response.text();
  } catch {
    // Lost after a 2xx, the step is done and its cookie set; saying it failed would be wrong where
    // nothing reads the body.
    if (needsBody || !response?.ok) throw new ApiError(0, 'NETWORK_ERROR', 'Network error');
  }
  if (!response.ok) throw await toApiError(response);
  if (slidesSession(path)) refreshSignedIn();
  if (!text) return undefined as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    // A 200 that is not ours (a captive portal's HTML page): not the reader being offline.
    throw new ApiError(response.status, 'BAD_RESPONSE', 'Unexpected response');
  }
}

/** A sign-in step that is settled by its status: nothing here reads what these answer with. */
const authStep = (method: 'GET' | 'POST', path: string, body?: unknown): Promise<void> =>
  request<void>(method, path, body, { needsBody: false });

export const api = {
  login: (email: string, password: string) =>
    authStep('POST', '/api/auth/login', { email, password }),
  logout: () => authStep('GET', '/api/auth/logout'),
  /** The account a desktop-app code would sign in as, without spending the code. */
  previewHandoff: (code: string) =>
    request<{ email: string }>('POST', '/api/auth/handoff/preview', { code }),
  /** Trades a single-use code from the desktop app for a session in this browser. */
  exchangeHandoff: (code: string) => authStep('POST', '/api/auth/handoff/exchange', { code }),
  sendVerificationCode: (email: string) =>
    authStep('POST', '/api/auth/send-verification-code', { email }),
  verifyEmailCode: (email: string, code: string) =>
    authStep('POST', '/api/auth/verify-email-code', { email, code }),
  signup: (username: string, email: string, password: string, verificationCode: string) =>
    authStep('POST', '/api/auth/signup', {
      username,
      email,
      password,
      verification_code: verificationCode,
    }),
  forgotPassword: (email: string) => authStep('POST', '/api/auth/forgot-password', { email }),
  verifyResetCode: (email: string, code: string) =>
    authStep('POST', '/api/auth/verify-password-reset-code', { email, code }),
  resetPassword: (email: string, code: string, newPassword: string) =>
    authStep('POST', '/api/auth/reset-password', {
      email,
      code,
      new_password: newPassword,
    }),
  changePassword: (currentPassword: string, newPassword: string) =>
    authStep('POST', '/api/auth/change-password', {
      current_password: currentPassword,
      new_password: newPassword,
    }),
  me: () => request<Me>('GET', '/api/users/me'),
  updateUsername: (username: string) =>
    request<Me>('PATCH', '/api/users/me/username', { username }),
  credits: () => request<Credits>('GET', '/api/payment/credits'),
  currencies: () =>
    request<Currency[]>('GET', '/api/payment/currencies', undefined, {
      timeoutMs: CURRENCIES_TIMEOUT_MS,
    }),
  createPayment: (plan: PassPlan, payCurrency: string) =>
    request<CreatedPayment>('POST', '/api/payment/create', { plan, pay_currency: payCurrency }),
  paymentStatus: (paymentId: string) =>
    request<PaymentStatusResponse>('GET', `/api/payment/status/${encodeURIComponent(paymentId)}`),
  history: () => request<PaymentHistoryEntry[]>('GET', '/api/payment/history'),
};
