import { useRef } from 'react';
import type { CSSProperties } from 'react';
import { useInView } from 'motion/react';
import { cn } from '@/lib/cn';
import { Sort } from '@/components/icons';
import { PlatformMark } from '@/components/landing/PlatformMark';
import { Band, Chip, Delta, Hairline, Intro, Notes, Panel, Stage } from '../kit';
import type { ChipTone } from '../kit';
import { LineChart } from '../LineChart';
import { Reveal } from '../Reveal';
import { DEMO_VIDEOS, VIDEO_ENGAGEMENT, VIEWS_MEDIAN, VIEWS_TOP } from '../sample';
import type { DemoVideo } from '../sample';

const KIND_TONE: Record<DemoVideo['kind'], ChipTone> = {
  Video: 'blue',
  Short: 'violet',
  Reel: 'orange',
  Carousel: 'grey',
};

const DAY_BARS = [
  { day: 'Mon', value: 46 },
  { day: 'Tue', value: 58 },
  { day: 'Wed', value: 52 },
  { day: 'Thu', value: 71 },
  { day: 'Fri', value: 88 },
  { day: 'Sat', value: 64 },
  { day: 'Sun', value: 57 },
];

function stagger(ms: number): CSSProperties {
  return { '--delay': `${ms}ms` } as CSSProperties;
}

// a segmented control like the app's period picker, the first part chosen
function Segments({ items }: { items: string[] }) {
  return (
    <span className="flex h-7 items-center gap-0.5 rounded-md bg-surface-sunken p-0.5 text-[11.5px]">
      {items.map((item, i) => (
        <span
          key={item}
          className={cn(
            'flex h-6 items-center rounded-[5px] px-2',
            i === 0 ? 'bg-surface-raised text-ink shadow-sm' : 'text-ink-muted',
          )}
        >
          {item}
        </span>
      ))}
    </span>
  );
}

function LibrariesPicture() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.15 });
  return (
    <div ref={ref} className="flex h-full flex-col gap-2 bg-surface p-2">
      <div className="grid shrink-0 gap-2 lg:grid-cols-[1fr_1.15fr]">
        <Panel
          title="Views in the first 20 days"
          aside={<Segments items={['All', 'Videos', 'Shorts']} />}
          className="h-[250px] lg:h-[392px]"
          bodyClassName="flex flex-col"
        >
          <div className="flex items-center gap-3 px-4 pt-3 text-[11.5px] text-ink-muted">
            <span className="flex items-center gap-1.5">
              <span className="h-0.5 w-3 rounded-full bg-chart-1" />
              Top video
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-0 w-3 border-t border-dashed border-chart-2" />
              Median video
            </span>
          </div>
          <div className="min-h-0 flex-1 px-4 pt-3 pb-3">
            <LineChart
              play={seen}
              series={[
                { values: VIEWS_TOP, color: 'var(--chart-1)', fill: true },
                { values: VIEWS_MEDIAN, color: 'var(--chart-2)', dashed: true },
              ]}
              ticks={['90K', '60K', '30K', '0']}
              labels={['Day 1', 'Day 5', 'Day 10', 'Day 15', 'Day 20']}
            />
          </div>
          <p className="hidden h-10 shrink-0 items-center border-t border-line px-4 text-[11.5px] text-ink-muted lg:flex">
            Every channel, last 28 days
          </p>
        </Panel>
        <Panel
          title="Top content by views"
          aside={<span className="text-[11.5px] text-ink-muted">Most viewed</span>}
          className="lg:h-[392px]"
        >
          <div className="flex h-9 items-center gap-3 border-b border-line bg-surface px-4 text-[11.5px] text-ink-muted">
            <span className="w-4">#</span>
            <span className="flex-1">Title</span>
            <span className="hidden w-[68px] sm:block">Kind</span>
            <span className="flex w-[76px] items-center justify-end gap-1">
              Views
              <Sort className="size-3 text-ink-faint" />
            </span>
            <span className="hidden w-[72px] text-right md:block">Engagement</span>
          </div>
          {DEMO_VIDEOS.map((video, i) => (
            <div
              key={video.title}
              className={cn('flex h-[42px] items-center gap-3 border-b border-line px-4 text-[12.5px] last:border-b-0', seen ? 'step-in' : 'opacity-0')}
              style={stagger(240 + i * 60)}
            >
              <span className="w-4 text-ink-muted tabular-nums">{i + 1}</span>
              <span className="flex min-w-0 flex-1 items-center gap-2">
                <PlatformMark platform={video.platform} className="size-3.5 shrink-0" />
                <span className="truncate text-ink">{video.title}</span>
              </span>
              <span className="hidden w-[68px] sm:block">
                <Chip tone={KIND_TONE[video.kind]}>{video.kind}</Chip>
              </span>
              <span className="flex w-[76px] items-baseline justify-end gap-1.5">
                <span className="text-ink tabular-nums">{video.views}</span>
                <Delta value={video.change} className="w-8 text-right" />
              </span>
              <span className="hidden w-[72px] text-right text-ink tabular-nums md:block">{VIDEO_ENGAGEMENT[video.title]}</span>
            </div>
          ))}
        </Panel>
      </div>
      <Panel
        title="Views by publishing day"
        aside={<Segments items={['Views', 'Likes', 'Comments']} />}
        className="min-h-[180px] flex-1 opacity-70"
        bodyClassName="flex items-end gap-3 px-4 pt-4 pb-3"
      >
        {DAY_BARS.map(bar => (
          <span key={bar.day} className="flex flex-1 flex-col items-center gap-1.5">
            <span className="w-full rounded-t-[4px] bg-chart-1/20" style={{ height: `${bar.value}px` }} />
            <span className="text-[11px] text-ink-faint">{bar.day}</span>
          </span>
        ))}
      </Panel>
    </div>
  );
}

export function CompareSection() {
  return (
    <Band id="compare" labelledBy="compare-title">
      <Reveal>
        <Intro id="compare-title" title="Find what your audience watches" lead="Sort by what worked.">
          Videos, Shorts and Instagram content each get a library you can sort by views, likes, comments or
          engagement, so the posts worth repeating rise to the top.
        </Intro>
      </Reveal>
      <Hairline />
      <Reveal>
        <Stage
          label="A chart of the top video's views over its first 20 days against the median video, beside a ranked list of seven videos, Shorts, Reels and carousels with their kind, views, change and engagement rate, and under them views by publishing day."
        >
          <LibrariesPicture />
        </Stage>
      </Reveal>
      <Hairline />
      <Notes
        notes={[
          {
            title: 'Videos and Shorts',
            text: 'Every video from your YouTube channels in one list, with Shorts on a page of their own, sorted by views, likes, comments or date.',
            href: '/docs/use/analytics',
            link: 'Read your analytics',
          },
          {
            title: 'Instagram content',
            text: 'Reels, carousels and images from each Instagram account, with views wherever Instagram reports them.',
            href: '/docs/use/analytics',
            link: 'What each number means',
          },
          {
            title: 'Sort and filter',
            text: 'Search, filters and the sort order stay in the address, so a link you share opens the same view.',
            href: '/docs/use/getting-started',
            link: 'Get started',
          },
        ]}
      />
    </Band>
  );
}
