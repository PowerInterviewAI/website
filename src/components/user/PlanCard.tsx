'use client';

import React from 'react';

import { ArrowRight, Cpu, Sparkles } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/config/routes';
import { useLocale } from '@/i18n/LocaleProvider';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { useUserMessages } from '@/i18n/UserMessagesProvider';
import { format, pluralize } from '@/i18n/format';
import type { Credits } from '@/lib/api/types';
import { cn } from '@/lib/utils';

import { daysLeft, formatDate, freeTimeLabel, planName, planState, trialGrant } from './format';
import { Panel } from './states';

/** Days left at or below which the end date reads as a warning. */
const EXPIRY_WARNING_DAYS = 3;

/**
 * What the account has now: the pass and its end date, or the free time left, with the model it
 * runs on. The overview adds the way to buy or extend; Billing does not, since the options are
 * the next thing on that page. `quietCta` hands the page's solid button to the first steps.
 */
export const PlanCard: React.FC<{ credits: Credits; showCta?: boolean; quietCta?: boolean }> = ({
  credits,
  showCta = false,
  quietCta = false,
}) => {
  const t = useUserMessages();
  const locale = useLocale();
  const now = Date.now();
  const state = planState(credits, now);
  const expiresAt = credits.subscription_expires_at;
  const plan = planName(t, credits.subscription_plan);

  const badge =
    state === 'active' ? (
      <Badge variant="success" dot>
        {t.overview.active}
      </Badge>
    ) : state === 'expired' ? (
      <Badge variant="warning" dot>
        {t.overview.expired}
      </Badge>
    ) : (
      <Badge variant="primary" dot>
        {t.overview.trial}
      </Badge>
    );

  let headline: string;
  let detail: string | null = null;
  let warn = false;
  let cta: string;
  let hint: string | null = null;

  if (state === 'active' && expiresAt !== null) {
    const left = daysLeft(expiresAt, now);
    headline = format(t.overview.activeLine, { plan, date: formatDate(locale, expiresAt) });
    detail = format(pluralize(locale, left, t.overview.daysLeft), { count: left });
    warn = left <= EXPIRY_WARNING_DAYS;
    cta = t.overview.extend;
  } else if (state === 'expired') {
    headline = format(t.overview.expiredLine, { date: formatDate(locale, expiresAt) });
    hint = t.overview.expiredHint;
    cta = t.overview.renew;
  } else {
    headline =
      credits.free_credits > 0
        ? format(t.overview.trialLine, { time: freeTimeLabel(t, locale, credits.free_credits) })
        : t.overview.trialEmpty;
    hint = t.overview.trialHint;
    cta = t.overview.getPass;
  }

  return (
    <Panel
      title={t.overview.planTitle}
      action={badge}
      className={cn(state === 'expired' && 'border-warning/40')}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <p className="text-lg font-semibold sm:text-xl">{headline}</p>
          {detail && (
            <p
              className={cn('text-sm', warn ? 'font-medium text-warning' : 'text-muted-foreground')}
            >
              {detail}
            </p>
          )}
          {state === 'trial' && <TrialMeter credits={credits.free_credits} label={headline} />}
          {hint && <p className="max-w-prose text-sm text-muted-foreground">{hint}</p>}
          <ModelLine sota={state === 'active'} />
        </div>
        {showCta && (
          <Button
            asChild
            size="lg"
            variant={state === 'active' || quietCta ? 'outline' : 'default'}
            className="shrink-0"
          >
            <LocalizedLink href={ROUTES.userBilling} prefetch={false}>
              {cta}
              <ArrowRight />
            </LocalizedLink>
          </Button>
        )}
      </div>
    </Panel>
  );
};

/** The free time left as a bar, so "how much is that" needs no arithmetic. */
const TrialMeter: React.FC<{ credits: number; label: string }> = ({ credits, label }) => {
  const percent = Math.min(100, Math.max(0, (credits / trialGrant(credits)) * 100));
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percent)}
      aria-valuetext={label}
      className="my-2 h-2 w-full max-w-sm overflow-hidden rounded-full bg-muted"
    >
      <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
    </div>
  );
};

/**
 * Which model this account's interviews run on. The backend picks it the same way: an active
 * pass gets the Max model, everyone else (the free trial, a lapsed pass) the Lite one.
 */
const ModelLine: React.FC<{ sota: boolean }> = ({ sota }) => {
  const t = useUserMessages().overview;
  return (
    <p className="mt-2 flex flex-wrap items-center gap-2 text-sm">
      <span className="text-muted-foreground">{t.model}</span>
      <Badge variant={sota ? 'primary' : 'outline'} size="sm">
        {sota ? <Sparkles aria-hidden="true" /> : <Cpu aria-hidden="true" />}
        {sota ? t.sotaModel : t.freeModel}
      </Badge>
    </p>
  );
};
