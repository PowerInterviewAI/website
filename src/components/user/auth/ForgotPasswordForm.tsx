'use client';

import React, { useRef, useState } from 'react';

import { ROUTES } from '@/config/routes';
import { useAuthRedirect } from '@/hooks/user/useAuthRedirect';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { useUserMessages } from '@/i18n/UserMessagesProvider';
import { format } from '@/i18n/format';
import { ApiError, api } from '@/lib/api/client';
import { MIN_PASSWORD_LENGTH, passwordTooLong, passwordTooShort } from '@/lib/api/types';
import { isMalformedEmail } from '@/lib/email';

import { UserFacingError, errorMessage } from '../errors';
import { Field, FormAlert, PasswordField, PasswordRule, SubmitButton } from '../form';
import { AuthCard } from './AuthCard';
import { CodeStep } from './CodeStep';
import { signInAfterLostAnswer } from './recover';

type Step = 'email' | 'code' | 'password';
const STEPS: Step[] = ['email', 'code', 'password'];

/**
 * Email, code, new password. The code is checked before the password is asked for, so a
 * mistyped one fails before the user has typed a new password twice. A reset signs every
 * device out, so the last step signs this one back in.
 */
export const ForgotPasswordForm: React.FC = () => {
  const t = useUserMessages();
  const { finish, carry, toSignIn } = useAuthRedirect({ forward: false });
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [codeExpired, setCodeExpired] = useState(false);

  // Checked here, before the request: a malformed address can only come back as a 422, and the
  // endpoint is rate limited per caller.
  const send = async () => {
    const address = email.trim();
    if (isMalformedEmail(address)) throw new UserFacingError(t.errors.invalidEmail);
    await api.forgotPassword(address);
  };

  const toCode = () => {
    setCodeExpired(false);
    setStep('code');
  };

  return (
    <AuthCard
      title={t.forgot.title}
      description={step === 'email' ? t.forgot.description : undefined}
      step={{
        label: format(t.signUp.stepOf, { n: STEPS.indexOf(step) + 1, total: STEPS.length }),
        current: STEPS.indexOf(step) + 1,
        total: STEPS.length,
      }}
      footer={
        <LocalizedLink
          href={`${ROUTES.signIn}${carry}`}
          prefetch={false}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {t.forgot.backToSignIn}
        </LocalizedLink>
      }
    >
      {step === 'email' && (
        <EmailStep email={email} onEmail={setEmail} send={send} onSent={toCode} />
      )}
      {step === 'code' && (
        <CodeStep
          notice={format(t.forgot.codeNotice, { email: email.trim() })}
          verifyLabel={t.forgot.verify}
          verifyingLabel={t.forgot.verifying}
          changeEmailLabel={t.signUp.changeEmail}
          onChangeEmail={() => setStep('email')}
          expired={codeExpired}
          onResend={send}
          onVerify={async (value) => {
            try {
              await api.verifyResetCode(email.trim(), value);
            } catch (err) {
              throw err instanceof ApiError && err.code === 'INVALID_VERIFICATION_CODE'
                ? new UserFacingError(t.forgot.invalidCode)
                : err;
            }
            setCode(value);
            setStep('password');
          }}
        />
      )}
      {step === 'password' && (
        <PasswordStep
          email={email.trim()}
          code={code}
          onDone={finish}
          onPasswordSet={() => toSignIn('reset')}
          onCodeExpired={() => {
            setCodeExpired(true);
            setStep('code');
          }}
        />
      )}
    </AuthCard>
  );
};

const EmailStep: React.FC<{
  email: string;
  onEmail: (value: string) => void;
  send: () => Promise<void>;
  onSent: () => void;
}> = ({ email, onEmail, send, onSent }) => {
  const t = useUserMessages();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      await send();
      onSent();
    } catch (err) {
      setError(errorMessage(t, err));
      setPending(false);
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <Field
        label={t.fields.email}
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoFocus
        required
        maxLength={254}
        value={email}
        onChange={(e) => onEmail(e.target.value)}
      />
      <FormAlert>{error}</FormAlert>
      <SubmitButton pending={pending} pendingLabel={t.forgot.sending}>
        {t.forgot.send}
      </SubmitButton>
    </form>
  );
};

const PasswordStep: React.FC<{
  email: string;
  code: string;
  onDone: () => void;
  onPasswordSet: () => void;
  /** The verified code ran out while the password was being chosen: back to where a new one is sent. */
  onCodeExpired: () => void;
}> = ({ email, code, onDone, onPasswordSet, onCodeExpired }) => {
  const t = useUserMessages();
  // Passwords of earlier tries that may have been set, which spends the code, before the answer was lost.
  const maybeSet = useRef<string[]>([]);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [mismatch, setMismatch] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (passwordTooShort(password)) {
      setError(format(t.fields.passwordHint, { min: MIN_PASSWORD_LENGTH }));
      return;
    }
    if (passwordTooLong(password)) {
      setError(t.errors.passwordTooLong);
      return;
    }
    if (password !== confirm) {
      setMismatch(true);
      return;
    }
    setPending(true);
    setError(null);
    try {
      await api.resetPassword(email, code, password);
    } catch (err) {
      if (err instanceof ApiError && err.isAmbiguous) maybeSet.current.push(password);
      if (err instanceof ApiError && err.code === 'INVALID_VERIFICATION_CODE') {
        // A spent code after a lost answer: if the password it carried signs in, the reset worked.
        if (maybeSet.current.length > 0) {
          try {
            if (await signInAfterLostAnswer(email, password, maybeSet.current)) return onDone();
          } catch (signInErr) {
            // Nothing settled, so say this one and let the reader try again.
            setError(errorMessage(t, signInErr));
            setPending(false);
            return;
          }
        }
        return onCodeExpired();
      }
      setError(errorMessage(t, err));
      setPending(false);
      return;
    }
    // The password has changed whatever happens next, so a failed sign-in is not an error
    // about the reset: send them to the sign-in form instead.
    try {
      await api.login(email, password);
      onDone();
    } catch {
      onPasswordSet();
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <input type="email" name="email" autoComplete="username" value={email} readOnly hidden />
      <PasswordField
        label={t.fields.newPassword}
        name="new-password"
        autoComplete="new-password"
        autoFocus
        required
        minLength={MIN_PASSWORD_LENGTH}
        hint={
          <PasswordRule met={!passwordTooShort(password)}>
            {format(t.fields.passwordHint, { min: MIN_PASSWORD_LENGTH })}
          </PasswordRule>
        }
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          setMismatch(false);
        }}
      />
      <PasswordField
        label={t.fields.confirmPassword}
        name="confirm-password"
        autoComplete="new-password"
        required
        value={confirm}
        error={mismatch ? t.errors.passwordsDoNotMatch : null}
        onChange={(e) => {
          setConfirm(e.target.value);
          setMismatch(false);
        }}
      />
      <FormAlert>{error}</FormAlert>
      <SubmitButton pending={pending} pendingLabel={t.forgot.saving}>
        {t.forgot.save}
      </SubmitButton>
    </form>
  );
};
