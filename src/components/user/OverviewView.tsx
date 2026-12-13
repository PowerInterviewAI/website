'use client';

import React, { useEffect, useId, useRef, useState } from 'react';

import {
  AudioLines,
  Check,
  CirclePlay,
  Download,
  Loader2,
  MessagesSquare,
  Pencil,
  Wrench,
} from 'lucide-react';

import { DownloadCta } from '@/components/DownloadCta';
import { useLatestVersion } from '@/components/sections/hero/useLatestVersion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { docPath } from '@/config/routes';
import { useApi } from '@/hooks/user/useApi';
import { useSessionExpired } from '@/hooks/user/useSessionExpired';
import { useLocale } from '@/i18n/LocaleProvider';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { useUserMessages } from '@/i18n/UserMessagesProvider';
import { format } from '@/i18n/format';
import { ApiError, api } from '@/lib/api/client';
import { MAX_USERNAME_LENGTH, type Me } from '@/lib/api/types';
import { cn } from '@/lib/utils';

import { GetStarted } from './GetStarted';
import { PlanCard } from './PlanCard';
import { errorMessage } from './errors';
import { formatDate, isUntouchedTrial } from './format';
import { LoadError, PageHeader, Panel, Skeleton } from './states';

export const OverviewView: React.FC = () => {
  const t = useUserMessages();
  const me = useApi(api.me);
  const credits = useApi(api.credits);
  // The account as the rename answered it: shown at once, with no second request that could fail
  // and replace a successful rename with a load error.
  const [renamed, setRenamed] = useState<Me | null>(null);
  const account = renamed ?? me.data;
  const fresh = !!credits.data && isUntouchedTrial(credits.data, Date.now());

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t.overview.title} description={t.overview.description} />

      {credits.error ? (
        <LoadError error={credits.error} onRetry={credits.reload} />
      ) : credits.data ? (
        <>
          {fresh && <GetStarted />}
          <PlanCard credits={credits.data} showCta quietCta={fresh} />
        </>
      ) : (
        <Skeleton className="h-44 rounded-2xl" />
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* A new account has the download in its first steps already. */}
        {fresh ? <LearnCard /> : <DownloadCard />}
        {account ? (
          <DetailsCard me={account} onRenamed={setRenamed} />
        ) : me.error ? (
          <LoadError error={me.error} onRetry={me.reload} />
        ) : (
          <Skeleton className="h-40 rounded-2xl" />
        )}
      </div>

      {!fresh && credits.data && <LearnCard wide />}
    </div>
  );
};

const DownloadCard: React.FC = () => {
  const t = useUserMessages().overview;
  const version = useLatestVersion();
  return (
    <Panel title={t.downloadTitle} description={t.downloadBody}>
      <div className="flex flex-wrap items-center gap-3">
        <DownloadCta variant="outline" placement="user_overview">
          <Download />
          {t.download}
        </DownloadCta>
        {version && (
          <span className="font-mono text-xs text-muted-foreground">
            {format(t.latest, { version })}
          </span>
        )}
      </div>
    </Panel>
  );
};

/** The guides an account holder comes back for, one click away. */
const LearnCard: React.FC<{ wide?: boolean }> = ({ wide = false }) => {
  const t = useUserMessages().overview.learn;
  const links = [
    { label: t.mock, slug: 'mock-interview', icon: MessagesSquare },
    { label: t.live, slug: 'live-interview', icon: AudioLines },
    { label: t.videos, slug: 'video-tutorials', icon: CirclePlay },
    { label: t.fix, slug: 'troubleshooting', icon: Wrench },
  ];
  return (
    <Panel title={t.title}>
      <ul className={cn('-mx-3 grid gap-1 sm:grid-cols-2', wide && 'xl:grid-cols-4')}>
        {links.map(({ label, slug, icon: Icon }) => (
          <li key={slug}>
            <LocalizedLink
              href={docPath(slug)}
              prefetch={false}
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              {label}
            </LocalizedLink>
          </li>
        ))}
      </ul>
    </Panel>
  );
};

const DetailsCard: React.FC<{ me: Me; onRenamed: (me: Me) => void }> = ({ me, onRenamed }) => {
  const t = useUserMessages();
  const locale = useLocale();
  return (
    <Panel title={t.overview.detailsTitle}>
      <dl className="grid gap-3 text-sm">
        <NameRow name={me.username} onRenamed={onRenamed} />
        <Row label={t.fields.email} value={me.email} />
        {me.created_at ? (
          <Row label={t.overview.memberSince} value={formatDate(locale, me.created_at)} />
        ) : null}
      </dl>
    </Panel>
  );
};

/**
 * The name, editable in place: Edit turns the row into a field with Save and Cancel, Escape
 * cancels, and the saved name comes back from the API so the greeting and the row agree.
 */
const NameRow: React.FC<{ name: string; onRenamed: (me: Me) => void }> = ({ name, onRenamed }) => {
  const t = useUserMessages();
  const onExpired = useSessionExpired();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(name);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const editRef = useRef<HTMLButtonElement>(null);
  const inputId = useId();

  useEffect(() => {
    if (!saved) return;
    const timer = window.setTimeout(() => setSaved(false), 3000);
    return () => window.clearTimeout(timer);
  }, [saved]);

  const open = () => {
    setValue(name);
    setError(null);
    setSaved(false);
    setEditing(true);
  };

  const close = () => {
    setEditing(false);
    setError(null);
    // Back to the button that opened the field, so keyboard focus is not lost.
    window.requestAnimationFrame(() => editRef.current?.focus());
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next = value.trim();
    if (!next) {
      setError(t.overview.nameRequired);
      return;
    }
    if (next.length > MAX_USERNAME_LENGTH) {
      setError(format(t.overview.nameTooLong, { max: MAX_USERNAME_LENGTH }));
      return;
    }
    if (next === name) {
      close();
      return;
    }
    setPending(true);
    setError(null);
    try {
      onRenamed(await api.updateUsername(next));
      setSaved(true);
      close();
    } catch (err) {
      if (err instanceof ApiError && err.isUnauthorized) {
        onExpired();
        return;
      }
      setError(errorMessage(t, err));
    } finally {
      setPending(false);
    }
  };

  if (editing) {
    return (
      <div className="flex flex-col gap-1.5">
        <dt>
          <label htmlFor={inputId} className="text-muted-foreground">
            {t.overview.accountName}
          </label>
        </dt>
        <dd>
          <form onSubmit={submit} className="flex flex-col gap-2" noValidate>
            <Input
              id={inputId}
              name="name"
              autoComplete="name"
              autoFocus
              maxLength={MAX_USERNAME_LENGTH}
              value={value}
              aria-invalid={error ? true : undefined}
              aria-describedby={`${inputId}-hint`}
              onChange={(e) => {
                setValue(e.target.value);
                setError(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  e.preventDefault();
                  close();
                }
              }}
            />
            <p
              id={`${inputId}-hint`}
              className={cn('text-xs', error ? 'text-destructive' : 'text-muted-foreground')}
              aria-live="polite"
            >
              {error ?? format(t.overview.nameHint, { max: MAX_USERNAME_LENGTH })}
            </p>
            <div className="flex gap-2">
              <Button type="submit" size="sm" disabled={pending}>
                {pending && <Loader2 className="animate-spin" />}
                {pending ? t.overview.saving : t.overview.save}
              </Button>
              <Button type="button" size="sm" variant="ghost" onClick={close} disabled={pending}>
                {t.overview.cancel}
              </Button>
            </div>
          </form>
        </dd>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <dt className="text-muted-foreground">{t.overview.accountName}</dt>
      <dd className="flex min-w-0 items-center gap-1 sm:justify-end">
        <span className="min-w-0 break-words font-medium">{name}</span>
        {saved && (
          <span role="status" className="flex items-center text-success">
            <Check className="size-4" aria-hidden="true" />
            <span className="sr-only">{t.overview.nameSaved}</span>
          </span>
        )}
        <Button
          ref={editRef}
          type="button"
          variant="ghost"
          size="icon"
          onClick={open}
          aria-label={t.overview.editName}
          title={t.overview.editName}
          className="size-8 shrink-0 text-muted-foreground hover:text-foreground"
        >
          <Pencil className="size-3.5" />
        </Button>
      </dd>
    </div>
  );
};

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
    <dt className="text-muted-foreground">{label}</dt>
    <dd className="min-w-0 break-words font-medium sm:text-right">{value}</dd>
  </div>
);
