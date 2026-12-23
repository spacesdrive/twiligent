import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { CheckCircle, CodeFile, Database, ShieldCheck } from '@/components/icons';
import type { Icon } from '@/components/icons';
import { ClaudeIcon, GitHubIcon } from '@/components/marks';
import { PlatformMark } from '@/components/landing/PlatformMark';
import { Band, Chip, Hairline, Intro, TextLink } from '../kit';
import { Reveal } from '../Reveal';
import { DEMO_ACCOUNTS } from '../sample';

interface Way {
  tag: string;
  tagIcon: Icon | typeof GitHubIcon;
  tagTint: string;
  picture: string;
  title: string;
  text: string;
  href: string;
  link: string;
  Art: () => React.JSX.Element;
}

// the tool calls Claude makes for a weekly round-up, by their real names in the Twiligent MCP server
const STEPS: { tool: string; done: boolean }[] = [
  { tool: 'list_accounts', done: true },
  { tool: 'get_youtube_channel_analytics', done: true },
  { tool: 'get_instagram_account_analytics', done: true },
  { tool: 'schedule_instagram_post', done: false },
];

function ClaudeArt() {
  return (
    <ArtCard title="Plan next week's posts" icon={<ClaudeIcon className="size-4 shrink-0 text-claude" />}>
      <ul className="flex flex-col gap-3 px-4 py-4">
        {STEPS.map(step => (
          <li key={step.tool} className="flex items-center gap-2.5 text-[13px] leading-5">
            {step.done ? (
              <CheckCircle className="size-4 shrink-0 text-success" />
            ) : (
              <span className="size-4 shrink-0 rounded-full border-[1.5px] border-dashed border-line-strong" />
            )}
            <span className={cn('truncate font-mono', step.done ? 'text-ink' : 'text-ink-muted')}>{step.tool}</span>
          </li>
        ))}
      </ul>
    </ArtCard>
  );
}

// the backup scheduler's real trigger: four runs an hour, off the top of the hour as GitHub advises
const YAML: { indent: number; key: string; value?: string }[] = [
  { indent: 0, key: 'on:' },
  { indent: 1, key: 'schedule:' },
  { indent: 2, key: '- cron:', value: "'7,22,37,52 * * * *'" },
  { indent: 0, key: 'jobs:' },
  { indent: 1, key: 'publish:' },
  { indent: 2, key: '- run:', value: 'node scripts/publish-scheduled.ts' },
];

function SchedulerArt() {
  return (
    <ArtCard title="publish-scheduled.yml" icon={<CodeFile className="size-4 shrink-0 text-ink-muted" />}>
      <ol className="flex flex-col gap-1.5 px-4 py-4 font-mono text-[12.5px] leading-5">
        {YAML.map((line, i) => (
          <li key={`${line.key}-${i}`} className="flex gap-4 whitespace-nowrap">
            <span className="w-3 shrink-0 text-right text-ink-faint tabular-nums">{i + 1}</span>
            <span style={{ paddingLeft: `${line.indent * 2}ch` }} className="text-ink">
              {line.key}
              {line.value && <span className="text-violet"> {line.value}</span>}
            </span>
          </li>
        ))}
      </ol>
    </ArtCard>
  );
}

function DatabaseArt() {
  return (
    <ArtCard
      title="accounts"
      icon={<Database className="size-4 shrink-0 text-ink-muted" />}
      aside={
        <Chip tone="green">
          <ShieldCheck className="size-3.5" />
          RLS on
        </Chip>
      }
    >
      <table className="w-full text-left text-[12.5px] leading-5">
        <thead>
          <tr className="border-b border-line text-ink-muted">
            <th className="px-4 py-2 font-normal">name</th>
            <th className="px-4 py-2 text-right font-normal">audience</th>
          </tr>
        </thead>
        <tbody>
          {DEMO_ACCOUNTS.map(account => (
            <tr key={account.name} className="border-b border-line last:border-b-0">
              <td className="px-4 py-2">
                <span className="flex items-center gap-2 text-ink">
                  <PlatformMark platform={account.platform} className="size-3.5 shrink-0" />
                  <span className="truncate">{account.name}</span>
                </span>
              </td>
              <td className="px-4 py-2 text-right text-ink tabular-nums">{account.audience.toLocaleString('en-US')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </ArtCard>
  );
}

// a card inside a picture with a title row; the bottom fades out so it reads as a glimpse, as the reference crops it
function ArtCard({ title, icon, aside, children }: { title: string; icon: ReactNode; aside?: ReactNode; children: ReactNode }) {
  return (
    <div className="h-[212px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
      <div className="rounded-lg border border-line bg-surface-raised shadow-sm">
        <div className="flex h-11 items-center justify-between gap-3 border-b border-line px-4">
          <p className="flex min-w-0 items-center gap-2 text-[13px] font-medium text-ink">
            {icon}
            <span className="truncate">{title}</span>
          </p>
          {aside}
        </div>
        {children}
      </div>
    </div>
  );
}

const WAYS: Way[] = [
  {
    tag: 'MCP',
    tagIcon: ClaudeIcon,
    tagTint: 'text-claude',
    picture:
      'Claude working through Twiligent tools: list_accounts, get_youtube_channel_analytics and get_instagram_account_analytics are done, schedule_instagram_post is next.',
    title: 'Ask Claude about your channels',
    text: 'Connect Claude to your instance and it reads your analytics, schedules posts and changes reply rules with the same checks as the app.',
    href: '/docs/use/claude',
    link: 'Use Twiligent from Claude',
    Art: ClaudeArt,
  },
  {
    tag: 'GitHub Actions',
    tagIcon: GitHubIcon,
    tagTint: 'text-ink',
    picture:
      'A GitHub Actions workflow that runs node scripts/publish-scheduled.ts on a cron of 7, 22, 37 and 52 minutes past each hour.',
    title: 'Keep a second scheduler',
    text: 'The Worker publishes scheduled posts on its own. A GitHub workflow can run the same publisher every 15 minutes as a backup.',
    href: '/docs/self-host/github',
    link: 'Set up GitHub automation',
    Art: SchedulerArt,
  },
  {
    tag: 'Supabase',
    tagIcon: Database,
    tagTint: 'text-ink',
    picture: 'The accounts table in a Supabase project with row level security on, listing four sample accounts and their audience.',
    title: 'Keep the data in your database',
    text: 'Accounts, posts and rules live in your own Supabase project, with row level security on every table.',
    href: '/docs/self-host/supabase',
    link: 'Set up Supabase',
    Art: DatabaseArt,
  },
];

export function Integrations() {
  return (
    <Band id="integrations" labelledBy="integrations-heading">
      <Reveal>
        <Intro
          id="integrations-heading"
          title="Use it from Claude, or from your own code."
          lead="Works with the tools you already run."
        >
          Ask Claude about your accounts, add a second scheduler on GitHub, and query your own database whenever you like.
        </Intro>
      </Reveal>
      <Hairline />
      <ul className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {WAYS.map((way, i) => {
          const TagIcon = way.tagIcon;
          return (
            <li key={way.tag}>
              <Reveal delay={i * 0.08} className="flex h-full flex-col px-5 pt-8 pb-10 md:px-6">
                <span className="inline-flex h-7 w-fit items-center gap-1.5 rounded-md bg-surface-raised px-2 text-[14px] leading-5 text-ink shadow-sm">
                  <TagIcon className={`size-3.5 ${way.tagTint}`} />
                  {way.tag}
                </span>
                <div role="img" aria-label={way.picture} className="mt-3">
                  <div aria-hidden="true">
                    <way.Art />
                  </div>
                </div>
                <h3 className="mt-8 text-base leading-[22.4px] font-medium text-ink">{way.title}</h3>
                <p className="mt-1.5 text-base leading-6 text-ink-muted">{way.text}</p>
                <TextLink href={way.href} className="mt-4">
                  {way.link}
                </TextLink>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
