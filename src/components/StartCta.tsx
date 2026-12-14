'use client';

import React from 'react';

import { Button, type ButtonProps } from '@/components/ui/button';
import { DOWNLOAD_HREF, ROUTES } from '@/config/routes';
import { useSignedIn } from '@/hooks/user/useSignedIn';
import { LocalizedLink } from '@/i18n/LocalizedLink';

type StartCtaProps = Omit<ButtonProps, 'asChild' | 'onClick'> & {
  children: React.ReactNode;
  /** What a signed-in reader sees instead, when the label itself speaks of the account. */
  signedInLabel?: React.ReactNode;
  /** The button's look once signed in, where the download is an extra rather than the next step. */
  signedInVariant?: ButtonProps['variant'];
  /** Reported with the click, to compare which calls to action work. */
  placement: string;
};

/**
 * The marketing pages' one next step, the same as the hero's: create the free account, which holds
 * the free minutes and then offers the download. It also works on a phone, where the desktop app
 * cannot be installed and a download button was a dead end. A reader who already has an account is
 * past that step and gets the install options.
 *
 * Until the signed-in hint resolves, and for crawlers, it is the sign-up link. A control whose
 * label says "Download" is `DownloadCta`, never this.
 */
export const StartCta = React.forwardRef<HTMLButtonElement, StartCtaProps>(
  ({ children, signedInLabel, signedInVariant, variant, placement, ...props }, ref) => {
    const signedIn = useSignedIn();
    return (
      <Button
        ref={ref}
        asChild
        variant={signedIn ? (signedInVariant ?? variant) : variant}
        {...props}
      >
        <LocalizedLink
          href={signedIn ? DOWNLOAD_HREF : ROUTES.signUp}
          prefetch={false}
          data-track={signedIn ? 'download_cta' : 'signup_cta'}
          data-placement={placement}
        >
          {signedIn ? (signedInLabel ?? children) : children}
        </LocalizedLink>
      </Button>
    );
  }
);
StartCta.displayName = 'StartCta';

export default StartCta;
