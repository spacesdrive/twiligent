import type { ReactNode } from 'react';
import { CheckCircle, Cloud, Database, Key } from '@/components/icons';
import { InstagramIcon, YouTubeIcon } from '@/components/marks';

// small pictures for the docs home cards, each a cropped glimpse of what the guide covers, drawn with the site tokens

function Sheet({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-x-5 top-5 bottom-0 overflow-hidden rounded-t-lg border border-b-0 border-line bg-surface-raised shadow-window">
      {children}
    </div>
  );
}

// using Twiligent: a corner of the overview with two accounts and a rising line
function AppArt() {
  return (
    <Sheet>
      <div className="flex h-full">
        <div className="flex w-14 shrink-0 flex-col gap-1.5 border-r border-line bg-surface-sunken/60 p-2">
          <span className="h-1.5 w-8 rounded-full bg-line-strong/40" />
          <span className="h-1.5 w-6 rounded-full bg-line" />
          <span className="h-1.5 w-9 rounded-full bg-line" />
          <span className="h-1.5 w-7 rounded-full bg-line" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-md border border-line px-2 py-1.5">
              <p className="flex items-center gap-1 text-[10px] text-ink-muted">
                <YouTubeIcon className="size-2.5 text-youtube" />
                Subscribers
              </p>
              <p className="text-[12px] font-medium text-ink tabular-nums">84,213</p>
            </div>
            <div className="rounded-md border border-line px-2 py-1.5">
              <p className="flex items-center gap-1 text-[10px] text-ink-muted">
                <InstagramIcon className="size-2.5 text-instagram" />
                Followers
              </p>
              <p className="text-[12px] font-medium text-ink tabular-nums">31,702</p>
            </div>
          </div>
          <svg viewBox="0 0 120 32" preserveAspectRatio="none" className="h-8 w-full">
            <path
              d="M0,28 C14,26 20,22 32,21 S52,16 64,14 S88,9 100,6 S114,3 120,2"
              fill="none"
              stroke="var(--chart-1)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </div>
    </Sheet>
  );
}

const SETUP = [
  { icon: Database, label: 'Supabase project', done: true },
  { icon: Key, label: 'YouTube API key', done: true },
  { icon: Cloud, label: 'Deploy the Worker', done: false },
];

// running your own: the setup steps, two done and the next one waiting
function SetupArt() {
  return (
    <Sheet>
      <ul className="flex flex-col">
        {SETUP.map(step => {
          const StepIcon = step.icon;
          return (
            <li key={step.label} className="flex h-8 items-center gap-2 border-b border-line px-3 text-[11.5px]">
              <StepIcon className="size-3.5 text-ink-muted" />
              <span className={step.done ? 'text-ink' : 'text-ink-muted'}>{step.label}</span>
              {step.done ? (
                <CheckCircle className="ml-auto size-3.5 text-success" />
              ) : (
                <span className="ml-auto size-3 rounded-full border border-dashed border-line-strong" />
              )}
            </li>
          );
        })}
      </ul>
    </Sheet>
  );
}

const ENV = [
  ['SUPABASE_URL', 'https://...supabase.co'],
  ['TOKEN_ENCRYPTION_KEY', '********'],
  ['MCP_OAUTH_ENABLED', 'true'],
];

// the reference: a few environment variables as the Worker reads them
function ReferenceArt() {
  return (
    <Sheet>
      <div className="flex h-6 items-center gap-1 border-b border-line px-2.5">
        <span className="size-1.5 rounded-full bg-line-strong/40" />
        <span className="size-1.5 rounded-full bg-line-strong/40" />
        <span className="ml-1.5 font-mono text-[10px] text-ink-muted">.dev.vars</span>
      </div>
      <div className="flex flex-col gap-1 p-2.5 font-mono text-[10.5px] leading-4">
        {ENV.map(([name, value]) => (
          <p key={name} className="truncate">
            <span className="text-accent-text">{name}</span>
            <span className="text-ink-muted">=</span>
            <span className="text-ink">{value}</span>
          </p>
        ))}
      </div>
    </Sheet>
  );
}

const ARTS = [AppArt, SetupArt, ReferenceArt];

export function CardArt({ art }: { art: 0 | 1 | 2 }) {
  const Art = ARTS[art];
  return (
    <div aria-hidden="true" className="relative h-32 overflow-hidden bg-surface-sunken">
      <Art />
    </div>
  );
}
