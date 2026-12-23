import { Calendar, CodeFile, Server } from '@/components/icons';
import type { Icon } from '@/components/icons';
import { GITHUB_URL } from '@/lib/links';
import { Band, Chip, TextLink } from '../kit';
import type { ChipTone } from '../kit';
import { Reveal } from '../Reveal';
import { HeadRow } from './HeadRow';

interface Fact {
  label: string;
  icon: Icon;
  figure: string;
  caption: string;
  chip: string;
  tone: ChipTone;
  href: string;
  link: string;
}

// each figure is stated in the docs or the licence; nothing here is a measured result or a customer's number
const FACTS: Fact[] = [
  {
    label: 'Scheduling',
    icon: Calendar,
    figure: '15 min',
    caption: 'at most between the time you pick and the post going out, with your browser closed',
    chip: 'Runs on the server',
    tone: 'blue',
    href: '/docs/reference/scheduling',
    link: 'How scheduling works',
  },
  {
    label: 'Running costs',
    icon: Server,
    figure: '$0',
    caption: 'for a small team on the Supabase, Cloudflare, Cloudinary and Upstash free plans',
    chip: 'Free plans',
    tone: 'green',
    href: '/docs/self-host',
    link: 'Self-hosting overview',
  },
  {
    label: 'Licence',
    icon: CodeFile,
    figure: 'MIT',
    caption: 'open source, so you can read, change and run every line yourself',
    chip: 'Open source',
    tone: 'violet',
    href: GITHUB_URL,
    link: 'Read the code',
  },
];

export function Facts() {
  return (
    <Band id="facts" labelledBy="facts-heading">
      <Reveal>
        <HeadRow
          id="facts-heading"
          title="Built to be run, not rented."
          text="There is no subscription. You run Twiligent on accounts you own, and these three facts come from its docs and code."
          href="/docs"
          link="Read the docs"
        />
      </Reveal>
      <ul className="grid gap-3 pb-4 md:grid-cols-3">
        {FACTS.map((fact, i) => {
          const FactIcon = fact.icon;
          return (
            <li key={fact.label}>
              <Reveal delay={i * 0.08} className="flex h-full flex-col rounded-xl bg-surface-sunken px-5 pt-6 pb-4 md:px-6">
                <p className="flex items-center gap-2.5 text-[18px] leading-6 text-ink">
                  <span className="flex size-6 items-center justify-center rounded-md bg-surface-raised shadow-sm">
                    <FactIcon className="size-3.5 text-ink-muted" />
                  </span>
                  {fact.label}
                </p>
                <p className="display mt-16 text-[64px] leading-[64px] text-ink tabular-nums md:mt-20">{fact.figure}</p>
                <p className="mt-2 text-base leading-6 text-ink">{fact.caption}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line pt-3">
                  <Chip tone={fact.tone}>{fact.chip}</Chip>
                  <TextLink href={fact.href}>{fact.link}</TextLink>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
