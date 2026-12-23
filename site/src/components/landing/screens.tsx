import { cn } from '@/lib/cn';
import { Add, CheckCircle, ClockCircle, Comment, Flash, Plane, Upload } from '@/components/icons';
import { PlatformMark } from '@/components/landing/PlatformMark';
import { AppWindow, BarButton, PageLead } from './AppWindow';
import { Chip, Delta, FigureStrip, Panel } from './kit';
import type { ChipTone } from './kit';
import { LineChart } from './LineChart';
import {
  AUDIENCE_LAST_YEAR,
  AUDIENCE_WEEKS,
  DEMO_ACCOUNTS,
  DEMO_POSTS,
  DEMO_RULES,
  DEMO_VIDEOS,
  WEEK_LABELS,
} from './sample';
import type { DemoPost } from './sample';

// the three pages the hero's tabs show, drawn as the signed-in app draws them

const ACCOUNT_BARS = ['bg-chart-1', 'bg-chart-2', 'bg-chart-4', 'bg-chart-3'];

export function OverviewScreen() {
  return (
    <AppWindow page="Overview">
      <div className="flex h-full flex-col gap-4">
        <PageLead
          title="Your audience grew 6.2% in the last 28 days"
          text="Northwind Shorts grew fastest; @northwind.bakes slipped after two quiet weeks."
        />
        <FigureStrip
          cells={[
            { label: 'Audience', value: '151,265', delta: '+6.2%' },
            { label: 'Views', value: '2.41M', delta: '+12.8%' },
            { label: 'Engagement rate', value: '4.7%', delta: '+0.3' },
            { label: 'Posts published', value: '38', delta: '+6' },
          ]}
        />
        <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[1.45fr_1fr]">
          <Panel
            title="Audience over time"
            aside={
              <span className="flex items-center gap-3 text-[11.5px] text-ink-muted">
                <span className="flex items-center gap-1.5">
                  <span className="h-0.5 w-3 rounded-full bg-chart-1" />
                  This year
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-0 w-3 border-t border-dashed border-chart-2" />
                  Last year
                </span>
              </span>
            }
            bodyClassName="p-4"
          >
            <LineChart
              series={[
                { values: AUDIENCE_WEEKS, color: 'var(--chart-1)', fill: true },
                { values: AUDIENCE_LAST_YEAR, color: 'var(--chart-2)', dashed: true },
              ]}
              ticks={['160K', '140K', '120K', '100K']}
              labels={WEEK_LABELS}
            />
          </Panel>
          <Panel title="Audience by account" bodyClassName="flex flex-col gap-3.5 p-4">
            {DEMO_ACCOUNTS.map((account, i) => (
              <div key={account.name}>
                <div className="flex items-center gap-2 text-[12.5px]">
                  <PlatformMark platform={account.platform} className="size-3.5" />
                  <span className="truncate text-ink">{account.name}</span>
                  <span className="ml-auto text-ink tabular-nums">{account.audience.toLocaleString('en-US')}</span>
                  <Delta value={account.change} className="w-11 text-right" />
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-surface-sunken">
                  <div className={cn('h-full rounded-full', ACCOUNT_BARS[i])} style={{ width: `${account.share * 1.7}%` }} />
                </div>
              </div>
            ))}
          </Panel>
        </div>
        <Panel title="Top content this period" className="shrink-0">
          {DEMO_VIDEOS.slice(0, 3).map(video => (
            <div key={video.title} className="flex h-10 items-center gap-3 border-b border-line px-4 text-[12.5px] last:border-b-0">
              <PlatformMark platform={video.platform} className="size-3.5 shrink-0" />
              <span className="min-w-0 flex-1 truncate text-ink">{video.title}</span>
              <span className="hidden w-36 truncate text-ink-muted sm:block">{video.account}</span>
              <span className="hidden w-16 text-ink-muted sm:block">{video.kind}</span>
              <span className="w-12 text-right text-ink tabular-nums">{video.views}</span>
            </div>
          ))}
        </Panel>
      </div>
    </AppWindow>
  );
}

const STATUS_TONE: Record<DemoPost['status'], ChipTone> = {
  Scheduled: 'blue',
  Publishing: 'orange',
  Published: 'green',
  Draft: 'grey',
};

const THUMBS = ['bg-chart-3/25', 'bg-chart-1/20', 'bg-chart-2/20', 'bg-chart-4/25', 'bg-chart-5/20', 'bg-chart-6/30'];

export function PostThumb({ index, className }: { index: number; className?: string }) {
  return <span className={cn('block shrink-0 rounded-md', THUMBS[index % THUMBS.length], className)} />;
}

const DAYS = ['Mon 22', 'Tue 23', 'Wed 24', 'Thu 25', 'Fri 26', 'Sat 27', 'Sun 28'];
// the publishing page holds Instagram posts only; YouTube videos queue on their own page
const IG_POSTS = DEMO_POSTS.filter(post => post.platform === 'instagram');
// which of the week's columns each post sits in, matching its day
const POST_COLUMN = [1, 1, 4, 5];

export function PublishingScreen() {
  return (
    <AppWindow
      page="Instagram publishing"
      controls={
        <>
          <BarButton icon={Upload} caret={false}>
            Upload media
          </BarButton>
          <BarButton>This week</BarButton>
        </>
      }
      actions={
        <span className="flex h-7 items-center gap-1.5 rounded-md bg-accent px-2.5 text-[12.5px] text-on-accent">
          <Add className="size-3.5" />
          New post
        </span>
      }
    >
      <div className="flex h-full flex-col gap-4">
        <PageLead
          title="4 posts go out this week, 2 of them tonight"
          text="The server publishes each one within 15 minutes of its time, with your browser closed."
        />
        <FigureStrip
          cells={[
            { label: 'Scheduled', value: '3' },
            { label: 'Published this month', value: '31', delta: '+6' },
            { label: 'Posts left in 24 hours', value: '97 of 100' },
          ]}
        />
        <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[1.5fr_1fr]">
          <Panel title="This week" bodyClassName="grid grid-cols-7 divide-x divide-line">
            {DAYS.map((day, col) => (
              <div key={day} className="flex min-w-0 flex-col gap-1.5 p-1.5">
                <p className={cn('px-1 text-[11px]', col === 1 ? 'font-medium text-ink' : 'text-ink-faint')}>{day}</p>
                {IG_POSTS.map((post, i) =>
                  POST_COLUMN[i] === col ? (
                    <div key={post.caption} className="rounded-md border border-line bg-surface-raised p-1.5 shadow-[0_1px_1px_rgb(0_0_0/0.03)]">
                      <PostThumb index={i} className="h-10 w-full" />
                      <p className="mt-1 flex items-center gap-1 text-[10.5px] text-ink-muted">
                        <PlatformMark platform={post.platform} className="size-2.5 shrink-0" />
                        {post.time}
                      </p>
                    </div>
                  ) : null,
                )}
              </div>
            ))}
          </Panel>
          <Panel title="Up next" bodyClassName="flex flex-col">
            {IG_POSTS.map((post, i) => (
              <div key={post.caption} className="flex items-center gap-3 border-b border-line px-4 py-2.5 last:border-b-0">
                <PostThumb index={i} className="size-9" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] text-ink">{post.caption}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink-muted">
                    <PlatformMark platform={post.platform} className="size-3" />
                    {post.day}, {post.time} &middot; {post.kind}
                  </p>
                </div>
                <Chip tone={STATUS_TONE[post.status]}>{post.status}</Chip>
              </div>
            ))}
          </Panel>
        </div>
      </div>
    </AppWindow>
  );
}

export function AutomationScreen() {
  return (
    <AppWindow
      page="Instagram automation"
      controls={
        <>
          <BarButton>@northwind.kitchen</BarButton>
          <BarButton>Last 7 days</BarButton>
        </>
      }
      actions={
        <span className="flex h-7 items-center gap-1.5 rounded-md bg-accent px-2.5 text-[12.5px] text-on-accent">
          <Add className="size-3.5" />
          New rule
        </span>
      }
    >
      <div className="flex h-full flex-col gap-4">
        <PageLead
          title="412 commenters got their private reply this week"
          text="Each rule answers a keyword in a comment with a private message, inside Instagram's hourly limit."
        />
        <FigureStrip
          cells={[
            { label: 'Comments matched', value: '436', delta: '+18%' },
            { label: 'Private replies sent', value: '412', delta: '+16%' },
            { label: 'Asked to follow first', value: '167' },
            { label: 'Waiting for the limit', value: '24' },
          ]}
        />
        <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[1.5fr_1fr]">
          <Panel title="Rules" aside={<span className="text-[11.5px] text-ink-muted">4 rules, 3 on</span>}>
            <div className="flex h-9 items-center gap-3 border-b border-line px-4 text-[11.5px] text-ink-faint">
              <span className="flex-1">Rule</span>
              <span className="hidden w-32 sm:block">Keywords</span>
              <span className="w-12 text-right">Sent</span>
              <span className="w-8" />
            </div>
            {DEMO_RULES.map(rule => (
              <div key={rule.name} className="flex h-12 items-center gap-3 border-b border-line px-4 text-[12.5px] last:border-b-0">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-ink">{rule.name}</p>
                  <p className="truncate text-[11px] text-ink-muted">{rule.post}</p>
                </div>
                <span className="hidden w-32 gap-1 overflow-hidden sm:flex">
                  {rule.keywords.map(k => (
                    <Chip key={k} tone="violet">
                      {k}
                    </Chip>
                  ))}
                </span>
                <span className="w-12 text-right text-ink tabular-nums">{rule.sent}</span>
                <span
                  className={cn(
                    'flex h-4 w-7 shrink-0 items-center rounded-full p-0.5',
                    rule.on ? 'justify-end bg-success' : 'bg-line-strong/40',
                  )}
                >
                  <span className="size-3 rounded-full bg-surface-raised" />
                </span>
              </div>
            ))}
          </Panel>
          <Panel title="Latest reply" aside={<Chip tone="green">Sent</Chip>} bodyClassName="flex flex-col gap-3 p-4">
            <div className="flex items-start gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-surface-sunken text-ink-muted">
                <Comment className="size-3.5" />
              </span>
              <div className="rounded-lg bg-surface-sunken px-3 py-2 text-[12.5px] text-ink">
                <p className="text-[11px] text-ink-muted">Comment on Weeknight ramen</p>
                RAMEN please
              </div>
            </div>
            <div className="ml-8 rounded-lg bg-accent px-3 py-2 text-[12.5px] text-on-accent">
              Here is the recipe card you asked for. Follow us and reply YES, and we will send the shopping list too.
            </div>
            <div className="ml-8 flex flex-col gap-1.5 text-[11.5px] text-ink-muted">
              <span className="flex items-center gap-1.5">
                <Flash className="size-3.5 text-afterglow-text" />
                Matched the rule Ramen recipe card
              </span>
              <span className="flex items-center gap-1.5">
                <ClockCircle className="size-3.5" />
                Sent 41 seconds after the comment
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="size-3.5 text-success" />
                Public reply posted under the comment
              </span>
              <span className="flex items-center gap-1.5">
                <Plane className="size-3.5" />
                Follow-up waits for their YES
              </span>
            </div>
          </Panel>
        </div>
      </div>
    </AppWindow>
  );
}
