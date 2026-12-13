'use client';

import React, { useCallback, useEffect, useState } from 'react';

import { Check, Copy } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SUPPORT_EMAIL } from '@/config/site';
import { useApi } from '@/hooks/user/useApi';
import { useLocale } from '@/i18n/LocaleProvider';
import { useUserMessages } from '@/i18n/UserMessagesProvider';
import { LOCALE_META } from '@/i18n/config';
import { format, pluralize } from '@/i18n/format';
import { api } from '@/lib/api/client';
import {
  type Credits,
  type PassPlan,
  type PaymentHistoryEntry,
  TERMINAL_STATUSES,
  isPassPlan,
} from '@/lib/api/types';
import { cn } from '@/lib/utils';

import { PlanCard } from '../PlanCard';
import { formatCrypto, formatDate, formatMoney, planName, planState, statusLabel } from '../format';
import { LoadError, PageHeader, Panel, Skeleton } from '../states';
import { CheckoutDialog, type CheckoutTarget } from './CheckoutDialog';

/** An unfinished order older than this is not offered for resuming: its address has expired. */
const RESUMABLE_FOR_MS = 24 * 60 * 60 * 1000;

/** One pass card, already in the reader's language (see the billing page). */
export interface PlanOffer {
  plan: PassPlan;
  name: string;
  tagline: string;
  perMonth: string;
  billedAs: string;
  save: string | null;
  popular: boolean;
}

interface PlanLabels {
  perMonth: string;
  popular: string;
}

export const BillingView: React.FC<{
  offers: PlanOffer[];
  perks: string[];
  labels: PlanLabels;
}> = ({ offers, perks, labels }) => {
  const t = useUserMessages();
  const credits = useApi(api.credits);
  const history = useApi(api.history);
  const [target, setTarget] = useState<CheckoutTarget | null>(null);

  // `?plan=quarterly` (from the pricing page) opens checkout for that pass once, then leaves
  // the URL so a reload does not reopen it - but only once the account has loaded: a session that
  // turns out to be expired sends the user to sign in with this URL as `next`, and stripping it
  // first would drop the pass they chose.
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const requested = params.get('plan');
  useEffect(() => {
    if (isPassPlan(requested)) setTarget({ kind: 'new', plan: requested });
  }, [requested]);
  // Settled either way: a 401 hands over to sign-in before it sets an error, so only that keeps the
  // param; a 5xx must not reopen checkout on every reload.
  const loaded = !!credits.data || !!credits.error;
  useEffect(() => {
    if (!requested || !loaded) return;
    // Only `plan` goes: anything else in the query (a campaign tag) belongs to the visit.
    const rest = new URLSearchParams(params.toString());
    rest.delete('plan');
    const query = rest.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [requested, loaded, router, pathname, params]);

  const reloadCredits = credits.reload;
  const reloadHistory = history.reload;
  const onSettled = useCallback(() => {
    reloadCredits();
    reloadHistory();
  }, [reloadCredits, reloadHistory]);

  // Every unfinished order can be continued, from its own row: starting a second checkout
  // before paying the first is ordinary, and only offering the newest hid the rest.
  // An underpaid order stays `partially_paid` while a follow-up payment collects the rest; only
  // the follow-up takes money, so the order itself is not offered as a second payment.
  const superseded = new Set(
    (history.data ?? []).map((p) => p.root_payment_id).filter((id): id is string => !!id)
  );
  const resumable = (history.data ?? []).filter(
    (p) =>
      p.payment_id &&
      !superseded.has(p.id ?? p._id ?? '') &&
      !p.credits_applied &&
      !TERMINAL_STATUSES.includes(p.status) &&
      p.created_at !== null &&
      Date.now() - p.created_at < RESUMABLE_FOR_MS
  );
  const resume = (entry: PaymentHistoryEntry) =>
    setTarget({
      kind: 'resume',
      paymentId: entry.payment_id!,
      plan: entry.plan,
      followUp: !!entry.root_payment_id,
    });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t.billing.title} description={t.billing.description} />

      {resumable.length > 0 && <PendingBanner entries={resumable} onResume={resume} />}

      {/* What the account has, before what it could buy. */}
      {credits.error ? (
        <LoadError error={credits.error} onRetry={credits.reload} />
      ) : credits.data ? (
        <PlanCard credits={credits.data} />
      ) : (
        <Skeleton className="h-36 rounded-2xl" />
      )}

      {/* Shown whatever happened to the credits request: the offers are the page's own data,
          and the credits only decide which card is marked current. */}
      <Panel
        title={t.billing.plansTitle}
        description={credits.data?.subscribed ? t.billing.extends : undefined}
      >
        <PlanGrid
          offers={offers}
          perks={perks}
          labels={labels}
          credits={credits.data}
          onBuy={(plan) => setTarget({ kind: 'new', plan })}
        />
      </Panel>

      <HowPayingWorks />

      <Panel title={t.billing.historyTitle}>
        {history.error ? (
          <LoadError error={history.error} onRetry={history.reload} />
        ) : history.data ? (
          <History
            entries={history.data}
            resumable={new Set(resumable.map((p) => p.order_id))}
            onResume={resume}
          />
        ) : (
          <div className="flex flex-col gap-2">
            {Array.from({ length: 3 }, (_, i) => (
              <Skeleton key={i} className="h-12" />
            ))}
          </div>
        )}
      </Panel>

      <CheckoutDialog
        target={target}
        onClose={() => {
          setTarget(null);
          // A payment started in the dialog is now in history, and the banner offers to resume it.
          reloadHistory();
        }}
        onSettled={onSettled}
      />
    </div>
  );
};

/**
 * The three things that happen after "Choose", said before it. Most readers have never bought a
 * subscription with crypto, and the dialog is a late place to learn how it goes.
 */
const HowPayingWorks: React.FC = () => {
  const t = useUserMessages().billing;
  return (
    <Panel title={t.howTitle}>
      <ol className="grid gap-5 md:grid-cols-3 md:gap-6">
        {t.howSteps.map((step, index) => (
          <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
            <span
              aria-hidden="true"
              className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border-strong text-xs font-semibold text-foreground"
            >
              {index + 1}
            </span>
            <span className="pt-0.5">{step}</span>
          </li>
        ))}
      </ol>
    </Panel>
  );
};

const PendingBanner: React.FC<{
  entries: PaymentHistoryEntry[];
  onResume: (entry: PaymentHistoryEntry) => void;
}> = ({ entries, onResume }) => {
  const t = useUserMessages();
  const locale = useLocale();
  const [entry] = entries;
  const single = entries.length === 1;
  return (
    <div
      role="status"
      className="flex flex-col gap-3 rounded-2xl border border-warning/40 bg-warning/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
    >
      <div className="flex flex-col gap-0.5">
        <p className="text-sm font-semibold">
          {single
            ? t.billing.pendingTitle
            : format(pluralize(locale, entries.length, t.billing.pendingManyTitle), {
                count: entries.length,
              })}
        </p>
        <p className="text-sm text-muted-foreground">
          {single
            ? format(t.billing.pendingBody, {
                plan: planName(t, entry.plan),
                amount: formatMoney(locale, entry.price_amount),
                date: formatDate(locale, entry.created_at),
              })
            : t.billing.pendingManyBody}
        </p>
      </div>
      {single && (
        <Button onClick={() => onResume(entry)} className="shrink-0">
          {t.billing.resume}
        </Button>
      )}
    </div>
  );
};

const PlanGrid: React.FC<{
  offers: PlanOffer[];
  perks: string[];
  labels: PlanLabels;
  credits: Credits | undefined;
  onBuy: (plan: PassPlan) => void;
}> = ({ offers, perks, labels, credits, onBuy }) => {
  const t = useUserMessages();
  const current =
    credits && planState(credits, Date.now()) === 'active' ? credits.subscription_plan : null;

  return (
    <div className="flex flex-col gap-5">
      {/* Three across only from xl: below that the content column, beside the 13rem nav from
          lg, leaves each card too narrow for the price line. */}
      <ul className="grid gap-4 pt-2 xl:grid-cols-3">
        {offers.map((offer) => {
          const isCurrent = current === offer.plan;
          return (
            <li
              key={offer.plan}
              className={cn(
                'relative flex flex-col gap-4 rounded-xl border p-5 transition-colors',
                offer.popular
                  ? 'border-primary/60 bg-primary/[0.04] shadow-elevation-1'
                  : 'border-border hover:border-foreground/20'
              )}
            >
              {offer.popular && (
                <span className="absolute -top-2.5 left-5">
                  <Badge variant="solid" size="sm">
                    {labels.popular}
                  </Badge>
                </span>
              )}
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold">{offer.name}</h3>
                  {isCurrent && (
                    <Badge variant="success" size="sm" dot>
                      {t.billing.current}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{offer.tagline}</p>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                  <span className="font-display text-3xl font-semibold tracking-tight">
                    {offer.perMonth}
                  </span>
                  <span className="text-sm text-muted-foreground">{labels.perMonth}</span>
                  {offer.save && (
                    <Badge variant="success" size="sm" className="ml-1">
                      {offer.save}
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{offer.billedAs}</p>
              </div>
              <Button
                className="mt-auto w-full"
                variant={offer.popular ? 'default' : 'outline'}
                onClick={() => onBuy(offer.plan)}
              >
                {isCurrent ? t.billing.extendCurrent : format(t.billing.buy, { plan: offer.name })}
              </Button>
            </li>
          );
        })}
      </ul>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
        {perks.map((perk) => (
          <li key={perk} className="flex items-center gap-2">
            <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {perk}
          </li>
        ))}
      </ul>
    </div>
  );
};

const STATUS_VARIANT: Record<string, 'success' | 'warning' | 'default' | 'info'> = {
  finished: 'success',
  pending: 'warning',
  waiting: 'warning',
  confirming: 'info',
  confirmed: 'info',
  sending: 'info',
  partially_paid: 'warning',
};

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const t = useUserMessages();
  const label = statusLabel(t, status);
  return (
    <Badge variant={STATUS_VARIANT[status] ?? 'default'} size="sm">
      {label}
    </Badge>
  );
};

const History: React.FC<{
  entries: PaymentHistoryEntry[];
  resumable: ReadonlySet<string>;
  onResume: (entry: PaymentHistoryEntry) => void;
}> = ({ entries, resumable, onResume }) => {
  const t = useUserMessages();
  const locale = useLocale();

  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center gap-1 py-8 text-center">
        <p className="text-sm font-medium">{t.billing.historyEmpty}</p>
        <p className="text-sm text-muted-foreground">{t.billing.historyEmptyHint}</p>
      </div>
    );
  }

  const cols = t.billing.columns;
  return (
    <>
      {/* Wide screens: a table. */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-muted-foreground">
            <tr className="border-b border-border">
              <th scope="col" className="py-2.5 pr-4 font-medium">
                {cols.date}
              </th>
              <th scope="col" className="py-2.5 pr-4 font-medium">
                {cols.plan}
              </th>
              <th scope="col" className="py-2.5 pr-4 text-right font-medium">
                {cols.amount}
              </th>
              <th scope="col" className="py-2.5 pr-4 font-medium">
                {cols.status}
              </th>
              <th scope="col" className="py-2.5 pr-4 font-medium">
                {cols.order}
              </th>
              <th scope="col" className="py-2.5 text-right font-medium">
                <span className="sr-only">{cols.action}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {entries.map((p) => (
              <tr key={p.order_id} className="border-b border-border last:border-0">
                <td className="whitespace-nowrap py-3 pr-4">{formatDate(locale, p.created_at)}</td>
                <td className="py-3 pr-4">{planName(t, p.plan)}</td>
                <td className="py-3 pr-4 text-right tabular-nums">
                  <div className="flex flex-col items-end">
                    <span>{formatMoney(locale, p.price_amount)}</span>
                    <span className="text-xs text-muted-foreground">
                      {formatCrypto(p.pay_amount, p.pay_currency)}
                    </span>
                  </div>
                </td>
                <td className="py-3 pr-4">
                  <StatusBadge status={p.status} />
                </td>
                <td className="py-3 pr-4">
                  <OrderId id={p.order_id} />
                </td>
                <td className="py-3 text-right">
                  {resumable.has(p.order_id) && (
                    <Button size="sm" variant="outline" onClick={() => onResume(p)}>
                      {t.billing.resume}
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phones: one card per order. */}
      <ul className="flex flex-col gap-3 md:hidden">
        {entries.map((p) => (
          <li key={p.order_id} className="flex flex-col gap-2 rounded-xl border border-border p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-medium">{planName(t, p.plan)}</span>
              <StatusBadge status={p.status} />
            </div>
            <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
              <span>{formatDate(locale, p.created_at)}</span>
              <span className="flex flex-col items-end tabular-nums">
                <span className="text-foreground">{formatMoney(locale, p.price_amount)}</span>
                <span className="text-xs">{formatCrypto(p.pay_amount, p.pay_currency)}</span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <OrderId id={p.order_id} />
              {resumable.has(p.order_id) && (
                <Button size="sm" variant="outline" onClick={() => onResume(p)}>
                  {t.billing.resume}
                </Button>
              )}
            </div>
          </li>
        ))}
      </ul>

      <OrderHint />
    </>
  );
};

/** The order ID's only use is quoting it to support, so the page says so. */
const OrderHint: React.FC = () => {
  const t = useUserMessages().billing;
  const [before, after = ''] = t.orderHint.split('{email}');
  return (
    <p className="mt-4 text-xs text-muted-foreground">
      {before}
      <a
        href={`mailto:${SUPPORT_EMAIL}`}
        className="font-medium text-foreground underline-offset-4 hover:underline"
      >
        {SUPPORT_EMAIL}
      </a>
      {after}
    </p>
  );
};

const OrderId: React.FC<{ id: string }> = ({ id }) => {
  const t = useUserMessages().billing;
  const space = LOCALE_META[useLocale()].space;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={() =>
        navigator.clipboard
          .writeText(id)
          .then(() => setCopied(true))
          .catch(() => undefined)
      }
      aria-label={`${t.copyOrder}${space}${id}`}
      className="group inline-flex max-w-full items-center gap-1.5 rounded font-mono text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="break-all text-left">{id}</span>
      {copied ? (
        <Check className="size-3.5 shrink-0 text-success" />
      ) : (
        <Copy className="size-3.5 shrink-0 opacity-60 group-hover:opacity-100" />
      )}
    </button>
  );
};
