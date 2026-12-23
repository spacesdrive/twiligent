import { useRef } from 'react';
import type { CSSProperties } from 'react';
import { useInView } from 'motion/react';
import { cn } from '@/lib/cn';
import { Add, Magnifer, RefreshCircle, Sort } from '@/components/icons';
import { PlatformMark } from '@/components/landing/PlatformMark';
import { Band, Chip, Hairline, Intro, Notes, Stage } from '../kit';
import type { ChipTone } from '../kit';
import { Reveal } from '../Reveal';
import { DEMO_CATEGORIES, DEMO_TRACKED } from '../sample';

const CATEGORY_TONE: Record<string, ChipTone> = {
  'Holiday baking': 'orange',
  'Kitchen basics': 'blue',
  'Other channels': 'grey',
};

const TRACKED_TOTAL = DEMO_CATEGORIES.reduce((sum, category) => sum + category.items, 0);
const VIDEO_COUNT = 15;
const SHORT_COUNT = TRACKED_TOTAL - VIDEO_COUNT;

// the tracked content page's four figures, each with the comparison the app writes under it
const FIGURES = [
  { label: 'Tracked videos', value: String(TRACKED_TOTAL), context: `in ${DEMO_CATEGORIES.length} categories` },
  { label: 'Views', value: '1.86M', context: '77.5K per video' },
  { label: 'Videos', value: String(VIDEO_COUNT), context: `${Math.round((VIDEO_COUNT / TRACKED_TOTAL) * 100)}% of tracked` },
  { label: 'Shorts', value: String(SHORT_COUNT), context: `${Math.round((SHORT_COUNT / TRACKED_TOTAL) * 100)}% of tracked` },
];

// two by two on a phone and one row from tablet up, so each cell draws only the lines it needs
const FIGURE_BORDERS = ['border-b sm:border-b-0', 'border-b border-l sm:border-b-0', 'sm:border-l', 'border-l'];

function stagger(ms: number): CSSProperties {
  return { '--delay': `${ms}ms` } as CSSProperties;
}

function TrackedPicture() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.15 });
  return (
    <div ref={ref} className="flex h-full flex-col">
      <div className="flex items-start gap-4 px-5 pt-5 pb-4">
        <div className="min-w-0 flex-1">
          <p className="text-[11.5px] text-ink-muted">Updated &middot; Today</p>
          <p className="mt-1 text-[16px] leading-6 font-medium tracking-[-0.01em] text-ink">
            Your 24 tracked videos reached 1.86M views
          </p>
          <p className="mt-0.5 text-[12.5px] leading-5 text-ink-muted">
            Holiday baking leads with 41% of the views, across {DEMO_CATEGORIES.length} categories.
          </p>
        </div>
        <span className="hidden h-7 shrink-0 items-center gap-1.5 rounded-md bg-accent px-2.5 text-[12.5px] text-on-accent sm:flex">
          <Add className="size-3.5" />
          Track content
        </span>
      </div>
      <div className="grid grid-cols-2 border-y border-line sm:grid-cols-4">
        {FIGURES.map((figure, i) => (
          <div
            key={figure.label}
            className={cn('min-w-0 border-line px-5 py-3', FIGURE_BORDERS[i])}
          >
            <p className="truncate text-[12px] text-ink-muted">{figure.label}</p>
            <p className="mt-1.5 flex items-baseline gap-1.5 text-[14px] font-medium text-ink tabular-nums">
              {figure.value}
              <span className="truncate text-[11.5px] font-normal text-ink-muted">{figure.context}</span>
            </p>
          </div>
        ))}
      </div>
      <div className="px-5 pt-5">
        <p className="text-[13px] font-medium text-ink">Tracked videos</p>
        <p className="mt-0.5 text-[12px] text-ink-muted">YouTube videos and Shorts you follow by link, your own and other channels&apos;.</p>
      </div>
      <div className="mx-5 mt-3 rounded-lg border border-line">
        <div className="flex items-center gap-2 border-b border-line p-2">
          <span className="flex h-7 w-52 items-center gap-1.5 rounded-md border border-line px-2 text-[12px] text-ink-faint">
            <Magnifer className="size-3.5" />
            Search
          </span>
          <span className="ml-auto hidden h-7 items-center rounded-md border border-line px-2 text-[12px] text-ink sm:flex">
            All categories
          </span>
        </div>
        <div className="flex h-9 items-center gap-3 border-b border-line px-3 text-[11.5px] text-ink-muted">
          <span className="w-4">#</span>
          <span className="flex flex-1 items-center gap-1">
            Video
            <Sort className="size-3 text-ink-faint" />
          </span>
          <span className="hidden w-[116px] md:block">Category</span>
          <span className="w-12 text-right">Views</span>
          <span className="hidden w-12 text-right sm:block">Likes</span>
          <span className="hidden w-16 text-right md:block">Comments</span>
          <span className="hidden w-28 lg:block">Share of views</span>
          <span className="w-4" />
        </div>
        {DEMO_TRACKED.map((item, i) => (
          <div
            key={item.title}
            className={cn('flex h-11 items-center gap-3 border-b border-line px-3 text-[12.5px] last:border-b-0', seen ? 'step-in' : 'opacity-0')}
            style={stagger(260 + i * 60)}
          >
            <span className="w-4 text-ink-muted tabular-nums">{i + 1}</span>
            <span className="flex min-w-0 flex-1 items-center gap-2">
              <PlatformMark platform="youtube" className="size-3.5 shrink-0" />
              <span className="min-w-0">
                <span className="block truncate text-ink">{item.title}</span>
                <span className="block truncate text-[11px] text-ink-muted">
                  {item.channel} &middot; {item.kind}
                </span>
              </span>
            </span>
            <span className="hidden w-[116px] md:block">
              <Chip tone={CATEGORY_TONE[item.category] ?? 'grey'}>{item.category}</Chip>
            </span>
            <span className="w-12 text-right text-ink tabular-nums">{item.views}</span>
            <span className="hidden w-12 text-right text-ink tabular-nums sm:block">{item.likes}</span>
            <span className="hidden w-16 text-right text-ink tabular-nums md:block">{item.comments}</span>
            <span className="hidden w-28 lg:block">
              <span className="block h-2 rounded-full bg-surface-sunken">
                <span className="block h-full rounded-full bg-chart-1/60" style={{ width: `${item.share}%` }} />
              </span>
            </span>
            <RefreshCircle className="size-4 shrink-0 text-ink-faint" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrackSection() {
  return (
    <Band id="track" labelledBy="track-title">
      <Reveal>
        <Intro id="track-title" title="Follow the videos that matter" lead="Track any video by its link.">
          Paste a YouTube video or Short, yours or anyone else&apos;s, and Twiligent fetches its views, likes and
          comments for you. Group them into categories to compare a campaign.
        </Intro>
      </Reveal>
      <Hairline />
      <Reveal>
        <Stage label="The tracked content page: 24 tracked videos with 1.86M views, split into 15 videos and 9 Shorts, above a list of six tracked YouTube videos with their channel, category, views, likes, comments and share of views.">
          <TrackedPicture />
        </Stage>
      </Reveal>
      <Hairline />
      <Notes
        notes={[
          {
            title: 'Track by link',
            text: 'Paste any YouTube video or Shorts link, add a label if you like, and its numbers come from YouTube with nothing typed by hand.',
            href: '/docs/use/tracked-content',
            link: 'Track content',
          },
          {
            title: 'Categories',
            text: 'Put items in categories, for example one per campaign. Select several rows to assign a category to all of them at once.',
            href: '/docs/use/tracked-content',
            link: 'Use categories',
          },
          {
            title: 'Current numbers',
            text: 'Each row has its own refresh button that fetches the latest views, likes and comments for that video.',
            href: '/docs/use/tracked-content',
            link: 'Keep numbers current',
          },
        ]}
      />
    </Band>
  );
}
