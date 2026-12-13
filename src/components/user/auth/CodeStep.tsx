'use client';

import React, { useEffect, useId, useState } from 'react';

import { Label, Textarea } from '@/components/ui/input';
import { useCooldown } from '@/hooks/user/useCooldown';
import { useUserMessages } from '@/i18n/UserMessagesProvider';
import { format } from '@/i18n/format';

import { errorMessage } from '../errors';
import { FormAlert, SubmitButton } from '../form';

const RESEND_COOLDOWN_SECONDS = 60;

/**
 * Paste the emailed code. It is a signed token, not six digits, so it is a textarea that takes
 * a paste rather than an OTP box. The notice is conditional on purpose: the backend answers
 * the same whether or not the address can receive a code, and the page must not undo that.
 */
export const CodeStep: React.FC<{
  notice: string;
  verifyLabel: string;
  verifyingLabel: string;
  onVerify: (code: string) => Promise<void>;
  onResend: () => Promise<void>;
  onChangeEmail: () => void;
  changeEmailLabel: string;
  /** Back here because the verified code ran out: say so, and let a new one be sent at once. */
  expired?: boolean;
}> = ({
  notice,
  verifyLabel,
  verifyingLabel,
  onVerify,
  onResend,
  onChangeEmail,
  changeEmailLabel,
  expired = false,
}) => {
  const t = useUserMessages();
  const id = useId();
  const [code, setCode] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(expired ? t.errors.invalidCode : null);
  const [info, setInfo] = useState<string | null>(null);
  // The first email has only just gone out, unless the reader is back because its code expired.
  const cooldown = useCooldown(RESEND_COOLDOWN_SECONDS);
  const startCooldown = cooldown.start;
  useEffect(() => {
    if (!expired) startCooldown();
  }, [expired, startCooldown]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError(null);
    setInfo(null);
    try {
      // A code has no spaces in it, but a mail client can wrap it over several lines.
      await onVerify(code.replace(/\s+/g, ''));
    } catch (err) {
      setError(errorMessage(t, err));
      setPending(false);
    }
  };

  // Disabled while in flight: a double click otherwise sends two emails and spends the
  // per-caller rate limit twice.
  const [resending, setResending] = useState(false);
  const resend = async () => {
    if (resending) return;
    setResending(true);
    setError(null);
    setInfo(null);
    try {
      await onResend();
      cooldown.start();
      setInfo(t.signUp.resent);
    } catch (err) {
      setError(errorMessage(t, err));
    } finally {
      setResending(false);
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <p id={`${id}-notice`} className="text-sm text-muted-foreground">
        {notice}
      </p>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id}>{t.fields.code}</Label>
        <Textarea
          id={id}
          name="code"
          autoComplete="one-time-code"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoFocus
          required
          rows={3}
          className="font-mono text-base sm:text-xs"
          placeholder={t.signUp.codePlaceholder}
          aria-describedby={`${id}-notice`}
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
      </div>
      <FormAlert>{error}</FormAlert>
      <FormAlert tone="success">{info}</FormAlert>
      <SubmitButton pending={pending} pendingLabel={verifyingLabel} disabled={!code.trim()}>
        {verifyLabel}
      </SubmitButton>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <button
          type="button"
          onClick={onChangeEmail}
          className="rounded font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {changeEmailLabel}
        </button>
        <button
          type="button"
          onClick={resend}
          disabled={!cooldown.ready || resending}
          className="rounded font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:text-muted-foreground disabled:no-underline"
        >
          {cooldown.ready ? t.signUp.resend : format(t.signUp.resendIn, { seconds: cooldown.left })}
        </button>
      </div>
    </form>
  );
};
