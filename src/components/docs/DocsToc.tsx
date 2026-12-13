'use client';

import React, { useEffect, useRef, useState } from 'react';

import { ChevronDown } from 'lucide-react';

import { useMessages } from '@/i18n/LocaleProvider';
import { cn } from '@/lib/utils';

export interface TocItem {
  id: string;
  title: string;
  depth: 2 | 3;
}

/** A heading this far from the top counts as reached: the 4rem header plus the anchor offset. */
const REACHED_PX = 112;

/** The last heading the reader has scrolled past: the section they are in. */
function useCurrentHeading(items: TocItem[]): string | null {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let reached: string | null = null;
      for (const { id } of items) {
        const heading = document.getElementById(id);
        if (!heading) continue;
        if (heading.getBoundingClientRect().top > REACHED_PX) break;
        reached = id;
      }
      // The last sections may be too short to ever reach the top.
      const { scrollHeight, clientHeight } = document.documentElement;
      const atEnd =
        clientHeight < scrollHeight && window.scrollY + clientHeight >= scrollHeight - 2;
      setCurrent(atEnd ? (items.at(-1)?.id ?? null) : reached);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [items]);

  return current;
}

const TocLinks: React.FC<{
  items: TocItem[];
  current?: string | null;
  onNavigate?: () => void;
}> = ({ items, current, onNavigate }) => (
  <ul className="flex flex-col border-l border-border text-sm" lang="en">
    {items.map((item) => {
      const active = item.id === current;
      return (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            onClick={onNavigate}
            aria-current={active ? 'location' : undefined}
            className={cn(
              '-ml-px block border-l-2 py-1.5 pr-2 leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              item.depth === 3 ? 'pl-7' : 'pl-4',
              active
                ? 'border-primary font-medium text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            {item.title}
          </a>
        </li>
      );
    })}
  </ul>
);

/** The column beside the article on wide screens, following the reader down the page. */
export const DocsToc: React.FC<{ items: TocItem[] }> = ({ items }) => {
  const t = useMessages().docs;
  const current = useCurrentHeading(items);
  const navRef = useRef<HTMLElement>(null);

  // Keep the marked entry in view in a list longer than the screen. Only the list scrolls:
  // scrollIntoView would move the page under the reader too.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current]');
    if (!nav || !link) return;
    const box = nav.getBoundingClientRect();
    const row = link.getBoundingClientRect();
    if (row.top < box.top + 48 || row.bottom > box.bottom - 48) {
      nav.scrollTop += row.top - box.top - box.height / 2;
    }
  }, [current]);

  return (
    <nav
      ref={navRef}
      aria-label={t.toc}
      className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-4"
    >
      <p className="mb-3 text-sm font-semibold">{t.toc}</p>
      <TocLinks items={items} current={current} />
    </nav>
  );
};

/** The same list folded above the article, where there is no room for the column. */
export const DocsTocInline: React.FC<{ items: TocItem[]; className?: string }> = ({
  items,
  className,
}) => {
  const t = useMessages().docs;
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details
      ref={ref}
      className={cn('group mb-8 rounded-lg border border-border bg-card', className)}
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        {t.toc}
        <ChevronDown
          className="size-4 text-muted-foreground transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <nav aria-label={t.toc} className="px-4 pb-4 pt-1">
        <TocLinks
          items={items}
          onNavigate={() => {
            if (ref.current) ref.current.open = false;
          }}
        />
      </nav>
    </details>
  );
};
