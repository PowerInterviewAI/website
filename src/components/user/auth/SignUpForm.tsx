'use client';

import React, { useRef, useState } from 'react';

import { ROUTES } from '@/config/routes';
import { useAuthRedirect } from '@/hooks/user/useAuthRedirect';
import { useLocale } from '@/i18n/LocaleProvider';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { useUserMessages } from '@/i18n/UserMessagesProvider';
import { LOCALE_META } from '@/i18n/config';
import { format } from '@/i18n/format';
import { ApiError, api } from '@/lib/api/client';
import {
  MAX_USERNAME_LENGTH,
  MIN_PASSWORD_LENGTH,
  passwordTooLong,
  passwordTooShort,
} from '@/lib/api/types';
import { isMalformedEmail } from '@/lib/email';

import { UserFacingError, errorMessage } from '../errors';
import { Field, FormAlert, PasswordField, PasswordRule, SubmitButton } from '../form';
import { formatNodes } from '../formatNodes';
import { AuthCard } from './AuthCard';
import { CodeStep } from './CodeStep';
import { signInAfterLostAnswer } from './recover';

type Step = 'email' | 'code' | 'details';
const STEPS: Step[] = ['email', 'code', 'details'];

const LINK = 'font-medium text-primary underline-offset-4 hover:underline';

/**
 * Email, then the emailed code, then name and password - the app's own order. The backend
 * creates the account without a session, so the last step signs in straight after.
 */
export const SignUpForm: React.FC = () => {
  const t = useUserMessages();
  const locale = useLocale();
  const { finish, carry, toSignIn } = useAuthRedirect();
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  // Kept here so an expired code does not cost the reader what they had typed.
  const [name, setName] = useState('');
  const [codeExpired, setCodeExpired] = useState(false);

  // Checked here, before the request: a malformed address can only come back as a 422, and the
  // endpoint is rate limited per caller.
  const sendCode = async () => {
    const address = email.trim();
    if (isMalformedEmail(address)) throw new UserFacingError(t.errors.invalidEmail);
    await api.sendVerificationCode(address);
  };

  const toCode = () => {
    setCodeExpired(false);
    setStep('code');
  };

  return (
    <AuthCard
      title={t.signUp.title}
      description={step === 'email' ? t.signUp.description : undefined}
      step={{
        label: format(t.signUp.stepOf, { n: STEPS.indexOf(step) + 1, total: STEPS.length }),
        current: STEPS.indexOf(step) + 1,
        total: STEPS.length,
      }}
      footer={
        <>
          {t.signUp.haveAccount}
          {LOCALE_META[locale].space}
          <LocalizedLink href={`${ROUTES.signIn}${carry}`} prefetch={false} className={LINK}>
            {t.signUp.signIn}
          </LocalizedLink>
        </>
      }
    >
      {step === 'email' && (
        <EmailStep email={email} onEmail={setEmail} onSent={toCode} send={sendCode} />
      )}
      {step === 'code' && (
        <CodeStep
          notice={format(t.signUp.codeNotice, { email: email.trim() })}
          verifyLabel={t.signUp.verify}
          verifyingLabel={t.signUp.verifying}
          changeEmailLabel={t.signUp.changeEmail}
          onChangeEmail={() => setStep('email')}
          expired={codeExpired}
          onResend={sendCode}
          onVerify={async (value) => {
            try {
              await api.verifyEmailCode(email.trim(), value);
            } catch (err) {
              throw err instanceof ApiError && err.code === 'INVALID_VERIFICATION_CODE'
                ? new UserFacingError(t.signUp.invalidCode)
                : err;
            }
            setCode(value);
            setStep('details');
          }}
        />
      )}
      {step === 'details' && (
        <DetailsStep
          email={email.trim()}
          code={code}
          name={name}
          onName={setName}
          onDone={finish}
          onCreated={() => toSignIn('created')}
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
  onSent: () => void;
  send: () => Promise<void>;
}> = ({ email, onEmail, onSent, send }) => {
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
      <SubmitButton pending={pending} pendingLabel={t.signUp.sending}>
        {t.signUp.sendCode}
      </SubmitButton>
    </form>
  );
};

const DetailsStep: React.FC<{
  email: string;
  code: string;
  name: string;
  onName: (value: string) => void;
  onDone: () => void;
  onCreated: () => void;
  /** The verified code ran out while the form was being filled in: back to where a new one is sent. */
  onCodeExpired: () => void;
}> = ({ email, code, name, onName, onDone, onCreated, onCodeExpired }) => {
  const t = useUserMessages();
  // Passwords of earlier tries that may have created the account before their answer was lost.
  const maybeCreated = useRef<string[]>([]);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [mismatch, setMismatch] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    // `required` accepts a name of spaces, which the backend then refuses in English.
    if (!name.trim()) {
      setError(t.overview.nameRequired);
      return;
    }
    // `maxLength` stops typing past the limit, not a value set any other way.
    if (name.trim().length > MAX_USERNAME_LENGTH) {
      setError(format(t.overview.nameTooLong, { max: MAX_USERNAME_LENGTH }));
      return;
    }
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
      await api.signup(name.trim(), email, password, code);
    } catch (err) {
      const reason = err instanceof ApiError ? err.code : null;
      const codeExpired = reason === 'INVALID_VERIFICATION_CODE';
      if (err instanceof ApiError && err.isAmbiguous) maybeCreated.current.push(password);
      // "Already registered" after a lost answer is most likely this very sign-up, and so is an
      // expired code, which the backend checks first. The password settles it: if it signs in, the
      // account is theirs and there is nothing to report.
      if (maybeCreated.current.length > 0 && (codeExpired || reason === 'CONFLICT')) {
        try {
          // Refused, it is not this sign-up's account: what the backend said stands.
          if (await signInAfterLostAnswer(email, password, maybeCreated.current)) return onDone();
        } catch (signInErr) {
          // Nothing settled, so say this one and let the reader try again.
          setError(errorMessage(t, signInErr));
          setPending(false);
          return;
        }
      }
      if (codeExpired) return onCodeExpired();
      setError(errorMessage(t, err));
      setPending(false);
      return;
    }
    // The account exists whatever happens next, so a failed sign-in must not leave the form up:
    // submitting it again would try to create the account a second time.
    try {
      await api.login(email, password);
      onDone();
    } catch {
      onCreated();
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      {/* Lets a password manager file the new password under the right account. */}
      <input type="email" name="email" autoComplete="username" value={email} readOnly hidden />
      <Field
        label={t.fields.name}
        name="name"
        autoComplete="name"
        autoFocus
        required
        maxLength={MAX_USERNAME_LENGTH}
        value={name}
        onChange={(e) => onName(e.target.value)}
      />
      <PasswordField
        label={t.fields.password}
        name="new-password"
        autoComplete="new-password"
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
      <SubmitButton pending={pending} pendingLabel={t.signUp.creating}>
        {t.signUp.create}
      </SubmitButton>
      <p className="text-center text-xs leading-relaxed text-muted-foreground">
        {formatNodes(t.signUp.consent, {
          terms: (
            <LocalizedLink href={ROUTES.terms} prefetch={false} target="_blank" className={LINK}>
              {t.signUp.terms}
            </LocalizedLink>
          ),
          privacy: (
            <LocalizedLink href={ROUTES.privacy} prefetch={false} target="_blank" className={LINK}>
              {t.signUp.privacy}
            </LocalizedLink>
          ),
        })}
      </p>
    </form>
  );
};
