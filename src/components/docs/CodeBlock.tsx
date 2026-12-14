'use client';

import React, { useEffect, useRef, useState } from 'react';

import { Check, Copy } from 'lucide-react';

import { useMessages } from '@/i18n/LocaleProvider';

/** A fenced block with a copy button: the install commands are there to be pasted. */
export const CodeBlock: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const t = useMessages().docs.code;
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = () =>
    navigator.clipboard
      .writeText(ref.current?.textContent?.replace(/\n$/, '') ?? '')
      .then(() => setCopied(true))
      .catch(() => undefined);

  return (
    <div className="relative mb-4">
      {/* Focusable, so a long line can be scrolled with the arrow keys. */}
      <pre ref={ref} tabIndex={0} className="!mb-0 !pr-14">
        {children}
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? t.copied : t.copy}
        title={copied ? t.copied : t.copy}
        className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? t.copied : ''}
      </span>
    </div>
  );
};
