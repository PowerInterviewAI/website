'use client';

import React, { useState } from 'react';

import { Menu } from 'lucide-react';

import Container from '@/components/Container';
import { EnglishOnlyNotice } from '@/components/EnglishOnlyNotice';
import { SkipToContent } from '@/components/SkipToContent';
import { FooterSection } from '@/components/sections/FooterSection';
import { Header } from '@/components/sections/Header';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useMessages } from '@/i18n/LocaleProvider';
import { cn } from '@/lib/utils';

import { DocsSearchButton, DocsSearchProvider } from './DocsSearch';
import { type DocNavGroup, DocsSidebar } from './DocsSidebar';

interface DocsLayoutProps {
  groups: DocNavGroup[];
  /** The page's table of contents, in a column of its own on wide screens. */
  toc?: React.ReactNode;
  /** The page's text is English under another locale (a doc not translated yet): say so. */
  englishOnly?: boolean;
  children?: React.ReactNode;
}

/**
 * Sidebar, article, table of contents. Below `lg` the sidebar moves into a drawer, opened from a
 * bar that stays under the header with the search beside it, so neither is ever a scroll away.
 */
export const DocsLayout: React.FC<DocsLayoutProps> = ({
  groups,
  toc,
  englishOnly = false,
  children,
}) => {
  const t = useMessages().docs.sidebar;
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <DocsSearchProvider groups={groups}>
      <div className="flex min-h-screen flex-col">
        <SkipToContent />
        <Header />

        <div className="sticky top-16 z-30 border-b border-border bg-background/95 backdrop-blur lg:hidden">
          <Container className="flex items-center gap-2 py-2">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="shrink-0 rounded-lg">
                  <Menu />
                  {t.menu}
                </Button>
              </SheetTrigger>
              <SheetContent title={t.menuDialog} closeLabel={t.close} className="max-w-xs px-3">
                <DocsSidebar
                  groups={groups}
                  onLinkClick={() => setMenuOpen(false)}
                  className="mt-10"
                />
              </SheetContent>
            </Sheet>
            <DocsSearchButton />
          </Container>
        </div>

        <Container className="flex-1">
          <div
            className={cn(
              'grid grid-cols-[minmax(0,1fr)] gap-10 py-6 md:py-8 lg:grid-cols-[14rem_minmax(0,1fr)]',
              toc && 'xl:grid-cols-[14rem_minmax(0,1fr)_13rem]'
            )}
          >
            <div className="hidden lg:block">
              <div className="sticky top-24 flex max-h-[calc(100vh-7rem)] flex-col gap-5 overflow-y-auto pb-4">
                <DocsSearchButton className="shrink-0" />
                <DocsSidebar groups={groups} />
              </div>
            </div>

            {/* Deliberately NOT .markdown-body - that class carries github-markdown-css, which
                restyles every ol/ul/a underneath it. The docs chrome (breadcrumb, pager, index
                cards) lives here; only the rendered markdown opts into it. */}
            <main id="main" className="min-w-0 scroll-mt-20">
              {englishOnly && <EnglishOnlyNotice className="mb-6" />}
              {children}
            </main>

            {toc && <div className="hidden xl:block">{toc}</div>}
          </div>
        </Container>

        <FooterSection />
      </div>
    </DocsSearchProvider>
  );
};

export default DocsLayout;
