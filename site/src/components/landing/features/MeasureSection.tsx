import { useRef } from 'react';
import type { CSSProperties } from 'react';
import { useInView } from 'motion/react';
import { cn } from '@/lib/cn';
import { Sort } from '@/components/icons';
import { PlatformMark } from '@/components/landing/PlatformMark';
import { Band, Chip, Delta, Hairline, Intro, Notes, Stage } from '../kit';
import type { ChipTone } from '../kit';
import { Reveal } from '../Reveal';
import { CONTENT_SPLIT, DEMO_ACCOUNTS, DEMO_CATEGORIES, POSTING_HEAT, POSTING_HOURS } from '../sample';

type Trend = 'Growing' | 'Steady' | 'Slipping';

const TREND_TONE: Record<Trend, ChipTone> = { Growing: 'green', Steady: 'blue', Slipping: 'orange' };

// a change of 8% or more reads as growing, a fall as slipping, anything between as steady
function trendOf(change: string): Trend {
  const value = Number.parseFloat(change);
  if (value < 0) return 'Slipping';
  return value >= 8 ? 'Growing' : 'Steady';
}

// four bars like a signal meter: how many light up follows the size of the change
function momentumOf(change: string): number {
  const value = Number.parseFloat(change);
  if (value < 0) return 1;
  if (value < 6) return 2;
  if (value < 10) return 3;
  return 4;
}

function Momentum({ level }: { level: number }) {
  return (
    <span className="flex h-3.5 items-end gap-[2px]">
      {[0, 1, 2, 3].map(i => (
        <span
          key={i}
          className={cn('w-[3px] rounded-[1px]', i < level ? 'bg-success' : 'bg-line')}
          style={{ height: `${5 + i * 3}px` }}
        />
      ))}
    </span>
  );
}

function stagger(ms: number): CSSProperties {
  return { '--delay': `${ms}ms` } as CSSProperties;
}

const AUDIENCE_TOTAL = DEMO_ACCOUNTS.reduce((sum, account) => sum + account.audience, 0);
const YOUTUBE_SHARE = Math.round(
  (DEMO_ACCOUNTS.filter(a => a.platform === 'youtube').reduce((sum, a) => sum + a.audience, 0) / AUDIENCE_TOTAL) * 100,
);
const CONTENT_TOTAL = CONTENT_SPLIT.reduce((sum, part) => sum + part.count, 0);
const CONTENT_TINTS = ['bg-chart-1/12', 'bg-chart-4/12', 'bg-chart-2/12', 'bg-chart-5/12'];
const CONTENT_DOTS = ['bg-chart-1', 'bg-chart-4', 'bg-chart-2', 'bg-chart-5'];
const HEAT = ['bg-chart-1/5', 'bg-chart-1/15', 'bg-chart-1/30', 'bg-chart-1/50', 'bg-chart-1/75'];

// one bar split into tinted parts with the share written inside, the reference's distribution bar
function SplitBar({ parts }: { parts: { label: string; share: number; tint: string }[] }) {
  return (
    <div className="flex h-8 gap-1">
      {parts.map(part => (
        <span
          key={part.label}
          className={cn('flex min-w-0 items-center rounded-md px-2.5 text-[12.5px] font-medium text-ink tabular-nums', part.tint)}
          style={{ flexGrow: part.share, flexBasis: 0 }}
        >
          {part.share}%
        </span>
      ))}
    </div>
  );
}

function Legend({ items }: { items: { label: string; dot: string }[] }) {
  return (
    <p className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[11.5px] text-ink-muted">
      {items.map(item => (
        <span key={item.label} className="flex items-center gap-1.5">
          <span className={cn('size-1.5 rounded-full', item.dot)} />
          {item.label}
        </span>
      ))}
    </p>
  );
}

function Checkbox() {
  return <span className="size-3.5 shrink-0 rounded-[4px] border border-line-strong/60 bg-surface-raised" />;
}

function AccountsPicture() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.15 });
  return (
    <div ref={ref} className="grid h-full lg:grid-cols-[1fr_380px]">
      <div className="min-w-0">
        <div className="flex h-11 items-center gap-3 border-b border-line bg-surface px-4 text-[12.5px] text-ink-muted">
          <Checkbox />
          <span className="flex flex-1 items-center gap-1">
            Account
            <Sort className="size-3 text-ink-faint" />
          </span>
          <span className="w-12">Trend</span>
          <span className="w-16 text-right">Audience</span>
          <span className="hidden w-14 text-right sm:block">Views</span>
          <span className="hidden w-20 text-right md:block">Engagement</span>
          <span className="hidden w-[84px] sm:block">Tags</span>
        </div>
        {DEMO_ACCOUNTS.map((account, i) => {
          const trend = trendOf(account.change);
          return (
            <div
              key={account.name}
              className={cn('flex h-14 items-center gap-3 border-b border-line px-4 text-[12.5px]', seen ? 'step-in' : 'opacity-0')}
              style={stagger(200 + i * 70)}
            >
              <Checkbox />
              <span className="flex min-w-0 flex-1 items-center gap-2">
                <PlatformMark platform={account.platform} className="size-4 shrink-0" />
                <span className="truncate text-ink">{account.name}</span>
              </span>
              <span className="flex w-12 items-center">
                <Momentum level={momentumOf(account.change)} />
              </span>
              <span className="flex w-16 flex-col items-end leading-tight">
                <span className="text-ink tabular-nums">{account.audience.toLocaleString('en-US')}</span>
                <Delta value={account.change} className="text-[11px]" />
              </span>
              <span className="hidden w-14 text-right text-ink tabular-nums sm:block">{account.views}</span>
              <span className="hidden w-20 text-right text-ink tabular-nums md:block">{account.engagement}</span>
              <span className="hidden w-[84px] sm:block">
                <Chip tone={TREND_TONE[trend]}>{trend}</Chip>
              </span>
            </div>
          );
        })}
        <div className="flex h-9 items-center border-b border-line bg-surface px-4 text-[11.5px] text-ink-faint">
          Tracked categories
        </div>
        {DEMO_CATEGORIES.map((category, i) => {
          const trend = trendOf(category.change);
          return (
            <div
              key={category.name}
              className={cn('flex h-14 items-center gap-3 border-b border-line px-4 text-[12.5px]', seen ? 'step-in' : 'opacity-0')}
              style={stagger(480 + i * 70)}
            >
              <Checkbox />
              <span className="flex min-w-0 flex-1 items-center gap-2">
                <span className="grid size-4 shrink-0 place-items-center rounded-[4px] bg-surface-sunken text-[10px] text-ink-muted">
                  {category.name.charAt(0)}
                </span>
                <span className="truncate text-ink">{category.name}</span>
              </span>
              <span className="flex w-12 items-center">
                <Momentum level={momentumOf(category.change)} />
              </span>
              <span className="w-16 text-right text-ink-muted tabular-nums">{category.items} videos</span>
              <span className="hidden w-14 flex-col items-end leading-tight sm:flex">
                <span className="text-ink tabular-nums">{category.views}</span>
                <Delta value={category.change} className="text-[11px]" />
              </span>
              <span className="hidden w-20 text-right text-ink tabular-nums md:block">{category.engagement}</span>
              <span className="hidden w-[84px] sm:block">
                <Chip tone={TREND_TONE[trend]}>{trend}</Chip>
              </span>
            </div>
          );
        })}
      </div>
      <div className="hidden min-w-0 flex-col border-l border-line lg:flex">
        <div className="flex h-11 items-center border-b border-line bg-surface px-4 text-[12.5px] text-ink-muted">
          Audience split
        </div>
        <div className={cn('flex flex-col gap-7 px-4 pt-5', seen ? 'step-in' : 'opacity-0')} style={stagger(320)}>
          <div>
            <p className="text-[13px] font-medium text-ink">YouTube and Instagram</p>
            <p className="mt-0.5 text-[11.5px] text-ink-muted">Where your {AUDIENCE_TOTAL.toLocaleString('en-US')} followers are.</p>
            <div className="mt-3">
              <SplitBar
                parts={[
                  { label: 'YouTube', share: YOUTUBE_SHARE, tint: 'bg-chart-3/12' },
                  { label: 'Instagram', share: 100 - YOUTUBE_SHARE, tint: 'bg-chart-2/12' },
                ]}
              />
            </div>
            <Legend
              items={[
                { label: 'YouTube subscribers', dot: 'bg-chart-3' },
                { label: 'Instagram followers', dot: 'bg-chart-2' },
              ]}
            />
          </div>
          <div>
            <p className="text-[13px] font-medium text-ink">Content split</p>
            <p className="mt-0.5 text-[11.5px] text-ink-muted">The {CONTENT_TOTAL} posts of the last 28 days.</p>
            <div className="mt-3">
              <SplitBar
                parts={CONTENT_SPLIT.map((part, i) => ({
                  label: part.label,
                  share: Math.round((part.count / CONTENT_TOTAL) * 100),
                  tint: CONTENT_TINTS[i],
                }))}
              />
            </div>
            <Legend items={CONTENT_SPLIT.map((part, i) => ({ label: part.label, dot: CONTENT_DOTS[i] }))} />
          </div>
          <div className="opacity-60">
            <div className="flex items-baseline justify-between">
              <p className="text-[13px] font-medium text-ink">Best posting hours</p>
              <p className="text-[11.5px] text-ink-faint">@northwind.kitchen</p>
            </div>
            <div className="mt-3 grid grid-cols-[72px_repeat(5,1fr)] gap-1 text-[11px] text-ink-faint">
              <span />
              {POSTING_HOURS.map(hour => (
                <span key={hour} className="text-center">
                  {hour}
                </span>
              ))}
              {POSTING_HEAT.map(row => (
                <div key={row.day} className="contents">
                  <span className="flex h-7 items-center">{row.day}</span>
                  {row.cells.map((level, i) => (
                    <span key={i} className={cn('h-7 rounded-[4px]', HEAT[level])} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MeasureSection() {
  return (
    <Band id="measure" labelledBy="measure-title">
      <Reveal>
        <Intro id="measure-title" title="See every account side by side" lead="Start with every channel.">
          Every YouTube channel and Instagram account you connect sits on one page, with its audience, views and
          engagement. Open any of them for the detail.
        </Intro>
      </Reveal>
      <Hairline />
      <Reveal>
        <Stage label="The Twiligent overview listing two YouTube channels and two Instagram accounts with their audience, views, engagement and a growing, steady or slipping tag, then three tracked categories; beside it, the audience split 71% YouTube and 29% Instagram, the split of 38 posts by kind, and the best posting hours.">
          <AccountsPicture />
        </Stage>
      </Reveal>
      <Hairline />
      <Notes
        notes={[
          {
            title: 'Overview',
            text: 'Audience, views, content, comments and likes across every connected account, with a page of its own for each one.',
            href: '/docs/use/analytics',
            link: 'Read your analytics',
          },
          {
            title: 'Categories',
            text: 'Group tracked videos into categories, such as one per campaign. Each category gets its own page with combined views, likes and comments.',
            href: '/docs/use/tracked-content',
            link: 'Group into categories',
          },
          {
            title: 'Refresh and caching',
            text: 'Numbers are fetched when you open a page or choose Refresh, and kept for a short time when Redis is set up.',
            href: '/docs/use/connect-accounts',
            link: 'Connect your accounts',
          },
        ]}
      />
    </Band>
  );
}
