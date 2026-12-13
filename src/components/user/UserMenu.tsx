'use client';

import React, { useRef, useState } from 'react';

import { LogIn, LogOut, UserRound } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ROUTES } from '@/config/routes';
import { useSignOut } from '@/hooks/user/useSignOut';
import { useSignedIn } from '@/hooks/user/useSignedIn';
import { useMessages } from '@/i18n/LocaleProvider';
import { LocalizedLink } from '@/i18n/LocalizedLink';
import { ApiError, api } from '@/lib/api/client';
import { markSignedOut } from '@/lib/api/session';
import type { Me } from '@/lib/api/types';
import { cn } from '@/lib/utils';

import { ACCOUNT_NAV } from './accountNav';

/**
 * The header's account entry: "Sign in" for a visitor, a menu for a signed-in user. Decided
 * after mount from the signed-in hint, so the page stays static and no request is made; the
 * slot keeps its size meanwhile so nothing shifts when it resolves.
 */
export const UserMenu: React.FC<{ className?: string }> = ({ className }) => {
  const t = useMessages().userChrome.menu;
  const signedIn = useSignedIn();
  const { signOut, pending, failed } = useSignOut();
  const [me, setMe] = useState<Me | null>(null);

  const loading = useRef(false);

  // Who is signed in, fetched when the menu opens rather than on every page view (the header is
  // on every marketing page, and most visits never open it), and again on every opening: another
  // tab may have switched account, or the user renamed themselves, since the last one.
  const loadMe = () => {
    if (loading.current) return;
    loading.current = true;
    // Not the account from the last opening: if this fetch fails, a stale name must not stay up.
    setMe(null);
    api
      .me()
      .then(setMe)
      .catch((err: unknown) => {
        // A dead session: drop the hint so the header goes back to "Sign in".
        if (err instanceof ApiError && err.isUnauthorized) markSignedOut();
      })
      .finally(() => {
        loading.current = false;
      });
  };

  if (signedIn === null) {
    // The signed-in trigger's size, so the header does not shift when the hint resolves.
    return <span className={cn('inline-block size-10', className)} aria-hidden="true" />;
  }

  if (!signedIn) {
    return (
      <Button asChild variant="ghost" size="sm" className={className}>
        <LocalizedLink href={ROUTES.signIn} prefetch={false}>
          {t.signIn}
        </LocalizedLink>
      </Button>
    );
  }

  return (
    <DropdownMenu onOpenChange={(open) => open && loadMe()}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={t.openMenu}
          className={cn('text-muted-foreground hover:text-foreground', className)}
        >
          <span className="flex size-8 items-center justify-center rounded-full border border-border bg-surface-1">
            <UserRound className="size-4" />
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel className="flex flex-col gap-0.5">
          {me ? (
            <>
              <span className="truncate text-sm font-semibold text-foreground">{me.username}</span>
              <span className="truncate text-xs font-normal text-muted-foreground">{me.email}</span>
            </>
          ) : (
            <span>{t.userArea}</span>
          )}
        </DropdownMenuLabel>
        {ACCOUNT_NAV.map(({ key, href, icon: Icon }) => (
          <DropdownMenuItem key={key} asChild>
            <LocalizedLink href={href} prefetch={false}>
              <Icon />
              {t[key]}
            </LocalizedLink>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          disabled={pending}
          onSelect={(event) => {
            event.preventDefault();
            void signOut();
          }}
        >
          <LogOut />
          {t.signOut}
        </DropdownMenuItem>
        <p role="alert" className="max-w-56 px-2 text-xs text-destructive [&:not(:empty)]:py-1.5">
          {failed ? t.signOutFailed : null}
        </p>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

/** The same entries for the mobile menu sheet, as plain links. */
export const UserMenuLinks: React.FC<{ onNavigate?: () => void }> = ({ onNavigate }) => {
  const t = useMessages().userChrome.menu;
  const signedIn = useSignedIn();
  const { signOut, pending, failed } = useSignOut();

  if (signedIn === null) return null;

  if (!signedIn) {
    return (
      <Button asChild variant="outline">
        <LocalizedLink href={ROUTES.signIn} prefetch={false} onClick={onNavigate}>
          <LogIn />
          {t.signIn}
        </LocalizedLink>
      </Button>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <Button asChild variant="outline">
        <LocalizedLink href={ROUTES.user} prefetch={false} onClick={onNavigate}>
          <UserRound />
          {t.userArea}
        </LocalizedLink>
      </Button>
      <Button
        variant="ghost"
        disabled={pending}
        onClick={() => {
          // The menu stays open until it has worked, since that is where a failure is said.
          void signOut().then((done) => done && onNavigate?.());
        }}
      >
        <LogOut />
        {t.signOut}
      </Button>
      <p role="alert" className="text-center text-xs text-destructive">
        {failed ? t.signOutFailed : null}
      </p>
    </div>
  );
};
