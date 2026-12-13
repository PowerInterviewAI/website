'use client';

import { useEffect, useState } from 'react';

import { SIGNED_IN_EVENT, isMarkedSignedIn } from '@/lib/api/session';

/**
 * Whether this browser holds the signed-in hint. `null` until mounted: the server cannot know,
 * so the header renders a fixed-size placeholder rather than guessing and flipping.
 */
export function useSignedIn(): boolean | null {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setSignedIn(isMarkedSignedIn());
    update();
    window.addEventListener(SIGNED_IN_EVENT, update);
    // Another tab signing in or out changes the cookie without an event here.
    window.addEventListener('focus', update);
    // Back to a page the browser kept as it was, from before a sign-in or sign-out.
    window.addEventListener('pageshow', update);
    return () => {
      window.removeEventListener('pageshow', update);
      window.removeEventListener(SIGNED_IN_EVENT, update);
      window.removeEventListener('focus', update);
    };
  }, []);

  return signedIn;
}
