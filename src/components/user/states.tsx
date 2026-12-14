'use client';

import React from 'react';

import { AlertTriangle, RefreshCw } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useUserMessages } from '@/i18n/UserMessagesProvider';
import type { ApiError } from '@/lib/api/client';
import { cn } from '@/lib/utils';

/** A grey block the size of the content it stands in for, so the page does not jump. */
export const Skeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div aria-hidden="true" className={cn('animate-pulse rounded-lg bg-muted', className)} />
);

/**
 * A failed load. Never an empty "nothing here": a list that failed to load and a list with
 * nothing in it must not look alike.
 */
export const LoadError: React.FC<{
  error: ApiError;
  onRetry: () => void;
  className?: string;
}> = ({ error, onRetry, className }) => {
  const t = useUserMessages().errors;
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-5 sm:flex-row sm:items-center sm:justify-between',
        className
      )}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
        <p className="text-sm">{error.isNetwork ? t.network : t.loadFailed}</p>
      </div>
      <Button variant="outline" size="sm" onClick={onRetry}>
        <RefreshCw />
        {t.retry}
      </Button>
    </div>
  );
};

/** The title of every account page, and an optional line under it saying what the page is for. */
export const PageHeader: React.FC<{ title: React.ReactNode; description?: React.ReactNode }> = ({
  title,
  description,
}) => (
  <div className="flex flex-col gap-1.5">
    <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
    {description && <p className="text-sm text-muted-foreground">{description}</p>}
  </div>
);

/** The card every user-area panel sits in. */
export const Panel: React.FC<{
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  /** Puts the title and description in a column beside the content, for a form on a wide page. */
  split?: boolean;
  as?: 'section' | 'div';
}> = ({ title, description, action, children, className, split, as: Tag = 'section' }) => (
  <Tag
    className={cn(
      'rounded-2xl border border-border bg-card p-5 shadow-elevation-1 sm:p-6',
      split && 'md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8',
      className
    )}
  >
    {(title || action) && (
      <div
        className={cn('mb-4 flex flex-wrap items-start justify-between gap-3', split && 'md:mb-0')}
      >
        <div className="flex flex-col gap-1">
          {title && <h2 className="text-base font-semibold">{title}</h2>}
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {action}
      </div>
    )}
    {children}
  </Tag>
);

/** What an auth page shows before its form hydrates: the card's outline, not a blank page. */
export const AuthCardSkeleton: React.FC = () => (
  <div className="w-full max-w-[26rem]" aria-hidden="true">
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-elevation-2 sm:p-8">
      <Skeleton className="h-7 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="mt-2 h-11 w-full" />
      <Skeleton className="h-11 w-full" />
      <Skeleton className="h-11 w-full rounded-full" />
    </div>
  </div>
);
