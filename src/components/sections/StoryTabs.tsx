'use client';

import React from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export interface StoryTab {
  /** The tab's value, and the id of its panel's anchor (`/#coding`) when `anchor` is set. */
  value: string;
  label: string;
  /** A home-page anchor that should open this tab: an old section id that is now a panel. */
  anchor?: string;
  panel: React.ReactNode;
}

/**
 * Tabs that keep every panel in the HTML. Radix unmounts an inactive panel unless `forceMount` is
 * set, and with it set never hides one, so the inactive panels are hidden by `data-state` instead:
 * their copy stays in the page for search engines and Ctrl+F.
 *
 * A panel that used to be a section of its own keeps its anchor. `/#coding` from an old link, the
 * footer or another page opens that tab and scrolls to the tabs, on arrival and on a later hash
 * change, since the browser cannot scroll to a panel that is hidden.
 */
export const StoryTabs: React.FC<{ label: string; tabs: readonly StoryTab[] }> = ({
  label,
  tabs,
}) => {
  const [value, setValue] = React.useState(tabs[0]?.value);
  const listRef = React.useRef<HTMLDivElement>(null);
  const anchors = tabs.map((tab) => `${tab.anchor ?? ''}=${tab.value}`).join('|');

  React.useEffect(() => {
    const byAnchor = new Map(
      anchors
        .split('|')
        .map((pair) => pair.split('='))
        .filter(([anchor]) => anchor)
        .map(([anchor, tab]) => [anchor, tab] as const)
    );
    const sync = () => {
      const tab = byAnchor.get(decodeURIComponent(window.location.hash.slice(1)));
      if (!tab) return;
      setValue(tab);
      requestAnimationFrame(() => listRef.current?.scrollIntoView({ block: 'start' }));
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [anchors]);

  return (
    <Tabs value={value} onValueChange={setValue}>
      <div ref={listRef} className="flex scroll-mt-24 justify-center">
        <TabsList aria-label={label} className="h-auto max-w-full flex-wrap">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="px-4 py-2">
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
