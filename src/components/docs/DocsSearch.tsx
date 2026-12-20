'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { FileText, Hash, Search, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

import type { DocSearchEntry } from '@/app/docs-search/[file]/route';
import { docPath } from '@/config/routes';
import { SUPPORT_EMAIL } from '@/config/site';
import { useLocale, useMessages } from '@/i18n/LocaleProvider';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { type Locale, stripLocale } from '@/i18n/config';
import { format } from '@/i18n/format';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

import type { DocNavGroup } from './DocsSidebar';
import { findInDocs, highlight, searchTerms, snippet } from './searchDocs';

const OpenSearch = createContext<() => void>(() => undefined);

// One request per language per visit, shared by every opening of the dialog. A failed one is
// forgotten, so opening the dialog again retries.
const indexRequests = new Map<Locale, Promise<DocSearchEntry[]>>();
const loadIndex = (locale: Locale): Promise<DocSearchEntry[]> => {
  let request = indexRequests.get(locale);
  if (!request) {
    request = fetch(`/docs-search/${locale}.json`)
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<DocSearchEntry[]>;
      })
      .catch((error: unknown) => {
        indexRequests.delete(locale);
        throw error;
      });
    indexRequests.set(locale, request);
  }
  return request;
};

/**
 * The search dialog and the one way to open it (`DocsSearchButton`, Ctrl+K, Cmd+K or `/`). It
 * wraps the docs layout, so the sidebar, the phone bar and the index page share a single dialog.
 */
export const DocsSearchProvider: React.FC<{
  groups: DocNavGroup[];
  children: React.ReactNode;
}> = ({ groups, children }) => {
  const t = useMessages().docs.search;
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = !!target?.closest('input, textarea, select, [contenteditable="true"]');
      const combo = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
      const slash = event.key === '/' && !typing && !event.ctrlKey && !event.metaKey;
      if (!combo && !slash) return;
      event.preventDefault();
      setOpen(true);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <OpenSearch.Provider value={show}>
      {children}
      <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <DialogPrimitive.Content
            aria-describedby={undefined}
            className="fixed inset-x-0 top-0 z-50 flex max-h-dvh flex-col overflow-hidden border-b border-border bg-popover shadow-elevation-3 focus:outline-none sm:inset-x-auto sm:left-1/2 sm:top-[12vh] sm:max-h-[70vh] sm:w-full sm:max-w-xl sm:-translate-x-1/2 sm:rounded-2xl sm:border"
          >
            <DialogPrimitive.Title className="sr-only">{t.open}</DialogPrimitive.Title>
            <SearchPanel groups={groups} onClose={() => setOpen(false)} />
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </OpenSearch.Provider>
  );
};

/** Looks like the field it opens. `size="lg"` is the docs index, where search leads the page. */
export const DocsSearchButton: React.FC<{ size?: 'md' | 'lg'; className?: string }> = ({
  size = 'md',
  className,
}) => {
  const t = useMessages().docs.search;
  const open = useContext(OpenSearch);
  const [mac, setMac] = useState(false);
  useEffect(() => setMac(/mac|iphone|ipad/i.test(navigator.userAgent)), []);

  return (
    <button
      type="button"
      onClick={open}
      aria-keyshortcuts="Control+K Meta+K"
      className={cn(
        'flex w-full min-w-0 items-center gap-2.5 rounded-lg border border-input bg-card text-left text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        size === 'lg' ? 'h-12 px-4 text-base' : 'h-10 px-3 text-sm',
        className
      )}
    >
      <Search className="size-4 shrink-0" aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate">{size === 'lg' ? t.placeholder : t.open}</span>
      <kbd
        aria-hidden="true"
        className="hidden shrink-0 rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[0.6875rem] lg:inline"
      >
        {mac ? '⌘K' : 'Ctrl K'}
      </kbd>
    </button>
  );
};

interface Option {
  key: string;
  slug: string;
  id: string;
  title: string;
  context?: string;
  text?: string;
}

/** Mounted with the dialog, so every opening starts from an empty field. */
const SearchPanel: React.FC<{ groups: DocNavGroup[]; onClose: () => void }> = ({
  groups,
  onClose,
}) => {
  const t = useMessages().docs;
  const locale = useLocale();
  const pathname = stripLocale(usePathname());
  const listId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [index, setIndex] = useState<DocSearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadIndex(locale)
      .then((entries) => !cancelled && setIndex(entries))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [locale]);

  const terms = useMemo(() => searchTerms(query), [query]);
  const searching = terms.length > 0;

  const options: Option[] = useMemo(() => {
    if (!searching) {
      return groups.flatMap((group) =>
        group.docs.map((doc) => ({
          key: doc.slug,
          slug: doc.slug,
          id: '',
          title: (t.pages as Record<string, string>)[doc.slug] ?? doc.title,
        }))
      );
    }
    return findInDocs(index ?? [], terms).map((entry) => ({
      key: `${entry.slug}#${entry.id}`,
      slug: entry.slug,
      id: entry.id,
      title: entry.heading ?? entry.page,
      context: entry.heading ? entry.page : undefined,
      text: snippet(entry.text, terms),
    }));
  }, [searching, groups, index, terms, t.pages]);

  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [active]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    // Enter while an input method is composing picks a character, not a result.
    if (event.nativeEvent.isComposing || options.length === 0) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (i + step + options.length) % options.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      listRef.current?.querySelector<HTMLAnchorElement>('[aria-selected="true"]')?.click();
    }
  };

  const choose = (option: Option) => {
    // The page only, never what was typed: a query can hold anything.
    if (searching) track('docs_search', { slug: option.slug });
    onClose();
  };

  const waiting = searching && !index && !failed;

  return (
    <>
      <div className="flex items-center gap-3 border-b border-border px-4">
        <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <input
          // 16px on phones, or iOS zooms the page on focus.
          className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          type="text"
          role="combobox"
          autoFocus
          autoComplete="off"
          spellCheck={false}
          aria-label={t.search.open}
          aria-expanded={options.length > 0}
          aria-controls={listId}
          aria-activedescendant={options[active] ? `${listId}-${active}` : undefined}
          placeholder={t.search.placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
        />
        <DialogPrimitive.Close
          aria-label={t.search.close}
          className="-mr-1 rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="size-4" />
        </DialogPrimitive.Close>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-2" aria-busy={waiting || undefined}>
        {searching && failed ? (
          <p role="alert" className="px-3 py-8 text-center text-sm text-muted-foreground">
            {t.search.failed}
          </p>
        ) : searching && index && options.length === 0 ? (
          <div role="status" className="flex flex-col items-center gap-1 px-3 py-8 text-center">
            <p className="break-all text-sm font-medium">
              {format(t.search.empty, { query: query.trim() })}
            </p>
            <p className="text-sm text-muted-foreground">{t.search.emptyHint}</p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="mt-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>
        ) : (
          options.length > 0 && (
            <p className="px-3 pb-1 pt-2 text-xs font-medium text-muted-foreground">
              {searching ? t.search.results : t.search.all}
            </p>
          )
        )}

        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={searching ? t.search.results : t.search.all}
        >
          {options.map((option, i) => {
            const samePage = option.id !== '' && pathname === docPath(option.slug);
            const Icon = option.id ? Hash : FileText;
            const props = {
              id: `${listId}-${i}`,
              role: 'option',
              'aria-selected': i === active,
              tabIndex: -1,
              onMouseMove: () => setActive(i),
              onClick: () => choose(option),
              className: cn(
                'flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm',
                i === active && 'bg-accent'
              ),
            };
            const body = (
              <>
                <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">
                    <Marked text={option.title} terms={terms} />
                  </span>
                  {option.context && (
                    <span className="block text-xs text-muted-foreground">{option.context}</span>
                  )}
                  {option.text && (
                    <span className="mt-0.5 line-clamp-2 text-muted-foreground">
                      <Marked text={option.text} terms={terms} />
                    </span>
                  )}
                </span>
              </>
            );
            // A heading of the page already open is a plain hash link: the browser scrolls, and
            // Next's router stays out of it (see plainAnchor on NavLink).
            return samePage ? (
              <a key={option.key} href={`#${option.id}`} {...props}>
                {body}
              </a>
            ) : (
              <LocalizedLink
                key={option.key}
                href={`${docPath(option.slug)}${option.id ? `#${option.id}` : ''}`}
                prefetch={false}
                {...props}
              >
                {body}
              </LocalizedLink>
            );
          })}
        </div>
      </div>
    </>
  );
};

const Marked: React.FC<{ text: string; terms: string[] }> = ({ text, terms }) => (
  <>
    {highlight(text, terms).map((part, i) =>
      part.match ? (
        <mark key={i} className="bg-transparent font-semibold text-primary">
          {part.text}
        </mark>
      ) : (
        <React.Fragment key={i}>{part.text}</React.Fragment>
      )
    )}
  </>
);
