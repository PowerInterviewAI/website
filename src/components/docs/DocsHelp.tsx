import React from 'react';

import { SiDiscord } from '@icons-pack/react-simple-icons';
import { Mail } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { DISCORD_URL, SUPPORT_EMAIL } from '@/config/site';
import type { Docs } from '@/i18n/messages/en/docs';

/** Where to go when the docs did not answer it: the end of every doc and of the index. */
export const DocsHelp: React.FC<{ copy: Docs['help'] }> = ({ copy }) => (
  <aside className="mt-12 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
    <div className="flex flex-col gap-1">
      <p className="font-semibold">{copy.title}</p>
      <p className="max-w-prose text-sm text-muted-foreground">{copy.body}</p>
    </div>
    <div className="flex shrink-0 flex-wrap gap-2">
      <Button asChild size="sm" variant="outline">
        <a href={`mailto:${SUPPORT_EMAIL}`}>
          <Mail />
          {copy.email}
        </a>
      </Button>
      <Button asChild size="sm" variant="outline">
        <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
          <SiDiscord className="size-4" />
          {copy.discord}
        </a>
      </Button>
    </div>
  </aside>
);
