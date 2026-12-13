'use client';

import React, { useId, useState } from 'react';

import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2 } from 'lucide-react';

import { Button, type ButtonProps } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';
import { useUserMessages } from '@/i18n/UserMessagesProvider';
import { cn } from '@/lib/utils';

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string | null;
  hint?: React.ReactNode;
  /** Rendered at the end of the label row, e.g. "Forgot password?". */
  labelAside?: React.ReactNode;
  /** Rendered inside the input's box, at its end: the password toggle. */
  trailing?: React.ReactNode;
}

/** A labelled input whose error and hint are announced with it through `aria-describedby`. */
export const Field = React.forwardRef<HTMLInputElement, FieldProps>(
  ({ label, error, hint, labelAside, trailing, id, className, ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    return (
      <div className={cn('flex flex-col gap-1.5', className)}>
        <div className="flex items-baseline justify-between gap-3">
          <Label htmlFor={inputId}>{label}</Label>
          {labelAside}
        </div>
        <div className="relative">
          <Input
            ref={ref}
            id={inputId}
            aria-invalid={error ? true : undefined}
            aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
            className={cn(trailing && 'pr-11')}
            {...props}
          />
          {trailing}
        </div>
        {hint && (
          <p id={hintId} className="text-xs text-muted-foreground">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} className="text-xs font-medium text-destructive">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Field.displayName = 'Field';

/** A password field with a show/hide toggle inside the input's box. */
export const PasswordField = React.forwardRef<HTMLInputElement, Omit<FieldProps, 'type'>>(
  (props, ref) => {
    const t = useUserMessages().fields;
    const [visible, setVisible] = useState(false);
    return (
      <Field
        ref={ref}
        type={visible ? 'text' : 'password'}
        trailing={
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? t.hidePassword : t.showPassword}
            aria-pressed={visible}
            className="absolute inset-y-0 right-1 my-auto flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        }
        {...props}
      />
    );
  }
);
PasswordField.displayName = 'PasswordField';

/** The password's one rule, ticked as soon as what is typed meets it. */
export const PasswordRule: React.FC<{ met: boolean; children: React.ReactNode }> = ({
  met,
  children,
}) => (
  <span className={cn('inline-flex items-center gap-1.5 transition-colors', met && 'text-success')}>
    {met && <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />}
    {children}
  </span>
);

/** A form-level message, announced when it appears. Empty renders nothing but the live region. */
export const FormAlert: React.FC<{
  tone?: 'error' | 'success' | 'info';
  children?: React.ReactNode;
  className?: string;
}> = ({ tone = 'error', children, className }) => (
  <div aria-live={tone === 'error' ? 'assertive' : 'polite'} className={className}>
    {children ? (
      <div
        role={tone === 'error' ? 'alert' : 'status'}
        className={cn(
          'flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-sm',
          tone === 'error' && 'border-destructive/30 bg-destructive/10 text-destructive',
          tone === 'success' && 'border-success/30 bg-success/10 text-success',
          tone === 'info' && 'border-border bg-muted text-foreground'
        )}
      >
        {tone === 'success' ? (
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
        ) : (
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
        )}
        <span>{children}</span>
      </div>
    ) : null}
  </div>
);

/** A submit button that keeps its width while pending and says what it is doing. */
export const SubmitButton: React.FC<
  ButtonProps & { pending: boolean; pendingLabel: string; children: React.ReactNode }
> = ({ pending, pendingLabel, children, className, disabled, ...props }) => (
  <Button
    type="submit"
    size="lg"
    className={cn('w-full', className)}
    disabled={pending || disabled}
    aria-busy={pending || undefined}
    {...props}
  >
    {pending && <Loader2 className="animate-spin" />}
    {pending ? pendingLabel : children}
  </Button>
);
