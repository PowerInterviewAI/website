'use client';

import React from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { track } from '@/lib/analytics';

export interface StoryTab {
  /** The tab's value, and the id of its panel's anchor (`/#coding`) when `anchor` is set. */
  value: string;
  label: string;
  /** A home-page anchor that should open this tab: an old section id that is now a panel. */
  anchor?: string;
  panel: React.ReactNode;
}

/** `#coding` -> `coding`. A malformed escape such as `#%E0` is compared as written, not thrown. */
function decodeHash(hash: string): string {
  const raw = hash.replace(/^#/, '');
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/**
 * Tabs that keep every panel in the HTML. Radix unmounts an inactive panel unless `forceMount` is
 * set, and with it set never hides one, so the inactive panels are hidden by `data-state` instead:
 * their copy stays in the page for search engines and Ctrl+F.
 *
 * A panel that used to be a section of its own keeps its anchor. `/#coding` from an old link, the
 * footer or another page opens that tab and scrolls to the tabs, on arrival, on a hash change, on
 * Back/Forward and on an in-page link click, since the browser cannot scroll to a hidden panel.
 */
export const StoryTabs: React.FC<{ label: string; tabs: readonly StoryTab[] }> = ({
  label,
  tabs,
}) => {
  const [value, setValue] = React.useState(tabs[0]?.value);
  const listRef = React.useRef<HTMLDivElement>(null);
  // Read at hash-change time, so the listener is added once whatever the props' identity.
  const tabsRef = React.useRef(tabs);
  tabsRef.current = tabs;

  React.useEffect(() => {
    const open = (hash: string) => {
      const tab = hash && tabsRef.current.find((item) => item.anchor === hash);
      if (!tab) return;
      setValue(tab.value);
      requestAnimationFrame(() => listRef.current?.scrollIntoView({ block: 'start' }));
    };
    const fromLocation = () => open(decodeHash(window.location.hash));

    // A link to a tab's anchor on this page: clicking the hash the URL already has, or a
    // next/link navigation (history.pushState), fires no hashchange, so clicks are watched too.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href*="#"]');
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.origin !== window.location.origin || link.pathname !== window.location.pathname) {
        return;
      }
      open(decodeHash(link.hash));
    };

    fromLocation();
    window.addEventListener('hashchange', fromLocation);
    window.addEventListener('popstate', fromLocation);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('hashchange', fromLocation);
      window.removeEventListener('popstate', fromLocation);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const select = (next: string) => {
    setValue(next);
    track('story_tab_select', { tab: next });
  };

  return (
    <Tabs value={value} onValueChange={select}>
      <div ref={listRef} className="flex scroll-mt-24 justify-center">
        {/* Three equal columns whose labels wrap inside their own third, like the install tabs:
            the Spanish labels run past a phone's width on one line. */}
        <TabsList aria-label={label} className="h-auto w-full max-w-2xl items-stretch">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="min-h-11 min-w-0 flex-1 basis-0 whitespace-normal text-balance px-2 py-2 text-center leading-tight [hyphens:auto] sm:px-4"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {tabs.map((tab) => (
        <TabsContent
          key={tab.value}
          value={tab.value}
          forceMount
          className="mt-10 data-[state=inactive]:hidden md:mt-14"
        >
          <div id={tab.anchor}>{tab.panel}</div>
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default StoryTabs;
