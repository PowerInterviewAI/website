'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Search,
  XCircle,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { QRCodeSVG } from 'qrcode.react';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { ROUTES } from '@/config/routes';
import { useSessionExpired } from '@/hooks/user/useSessionExpired';
import { endSession } from '@/hooks/user/useSignOut';
import { useLocale } from '@/i18n/LocaleProvider';
import { useUserMessages } from '@/i18n/UserMessagesProvider';
import { LOCALE_META, localizePath } from '@/i18n/config';
import { format, pluralize } from '@/i18n/format';
import { ApiError, api } from '@/lib/api/client';
import {
  type CreatedPayment,
  type Currency,
  FUNDS_RECEIVED_STATUSES,
  type PassPlan,
  type PaymentStatusResponse,
  TERMINAL_STATUSES,
  isPassPlan,
} from '@/lib/api/types';
import { getPaidPlans } from '@/lib/plans';
import { cn } from '@/lib/utils';

import { errorMessage } from '../errors';
import { FormAlert, SubmitButton } from '../form';
import {
  cryptoTicker,
  formatCountdown,
  formatDate,
  formatMoney,
  plainAmount,
  planName,
  statusLabel,
} from '../format';
import { Skeleton } from '../states';

const POLL_MS = 10_000;

/** Shown first, in this order, when the provider offers them. */
const POPULAR = ['usdttrc20', 'usdterc20', 'btc', 'eth', 'sol', 'usdc', 'ltc', 'trx'];

export type CheckoutTarget =
  | { kind: 'new'; plan: PassPlan }
  // `followUp`: the payment collects the rest of an underpaid order, so part of it is paid.
  | { kind: 'resume'; paymentId: string; plan: string; followUp?: boolean };

/**
 * Buy a pass: pick a coin, pay to the address shown, and watch the status until the order
 * is granted. A resumed payment opens straight on the pay screen. Closing the dialog never
 * cancels anything: the payment carries on and shows in the history.
 */

/**
 * What the payment QR encodes. Wallets read a BIP21-style `<scheme>:<address>?amount=<coins>` only
 * for the coins below, whose URI scheme is not the NOWPayments code (`btc` is `bitcoin:`); an
 * unknown scheme makes a wallet reject the scan outright. Every other currency (ETH and the tokens,
 * whose EIP-681 amounts are in base units on a chain-specific URI) gets the bare address, which any
 * wallet fills in, and the amount comes from the copy row beside it.
 */
const BIP21_SCHEMES: Record<string, string> = {
  btc: 'bitcoin',
  ltc: 'litecoin',
  bch: 'bitcoincash',
  doge: 'dogecoin',
  dash: 'dash',
};

function paymentQrValue(currency: string, address: string, amount: number): string {
  const scheme = BIP21_SCHEMES[currency.toLowerCase()];
  return scheme ? `${scheme}:${address}?amount=${plainAmount(amount)}` : address;
}

export const CheckoutDialog: React.FC<{
  target: CheckoutTarget | null;
  onClose: () => void;
  onSettled: () => void;
}> = ({ target, onClose, onSettled }) => {
  const t = useUserMessages();
  const plan = target ? planName(t, target.plan) : '';

  return (
    <Dialog open={target !== null} onOpenChange={(open) => !open && onClose()}>
      {target && (
        <DialogContent
          title={format(t.checkout.title, { plan })}
          description={target.kind === 'new' ? <PlanSummary plan={target.plan} /> : undefined}
          closeLabel={t.checkout.close}
          onInteractOutside={(event) => event.preventDefault()}
        >
          <CheckoutFlow
            key={target.kind === 'new' ? target.plan : target.paymentId}
            target={target}
            onClose={onClose}
            onSettled={onSettled}
          />
        </DialogContent>
      )}
    </Dialog>
  );
};

const PlanSummary: React.FC<{ plan: PassPlan }> = ({ plan }) => {
  const t = useUserMessages().checkout;
  const locale = useLocale();
  const info = getPaidPlans().find((p) => p.plan === plan);
  if (!info || info.months === null) return null;
  return (
    <>
      {format(t.summary, {
        price: formatMoney(locale, info.price_usd),
        months: format(pluralize(locale, info.months, t.months), { count: info.months }),
      })}
    </>
  );
};

type FlowState =
  | { step: 'currency' }
  | {
      step: 'pay';
      payment: PaymentStatusResponse;
      expiresAt: number | null;
      paymentUrl: string | null;
    };

const CheckoutFlow: React.FC<{
  target: CheckoutTarget;
  onClose: () => void;
  onSettled: () => void;
}> = ({ target, onClose, onSettled }) => {
  const [state, setState] = useState<FlowState | null>(
    target.kind === 'new' ? { step: 'currency' } : null
  );
  const [loadError, setLoadError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const t = useUserMessages();
  const onExpired = useSessionExpired();

  // A resumed payment starts from its live status.
  useEffect(() => {
    if (target.kind !== 'resume') return;
    let cancelled = false;
    setLoadError(null);
    api
      .paymentStatus(target.paymentId)
      .then((payment) => {
        if (!cancelled) setState({ step: 'pay', payment, expiresAt: null, paymentUrl: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (err instanceof ApiError && err.isUnauthorized) onExpired();
        else setLoadError(errorMessage(t, err));
      });
    return () => {
      cancelled = true;
    };
  }, [target, onExpired, t, attempt]);

  // A failed or expired resumed payment can start over on the same pass; an order for anything
  // else (a credit pack bought before subscriptions) can only be closed.
  // Never for the follow-up of an underpaid order: a restart is a new full-price order while
  // the part already paid is stuck on the old one, which support settles instead.
  const restartPlan: PassPlan | null =
    target.kind === 'new'
      ? target.plan
      : !target.followUp && isPassPlan(target.plan)
        ? target.plan
        : null;
  const followUp = target.kind === 'resume' && !!target.followUp;

  if (loadError) {
    // The status call fails on any brief payment-provider error; one click tries again.
    return (
      <div className="flex flex-col gap-3">
        <FormAlert>{loadError}</FormAlert>
        <Button variant="outline" onClick={() => setAttempt((n) => n + 1)}>
          {t.errors.retry}
        </Button>
      </div>
    );
  }
  if (!state) return <Skeleton className="h-80" />;

  if (state.step === 'currency' && restartPlan) {
    return (
      <CurrencyStep
        plan={restartPlan}
        onPlaced={onSettled}
        onCreated={(created: CreatedPayment) =>
          setState({
            step: 'pay',
            payment: {
              payment_id: created.payment_id,
              order_id: created.order_id,
              payment_status: 'waiting',
              pay_address: created.pay_address,
              pay_amount: created.pay_amount,
              pay_currency: created.pay_currency,
              price_amount: created.price_amount,
              price_currency: created.price_currency,
              actually_paid: null,
              outcome_amount: null,
              created_at: null,
              updated_at: null,
            },
            expiresAt: created.expiration_estimate_date
              ? Date.parse(created.expiration_estimate_date)
              : null,
            paymentUrl: created.payment_url || null,
          })
        }
      />
    );
  }

  if (state.step === 'pay') {
    return (
      <PayStep
        initial={state.payment}
        expiresAt={state.expiresAt}
        paymentUrl={state.paymentUrl}
        onRestart={restartPlan ? () => setState({ step: 'currency' }) : null}
        followUp={followUp}
        onClose={onClose}
        onSettled={onSettled}
      />
    );
  }
  return null;
};

const CurrencyStep: React.FC<{
  plan: PassPlan;
  onCreated: (p: CreatedPayment) => void;
  /** Refreshes the page behind the dialog, which may have been closed while the order was made. */
  onPlaced: () => void;
}> = ({ plan, onCreated, onPlaced }) => {
  const t = useUserMessages();
  const onExpired = useSessionExpired();
  const [currencies, setCurrencies] = useState<Currency[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoadError(null);
    api
      .currencies()
      .then((list) => {
        if (!cancelled) setCurrencies(list);
      })
      .catch((err: unknown) => {
        if (!cancelled) setLoadError(errorMessage(t, err));
      });
    return () => {
      cancelled = true;
    };
  }, [attempt, t]);

  const { popular, rest } = useMemo(() => {
    const list = currencies ?? [];
    const q = query.trim().toLowerCase();
    const match = (c: Currency) =>
      !q || c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q);
    const filtered = list.filter(match);
    const pop = POPULAR.map((code) => filtered.find((c) => c.code.toLowerCase() === code)).filter(
      (c): c is Currency => Boolean(c)
    );
    const popCodes = new Set(pop.map((c) => c.code));
    const others = filtered
      .filter((c) => !popCodes.has(c.code))
      .sort((a, b) => a.priority - b.priority || a.code.localeCompare(b.code));
    return { popular: pop, rest: others };
  }, [currencies, query]);

  // Only a coin the reader can see: a filter that hid the selected one leaves nothing chosen.
  const shown = !!selected && [...popular, ...rest].some((c) => c.code === selected);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selected || !shown) return;
    setPending(true);
    setError(null);
    try {
      const created = await api.createPayment(plan, selected);
      onPlaced();
      onCreated(created);
    } catch (err) {
      if (err instanceof ApiError && err.isUnauthorized) {
        onExpired();
        return;
      }
      setError(errorMessage(t, err));
      setPending(false);
    }
  };

  if (loadError) {
    return (
      <div className="flex flex-col gap-3">
        <FormAlert>{loadError}</FormAlert>
        <Button variant="outline" onClick={() => setAttempt((n) => n + 1)}>
          {t.errors.retry}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex min-h-0 flex-col gap-4">
      {/* min-w-0: a fieldset is at least as wide as its widest row by default, which pushed the
          search and the list past the edge of a phone screen. */}
      <fieldset className="flex min-h-0 min-w-0 flex-col gap-3">
        <legend className="mb-3 text-sm font-medium">{t.checkout.currencyTitle}</legend>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label={t.checkout.currencySearch}
            placeholder={t.checkout.currencySearch}
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            // Enter filters; it must not submit the form and create an order.
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.preventDefault();
            }}
          />
        </div>
        <div className="max-h-72 overflow-y-auto rounded-xl border border-border p-1.5 sm:max-h-80">
          {!currencies ? (
            <div className="flex flex-col gap-1.5 p-1">
              {Array.from({ length: 5 }, (_, i) => (
                <Skeleton key={i} className="h-11" />
              ))}
            </div>
          ) : popular.length + rest.length === 0 ? (
            <p className="p-4 text-center text-sm text-muted-foreground">
              {t.checkout.currencyEmpty}
            </p>
          ) : (
            <>
              <CurrencyGroup
                label={t.checkout.popular}
                items={popular}
                selected={selected}
                onSelect={setSelected}
              />
              <CurrencyGroup
                label={t.checkout.all}
                items={rest}
                selected={selected}
                onSelect={setSelected}
              />
            </>
          )}
        </div>
      </fieldset>
      <FormAlert>{error}</FormAlert>
      <BuyingFor plan={plan} />
      <SubmitButton pending={pending} pendingLabel={t.checkout.creating} disabled={!shown}>
        {t.checkout.continue}
      </SubmitButton>
    </form>
  );
};

/**
 * Names the account the order is for, right before it is created. The desktop app signs the
 * browser in on arrival, so a link someone else generated could sign a reader into *their*
 * account; paying then funds a stranger's pass. Naming the address at the moment of payment, with
 * a way to switch, is what makes that visible. Switching returns to this checkout once signed in.
 */
const BuyingFor: React.FC<{ plan: PassPlan }> = ({ plan }) => {
  const { checkout: t, menu } = useUserMessages();
  const locale = useLocale();
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [unknown, setUnknown] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [switchFailed, setSwitchFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    api
      .me()
      .then((me) => {
        if (!cancelled) setEmail(me.email);
      })
      .catch((err: unknown) => {
        // A dead session is the order request's to report. Anything else leaves the account
        // unnamed, which this line says rather than going quiet before a payment.
        if (!cancelled && !(err instanceof ApiError && err.isUnauthorized)) setUnknown(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const switchAccount = async () => {
    setSwitching(true);
    setSwitchFailed(false);
    if (!(await endSession())) {
      setSwitchFailed(true);
      setSwitching(false);
      return;
    }
    const next = `${ROUTES.userBilling}?plan=${plan}`;
    router.replace(`${localizePath(locale, ROUTES.signIn)}?${new URLSearchParams({ next })}`);
  };

  if (!email && unknown) {
    return <p className="text-sm text-amber-600 dark:text-amber-400">{t.buyingForUnknown}</p>;
  }
  if (!email) return <p className="h-5" aria-hidden="true" />;
  const [before, after = ''] = t.buyingFor.split('{email}');
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-muted-foreground">
      <span>
        {before}
        <span className="break-all font-medium text-foreground">{email}</span>
        {after}
      </span>
      <button
        type="button"
        onClick={switchAccount}
        disabled={switching}
        className="text-primary underline-offset-4 hover:underline disabled:opacity-60"
      >
        {t.notYou}
      </button>
      <span role="alert" className="text-xs text-destructive">
        {switchFailed ? menu.signOutFailed : null}
      </span>
    </p>
  );
};

const CurrencyGroup: React.FC<{
  label: string;
  items: Currency[];
  selected: string | null;
  onSelect: (code: string) => void;
}> = ({ label, items, selected, onSelect }) => {
  if (items.length === 0) return null;
  return (
    <div className="flex flex-col">
      <p className="px-2.5 pb-1 pt-2 text-xs font-medium text-muted-foreground">{label}</p>
      {items.map((c) => {
        const checked = selected === c.code;
        return (
          <label
            key={c.code}
            className={cn(
              'relative flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
              checked ? 'bg-primary/10' : 'hover:bg-accent'
            )}
          >
            <input
              type="radio"
              name="currency"
              value={c.code}
              checked={checked}
              onChange={() => onSelect(c.code)}
              className="sr-only"
            />
            {c.logo_url ? (
              <img
                src={c.logo_url}
                alt=""
                width={24}
                height={24}
                loading="lazy"
                className="size-6 rounded-full"
              />
            ) : (
              <span className="size-6 rounded-full bg-muted" aria-hidden="true" />
            )}
            <span className="font-medium">{cryptoTicker(c.code)}</span>
            <span className="min-w-0 flex-1 truncate text-muted-foreground">{c.name}</span>
            {checked && <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />}
          </label>
        );
      })}
    </div>
  );
};

const PayStep: React.FC<{
  initial: PaymentStatusResponse;
  expiresAt: number | null;
  paymentUrl: string | null;
  /** `null` when the order cannot be bought again here; the failed state then offers Done. */
  onRestart: (() => void) | null;
  /** A follow-up payment that failed: part of the order is paid, so support settles the rest. */
  followUp?: boolean;
  onClose: () => void;
  onSettled: () => void;
}> = ({ initial, expiresAt, paymentUrl, onRestart, followUp, onClose, onSettled }) => {
  const t = useUserMessages();
  const locale = useLocale();
  const onExpired = useSessionExpired();
  const [payment, setPayment] = useState(initial);
  const [paidUntil, setPaidUntil] = useState<number | null>(null);
  // Part of the order is paid once it has been seen underpaid, or once the status endpoint has
  // moved on to the follow-up payment that collects the rest. From then on a restart would be a
  // new full-price order, and the root's deadline and provider link no longer apply.
  // Seeded from the order as opened: a resumed order already part-paid must never offer a restart.
  const [sawPartial, setSawPartial] = useState(initial.payment_status === 'partially_paid');
  const status = payment.payment_status;
  const newLeg = payment.payment_id !== initial.payment_id;
  const partPaid = !!followUp || sawPartial || newLeg;
  const terminal = TERMINAL_STATUSES.includes(status);
  const settledRef = useRef(false);

  // Poll until the order reaches a state that no longer changes by itself.
  useEffect(() => {
    if (terminal) return;
    let cancelled = false;
    const timer = window.setInterval(() => {
      api
        .paymentStatus(initial.payment_id)
        .then((next) => {
          if (cancelled) return;
          if (next.payment_status === 'partially_paid') setSawPartial(true);
          setPayment(next);
        })
        .catch((err: unknown) => {
          if (!cancelled && err instanceof ApiError && err.isUnauthorized) onExpired();
          // Anything else: try again on the next tick.
        });
    }, POLL_MS);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [terminal, initial.payment_id, onExpired]);

  // On success, read the new end date and let the page refresh its plan and history.
  useEffect(() => {
    if (!terminal || settledRef.current) return;
    settledRef.current = true;
    onSettled();
    if (status === 'finished') {
      api
        .credits()
        .then((c) => setPaidUntil(c.subscription_expires_at))
        .catch(() => undefined);
    }
  }, [terminal, status, onSettled]);

  if (status === 'finished') {
    return (
      <Outcome
        tone="success"
        title={t.checkout.successTitle}
        body={
          paidUntil
            ? format(t.checkout.successBody, { date: formatDate(locale, paidUntil) })
            : t.checkout.successBodyNoDate
        }
        action={<Button onClick={onClose}>{t.checkout.done}</Button>}
      />
    );
  }
  if (status === 'failed' || status === 'expired' || status === 'refunded') {
    const copy = {
      failed: [t.checkout.failedTitle, partPaid ? t.checkout.followUpBody : t.checkout.failedBody],
      expired: [
        t.checkout.expiredTitle,
        partPaid ? t.checkout.followUpBody : t.checkout.expiredBody,
      ],
      refunded: [t.checkout.refundedTitle, t.checkout.refundedBody],
    }[status];
    return (
      <Outcome
        tone="error"
        title={copy[0]}
        body={copy[1]}
        action={
          status === 'refunded' || !onRestart || partPaid ? (
            <Button onClick={onClose}>{t.checkout.done}</Button>
          ) : (
            <Button onClick={onRestart}>{t.checkout.tryAgain}</Button>
          )
        }
      />
    );
  }

  const received = FUNDS_RECEIVED_STATUSES.includes(status);
  const partial = status === 'partially_paid';
  const currency = cryptoTicker(payment.pay_currency);
  const uri = paymentQrValue(payment.pay_currency, payment.pay_address, payment.pay_amount);

  return (
    <div className="flex flex-col gap-5">
      <StepIndicator current={received ? 1 : 0} />
      <p className="sr-only" aria-live="polite">
        {format(t.checkout.statusLive, { status: statusLabel(t, status) })}
      </p>

      {partial ? (
        <Notice tone="warning" title={t.checkout.partialTitle} body={t.checkout.partialBody} />
      ) : received ? (
        <Notice tone="info" title={t.checkout.receivedTitle} body={t.checkout.receivedBody} />
      ) : (
        <>
          {/* The backend opens the follow-up payment for the rest in the same moment it records the
              underpayment, so the poll almost never sees `partially_paid` itself: without this the
              amount and address change under "Send exactly this amount" with nothing saying why. */}
          {newLeg && (
            <Notice
              tone="warning"
              title={t.checkout.partialTitle}
              body={t.checkout.partialRestBody}
            />
          )}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <div className="shrink-0 rounded-xl bg-white p-3">
              <QRCodeSVG
                value={uri}
                size={160}
                level="M"
                marginSize={0}
                title={t.checkout.qrLabel}
              />
            </div>
            <div className="flex w-full min-w-0 flex-col gap-3">
              <p className="text-sm font-medium">{t.checkout.payTitle}</p>
              <CopyRow
                label={t.checkout.amount}
                value={plainAmount(payment.pay_amount)}
                suffix={currency}
              />
              <CopyRow label={t.checkout.address} value={payment.pay_address} mono />
            </div>
          </div>
          <p className="flex items-start gap-2 rounded-lg bg-muted px-3 py-2.5 text-xs text-muted-foreground">
            <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-warning" />
            {format(t.checkout.network, { currency })}
          </p>
          {expiresAt && !newLeg && <Countdown until={expiresAt} />}
        </>
      )}

      <div className="flex flex-col gap-3 border-t border-border pt-4">
        <p className="flex items-start gap-2 text-xs text-muted-foreground">
          <Loader2 className="mt-0.5 size-3.5 shrink-0 animate-spin" aria-hidden="true" />
          {t.checkout.checking}
        </p>
        {paymentUrl && !partial && !newLeg && (
          <a
            href={paymentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            {t.checkout.openProvider}
            <ExternalLink className="size-3.5" />
          </a>
        )}
      </div>
    </div>
  );
};

const StepIndicator: React.FC<{ current: number }> = ({ current }) => {
  const t = useUserMessages().checkout.steps;
  const steps = [t.waiting, t.confirming, t.done];
  return (
    <ol className="flex items-center gap-2 text-xs">
      {steps.map((label, i) => (
        <li
          key={label}
          className="flex flex-1 items-center gap-2"
          aria-current={i === current ? 'step' : undefined}
        >
          <span
            className={cn(
              'flex size-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold',
              i < current && 'border-primary bg-primary text-primary-foreground',
              i === current && 'border-primary text-primary',
              i > current && 'border-border text-muted-foreground'
            )}
          >
            {i < current ? <Check className="size-3.5" /> : i + 1}
          </span>
          <span
            className={cn(
              'truncate',
              i === current ? 'font-medium text-foreground' : 'text-muted-foreground'
            )}
          >
            {label}
          </span>
          {i < steps.length - 1 && <span className="h-px flex-1 bg-border" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
};

const CopyRow: React.FC<{ label: string; value: string; suffix?: string; mono?: boolean }> = ({
  label,
  value,
  suffix,
  mono,
}) => {
  const t = useUserMessages().checkout;
  const space = LOCALE_META[useLocale()].space;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard blocked: the value is selectable text right there.
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className="flex items-center gap-2 rounded-lg border border-border bg-surface-1 py-1 pl-3 pr-1">
        <span
          className={cn('min-w-0 flex-1 select-all break-all text-sm', mono && 'font-mono text-xs')}
        >
          {value}
          {suffix && <span className="ml-1.5 font-medium">{suffix}</span>}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={copy}
          aria-label={`${t.copy}${space}${label}`}
          className="shrink-0"
        >
          {copied ? <Check className="text-success" /> : <Copy />}
          <span aria-live="polite">{copied ? t.copied : t.copy}</span>
        </Button>
      </div>
    </div>
  );
};

const Countdown: React.FC<{ until: number }> = ({ until }) => {
  const t = useUserMessages().checkout;
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const left = until - now;
  if (left <= 0) return null;
  return (
    <p className="text-center text-xs text-muted-foreground">
      {format(t.expiresIn, { time: formatCountdown(left) })}
    </p>
  );
};

const Notice: React.FC<{ tone: 'info' | 'warning'; title: string; body: string }> = ({
  tone,
  title,
  body,
}) => (
  <div
    className={cn(
      'rounded-xl border p-4',
      tone === 'info' ? 'border-info/30 bg-info/10' : 'border-warning/30 bg-warning/10'
    )}
  >
    <p className="text-sm font-semibold">{title}</p>
    <p className="mt-1 text-sm text-muted-foreground">{body}</p>
  </div>
);

const Outcome: React.FC<{
  tone: 'success' | 'error';
  title: string;
  body: string;
  action: React.ReactNode;
}> = ({ tone, title, body, action }) => (
  <div className="flex flex-col items-center gap-3 py-4 text-center" role="status">
    {tone === 'success' ? (
      <CheckCircle2 className="size-12 text-success" />
    ) : (
      <XCircle className="size-12 text-destructive" />
    )}
    <p className="text-lg font-semibold">{title}</p>
    <p className="max-w-sm text-sm text-muted-foreground">{body}</p>
    <div className="mt-2">{action}</div>
  </div>
);
