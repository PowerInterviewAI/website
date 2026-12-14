'use client';

import React from 'react';

import { ArrowRight, Check, Download } from 'lucide-react';

import { DownloadCta } from '@/components/DownloadCta';
import { DesktopLinkButton } from '@/components/sections/hero/DesktopLinkButton';
import { useDevice } from '@/components/sections/hero/useDevice';
import { Button } from '@/components/ui/button';
import { docPath } from '@/config/routes';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { useUserMessages } from '@/i18n/UserMessagesProvider';
import { cn } from '@/lib/utils';

import { Panel } from './states';

/**
 * What a new account does next, shown until it has spent any of its free time: nothing in this
 * browser can tell that the app was installed, but time spent proves it. The download is the
 * page's one solid button meanwhile. On a phone, where the app cannot be installed, it sends the
 * link to a computer instead.
 */
export const GetStarted: React.FC = () => {
  const t = useUserMessages().overview;
  const device = useDevice();

  return (
    <Panel title={t.start.title}>
      <ol className="flex flex-col">
        <Step
          done
          title={t.start.account}
          aside={<span className="text-sm text-muted-foreground">{t.start.done}</span>}
        />
        <Step
          n={2}
          title={t.start.install}
          body={t.start.installBody}
          aside={
            device === 'mobile' ? (
              <DesktopLinkButton placement="user_start" size="default" />
            ) : (
              <DownloadCta placement="user_start">
                <Download />
                {t.download}
              </DownloadCta>
            )
          }
        />
        <Step
          n={3}
          last
          title={t.start.practice}
          body={t.start.practiceBody}
          aside={
            <Button asChild variant="outline">
              <LocalizedLink href={docPath('mock-interview')} prefetch={false}>
                {t.start.guide}
                <ArrowRight className="rtl:rotate-180" />
              </LocalizedLink>
            </Button>
          }
        />
      </ol>
    </Panel>
  );
};

const Step: React.FC<{
  title: string;
  aside: React.ReactNode;
  body?: string;
  n?: number;
  done?: boolean;
  last?: boolean;
}> = ({ title, body, aside, n, done, last }) => (
  <li className="relative flex gap-4 pb-6 last:pb-0">
    {/* The line joining one step's marker to the next. */}
    {!last && (
      <span
        aria-hidden="true"
        className="absolute bottom-1 left-4 top-9 w-px -translate-x-1/2 bg-border"
      />
    )}
    <span
      className={
        done
          ? 'flex size-8 shrink-0 items-center justify-center rounded-full bg-success/15 text-success'
          : 'flex size-8 shrink-0 items-center justify-center rounded-full border border-border-strong text-sm font-semibold'
      }
      aria-hidden="true"
    >
      {done ? <Check className="size-4" /> : n}
    </span>
    <div
      className={cn(
        'flex min-w-0 flex-1 justify-between gap-3 pt-1 sm:gap-6',
        !done && 'flex-col sm:flex-row sm:items-start'
      )}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <h3 className={done ? 'font-medium text-muted-foreground' : 'font-medium'}>{title}</h3>
        {body && <p className="max-w-prose text-sm text-muted-foreground">{body}</p>}
      </div>
      <div className="shrink-0">{aside}</div>
    </div>
  </li>
);
