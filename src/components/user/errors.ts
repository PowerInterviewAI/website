import { format } from '@/i18n/format';
import type { Messages } from '@/i18n/messages';
import { ApiError } from '@/lib/api/client';
import { MAX_USERNAME_LENGTH } from '@/lib/api/types';

/**
 * The message to show for a failed call, in the reader's language. The backend writes English, so
 * the failures every form meets are recognised by their code and said from the catalogue; anything
 * else specific (an alias naming the registered address, say) is shown as the backend wrote it,
 * which beats a generic line that loses the reason.
 */
export function errorMessage(t: Messages['user'], err: unknown): string {
  if (err instanceof UserFacingError) return err.message;
  if (err instanceof ApiError) {
    if (err.isNetwork) return t.errors.network;
    if (err.status >= 500) return t.errors.generic;
    // The API's 429 message is English; this is the one status every form can hit, so it is ours.
    if (err.status === 429) return t.errors.tooManyAttempts;
    if (err.code === 'BAD_RESPONSE') return t.errors.generic;
    if (err.status === 422) return validationMessage(t, err);
    if (err.code === 'INVALID_CREDENTIALS') return t.errors.invalidCredentials;
    if (err.code === 'INACTIVE_USER') return t.errors.inactiveAccount;
    if (err.code === 'INVALID_VERIFICATION_CODE') return t.errors.invalidCode;
    if (/disposable email/i.test(err.message)) return t.errors.disposableEmail;
    if (err.code === 'CONFLICT') {
      const registered = /registered as (\S+)\. Sign in/.exec(err.message)?.[1];
      if (registered) return format(t.errors.emailTakenAs, { email: registered });
      if (/same email already exists/i.test(err.message)) return t.errors.emailTaken;
    }
    if (/^Current password is incorrect/.test(err.message)) return t.errors.currentPasswordWrong;
    // "Failed to ..." is the backend's wording for an upstream it could not reach (the payment
    // provider): nothing the reader can act on beyond trying again.
    if (/^Failed to /.test(err.message)) return t.errors.generic;
    if (err.message && err.message !== 'Network error') return err.message;
  }
  return t.errors.generic;
}

/**
 * A refused field. Under `/api/auth/` the backend answers `detail.message`, one English sentence
 * for the person filling in the form: the rules every form meets are said from the catalogue, any
 * other sentence as written. Elsewhere a 422 is FastAPI's list of pydantic errors (`VALIDATION_ERROR`),
 * whose wording is for developers, except a validator's own `Value error, ...` sentence.
 */
function validationMessage(t: Messages['user'], err: ApiError): string {
  const message =
    err.code === 'VALIDATION_ERROR' ? /^Value error, (.+)/.exec(err.message)?.[1] : err.message;
  // No sentence at all, only the status line (`toApiError`'s fallback).
  if (!message || /^Unprocessable (Entity|Content)$/i.test(message)) return t.errors.generic;
  if (/disposable email/i.test(message)) return t.errors.disposableEmail;
  if (/^Enter a name/i.test(message)) return t.overview.nameRequired;
  if (/^Use a name of at most/i.test(message))
    return format(t.overview.nameTooLong, { max: MAX_USERNAME_LENGTH });
  if (/e-?mail/i.test(message)) return t.errors.invalidEmail;
  return message;
}

/** The sign-in was answered, and the answer was that the password (or the account) is wrong. */
export const isWrongPassword = (err: unknown): boolean =>
  err instanceof ApiError && err.code === 'INVALID_CREDENTIALS';

/** An error whose message is already translated copy, thrown by a step for its form to show. */
export class UserFacingError extends Error {}
