import React from 'react';

import { SiDiscord, SiGithub, SiTelegram, SiX } from '@icons-pack/react-simple-icons';
import { ArrowUpRight, Mail } from 'lucide-react';

import { Reveal } from '@/components/ui/reveal';
import { Section, SectionHeading } from '@/components/ui/section';
import { SECTIONS } from '@/config/routes';
import { DISCORD_URL, SUPPORT_EMAIL } from '@/config/site';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import type { Contact } from '@/i18n/messages/en/contact';

interface Channel {
  icon: React.ComponentType<{ className?: string }>;
  name: string;
  handle: string;
  blurb: string;
  href: string;
  external?: boolean;
}

const getChannels = (copy: Contact): Channel[] => [
  {
    icon: SiDiscord,
    name: 'Discord',
    handle: copy.discord.handle,
    blurb: copy.discord.blurb,
    href: DISCORD_URL,
    external: true,
  },
  {
    icon: SiTelegram,
    name: 'Telegram',
    handle: '@power_interview_ai',
    blurb: copy.telegram.blurb,
    href: 'https://t.me/power_interview_ai',
    external: true,
  },
  {
    icon: SiX,
    name: 'X',
    handle: '@power_interview',
    blurb: copy.x.blurb,
    href: 'https://x.com/power_interview',
    external: true,
  },
  {
    icon: Mail,
    name: copy.email.name,
    handle: SUPPORT_EMAIL,
    blurb: copy.email.blurb,
    href: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    icon: SiGithub,
    name: 'GitHub',
    handle: 'PowerInterviewAI/client-app',
    blurb: copy.github.blurb,
    href: 'https://github.com/PowerInterviewAI/client-app',
    external: true,
  },
];

export const ContactSection: React.FC<{ locale: Locale }> = ({ locale }) => {
  const copy = getMessages(locale).contact;

  return (
    <Section id={SECTIONS.contact} size="sm" aria-labelledby="contact-heading">
      <SectionHeading
        id="contact-heading"
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {getChannels(copy).map((channel, index) => (
          <Reveal key={channel.name} delay={Math.min(index, 4) * 60}>
            <a
              href={channel.href}
              target={channel.external ? '_blank' : undefined}
              rel={channel.external ? 'noopener noreferrer' : undefined}
              className="surface-card group flex h-full flex-col gap-3 rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 text-primary ring-1 ring-inset ring-primary/25 transition-colors group-hover:bg-primary/15">
                <channel.icon className="size-5" />
              </span>

              <span className="w-full min-w-0 flex-1">
                <span className="flex items-center gap-1.5">
                  <span className="font-medium text-foreground">{channel.name}</span>
                  <ArrowUpRight
                    className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-0.5 block font-mono text-xs text-primary [overflow-wrap:anywhere] lg:text-[0.6875rem]">
                  {channel.handle}
                </span>
                <span className="mt-1.5 block text-sm text-muted-foreground">{channel.blurb}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default ContactSection;
