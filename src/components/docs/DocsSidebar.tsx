'use client';

import { LayoutGrid } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { ROUTES, docPath } from '@/config/routes';
import { useMessages } from '@/i18n/LocaleProvider';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { stripLocale } from '@/i18n/config';
import type { DocGroupKey } from '@/lib/docs';
import { cn } from '@/lib/utils';

export interface DocNavItem {
  slug: string;
  title: string;
}

export interface DocNavGroup {
  key: DocGroupKey;
  docs: DocNavItem[];
}

interface DocsSidebarProps {
  groups: DocNavGroup[];
  className?: string;
  onLinkClick?: () => void;
}

const linkClass = (active: boolean) =>
  cn(
    'flex min-h-10 items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-9 lg:py-1.5',
    active
      ? 'bg-primary/10 font-medium text-primary'
      : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
  );

/** Every doc under its group, the same list in the desktop column and the phone's drawer. */
export const DocsSidebar: React.FC<DocsSidebarProps> = ({ groups, className, onLinkClick }) => {
  const pathname = stripLocale(usePathname());
  const { sidebar: t, pages } = useMessages().docs;
  // Named from the reader's catalogue here, not only on the server: the docs 404 receives no
  // locale, so the names it passes in are English.
  const nameOf = (doc: DocNavItem) => (pages as Record<string, string>)[doc.slug] ?? doc.title;
  const atRoot = pathname === ROUTES.docs;

  return (
    <nav aria-label={t.documentation} className={cn('flex flex-col gap-6', className)}>
      {/* The way back to the docs root. Without it a reader who lands on a doc page from search
          has no route to the index short of the header's Docs link, which the phone's drawer
          covers. */}
      <LocalizedLink
        href={ROUTES.docs}
        prefetch={false}
        onClick={onLinkClick}
        aria-current={atRoot ? 'page' : undefined}
        className={linkClass(atRoot)}
      >
        <LayoutGrid className="size-4 shrink-0" aria-hidden="true" />
        {t.all}
      </LocalizedLink>

      {groups.map((group) => (
        <div key={group.key} className="flex flex-col gap-1">
          <p id={`docs-group-${group.key}`} className="px-3 pb-1 text-sm font-semibold">
            {t.groups[group.key]}
          </p>
          <ul aria-labelledby={`docs-group-${group.key}`} className="flex flex-col gap-0.5">
            {group.docs.map((doc) => {
              const active = pathname === docPath(doc.slug);
              return (
                <li key={doc.slug}>
                  <LocalizedLink
                    href={docPath(doc.slug)}
                    prefetch={false}
                    onClick={onLinkClick}
                    aria-current={active ? 'page' : undefined}
                    className={linkClass(active)}
                  >
                    {nameOf(doc)}
                  </LocalizedLink>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
};

export default DocsSidebar;
