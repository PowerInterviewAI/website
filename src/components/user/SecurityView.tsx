'use client';

import React, { useState } from 'react';

import { LogOut } from 'lucide-react';

import { ROUTES } from '@/config/routes';
import { useApi } from '@/hooks/user/useApi';
import { useSessionExpired } from '@/hooks/user/useSessionExpired';
import { useSignOut } from '@/hooks/user/useSignOut';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { useUserMessages } from '@/i18n/UserMessagesProvider';
import { format } from '@/i18n/format';
import { ApiError, api } from '@/lib/api/client';
import { MIN_PASSWORD_LENGTH, passwordTooLong, passwordTooShort } from '@/lib/api/types';

import { errorMessage } from './errors';
import { FormAlert, PasswordField, PasswordRule, SubmitButton } from './form';
import { PageHeader, Panel } from './states';

export const SecurityView: React.FC = () => {
  const t = useUserMessages();
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t.security.title} description={t.security.description} />
      <ChangePassword />
      <SignOutPanel />
    </div>
  );
};

const ChangePassword: React.FC = () => {
  const t = useUserMessages();
  // For the hidden username field a password manager files the new password under.
  const me = useApi(api.me);
  const onExpired = useSessionExpired();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [mismatch, setMismatch] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaved(false);
    setError(null);
    if (passwordTooShort(next)) {
      setError(format(t.fields.passwordHint, { min: MIN_PASSWORD_LENGTH }));
      return;
    }
    if (passwordTooLong(next)) {
      setError(t.errors.passwordTooLong);
      return;
    }
    if (next !== confirm) {
      setMismatch(true);
      return;
    }
    setPending(true);
    setError(null);
    try {
      await api.changePassword(current, next);
      setCurrent('');
      setNext('');
      setConfirm('');
      setSaved(true);
    } catch (err) {
      // A wrong current password is a 400; a 401 here is always the session itself.
      if (err instanceof ApiError && err.isUnauthorized) {
        onExpired();
        return;
      }
      setError(errorMessage(t, err));
    } finally {
      setPending(false);
    }
  };

  return (
    <Panel split title={t.security.passwordTitle} description={t.security.passwordBody}>
      <form onSubmit={submit} className="flex max-w-md flex-col gap-5">
        <input
          type="email"
          name="email"
          autoComplete="username"
          value={me.data?.email ?? ''}
          readOnly
          hidden
        />
        <PasswordField
          label={t.fields.currentPassword}
          name="current-password"
          autoComplete="current-password"
          required
          maxLength={128}
          value={current}
          onChange={(e) => setCurrent(e.target.value)}
          labelAside={
            <LocalizedLink
              href={`${ROUTES.forgotPassword}?next=${encodeURIComponent(ROUTES.userSecurity)}`}
              prefetch={false}
              className="text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              {t.signIn.forgot}
            </LocalizedLink>
          }
        />
        <PasswordField
          label={t.fields.newPassword}
          name="new-password"
          autoComplete="new-password"
          required
          minLength={MIN_PASSWORD_LENGTH}
          hint={
            <PasswordRule met={!passwordTooShort(next)}>
              {format(t.fields.passwordHint, { min: MIN_PASSWORD_LENGTH })}
            </PasswordRule>
          }
          value={next}
          onChange={(e) => {
            setNext(e.target.value);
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
        {/* `empty:-mt-5` takes back the form's gap: the live regions stay mounted while silent. */}
        <FormAlert className="empty:-mt-5">{error}</FormAlert>
        <FormAlert tone="success" className="empty:-mt-5">
          {saved ? t.security.saved : null}
        </FormAlert>
        <SubmitButton pending={pending} pendingLabel={t.security.saving} className="sm:w-fit">
          {t.security.save}
        </SubmitButton>
      </form>
    </Panel>
  );
};

const SignOutPanel: React.FC = () => {
  const { security: t, menu } = useUserMessages();
  const { signOut, pending, failed } = useSignOut();
  return (
    <Panel split title={t.signOutTitle} description={t.signOutBody}>
      {/* One grid item: `split` lays the panel's children out in two columns. */}
      <div>
        <SubmitButton
          type="button"
          variant="outline"
          pending={pending}
          pendingLabel={t.signingOut}
          onClick={signOut}
          className="sm:w-fit"
        >
          <LogOut />
          {t.signOut}
        </SubmitButton>
        <FormAlert className="mt-4 empty:mt-0">{failed ? menu.signOutFailed : null}</FormAlert>
      </div>
    </Panel>
  );
};
