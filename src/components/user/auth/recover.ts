import { endSession } from '@/hooks/user/useSignOut';
import { api } from '@/lib/api/client';
import { markNewSignIn } from '@/lib/api/session';

import { isWrongPassword } from '../errors';

/**
 * Settles whether a sign-up or reset whose answer was lost went through, by signing in. `tried` are
 * the passwords those lost requests carried: the reader may have typed another since, so the one in
 * the form alone proves nothing. When an earlier one works it is changed to the one now in the form,
 * which is the password the reader will remember.
 *
 * The change can lose its answer too, so `password` joins `tried` before it is sent, and a session
 * opened for a change that then failed is ended: the form is about to say it did not work, and must
 * not leave the browser signed in behind it. If it cannot be ended the site says it is signed in.
 *
 * Resolves to whether this browser is now signed in with `password`. Throws whatever failed for any
 * reason but a refused password, which settles nothing: trying again picks up from there.
 */
export async function signInAfterLostAnswer(
  email: string,
  password: string,
  tried: string[]
): Promise<boolean> {
  for (const candidate of Array.from(new Set([password, ...tried]))) {
    try {
      await api.login(email, candidate);
    } catch (err) {
      if (isWrongPassword(err)) continue;
      throw err;
    }
    if (candidate !== password) {
      tried.push(password);
      try {
        await api.changePassword(candidate, password);
      } catch (err) {
        if (!(await endSession())) markNewSignIn();
        throw err;
      }
    }
    return true;
  }
  return false;
}
