import { useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { useInView } from 'motion/react';
import { cn } from '@/lib/cn';
import { ChatDots, Comment, Plane, Users } from '@/components/icons';
import { ClaudeIcon } from '@/components/marks';
import { PlatformMark } from '@/components/landing/PlatformMark';
import { Band, Chip, Hairline, Intro, Notes, Stage } from '../kit';
import type { ChipTone } from '../kit';
import { LineChart } from '../LineChart';
import { Reveal } from '../Reveal';
import { REPLIES_DAYS, RULE_MARKERS } from '../sample';

// after Instagram blocks private replies, the hourly allowance climbs back in these steps
const RESTART_STEPS = [1, 5, 15, 40, 100];

const ACTIVITY: { comment: string; status: string; tone: ChipTone }[] = [
  { comment: 'GUIDE please', status: 'Link sent', tone: 'green' },
  { comment: 'RAMEN', status: 'Asked to follow', tone: 'blue' },
  { comment: 'can I get the BREAD one', status: 'Link sent', tone: 'green' },
];

function stagger(ms: number): CSSProperties {
  return { '--delay': `${ms}ms` } as CSSProperties;
}

function LimitRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 border-b border-line py-3 last:border-b-0">
      <span className="mt-0.5 grid size-5 shrink-0 place-items-center text-ink-muted">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] text-ink">{label}</p>
        <div className="mt-0.5 text-[11.5px] leading-[17px] text-ink-muted">{children}</div>
      </div>
    </div>
  );
}

function RepliesPicture() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.15 });
  return (
    <div ref={ref} className="flex h-full flex-col px-4 pt-5 md:px-5">
      <p className="text-[16px] leading-6 font-medium tracking-[-0.01em] text-ink">Private replies</p>
      <p className="mt-0.5 text-[12.5px] leading-5 text-ink-muted">
        Commenters who got their reply each day, and the days a rule was turned on.
      </p>
      <div className="mt-4 shrink-0 rounded-lg border border-line">
        <div className="flex h-11 items-center gap-2 border-b border-line px-2.5">
          <span className="flex h-7 items-center gap-1.5 rounded-md border border-line px-2 text-[12.5px] text-ink shadow-[0_1px_1px_rgb(0_0_0/0.03)]">
            <Plane className="size-3.5 text-ink-muted" />
            Private replies sent
          </span>
          <span className="ml-auto flex h-7 items-center gap-0.5 rounded-md bg-surface-sunken p-0.5 text-[11.5px]">
            {['D', 'W', 'M'].map((period, i) => (
              <span
                key={period}
                className={cn(
                  'grid h-6 w-6 place-items-center rounded-[5px]',
                  i === 0 ? 'bg-surface-raised text-ink shadow-sm' : 'text-ink-muted',
                )}
              >
                {period}
              </span>
            ))}
          </span>
        </div>
        <div className="grid lg:grid-cols-[1fr_256px]">
          <div className="h-[250px] px-3 pt-10 pb-3 md:h-[318px] md:px-4">
            <LineChart
              play={seen}
              series={[{ values: REPLIES_DAYS, color: 'var(--chart-1)', fill: true }]}
              ticks={['130', '90', '50', '10']}
              labels={['Nov 25', 'Dec 2', 'Dec 9', 'Dec 16', 'Dec 22']}
              markers={RULE_MARKERS.map(marker => ({ index: marker.day, count: marker.count }))}
            />
          </div>
          <div className={cn('hidden border-l border-line px-4 lg:block', seen ? 'step-in' : 'opacity-0')} style={stagger(420)}>
            <LimitRow icon={<Users className="size-4" />} label="Follow first">
              Ask people to follow and reply YES before the link goes out.
            </LimitRow>
            <LimitRow icon={<ChatDots className="size-4" />} label="Other wordings">
              Up to four more ways to say the first message, so a busy post never sends the same one.
            </LimitRow>
            <LimitRow icon={<Plane className="size-4" />} label="After a block">
              <span className="mt-1.5 flex items-end gap-1.5">
                {RESTART_STEPS.map((step, i) => (
                  <span key={step} className="flex flex-1 flex-col items-center gap-1">
                    <span className="w-full rounded-t-[3px] bg-chart-1/25" style={{ height: `${4 + i * 5}px` }} />
                    <span className="text-[10.5px] text-ink-faint tabular-nums">{step}</span>
                  </span>
                ))}
              </span>
              <span className="mt-1 block">Replies an hour, restarting slowly.</span>
            </LimitRow>
          </div>
        </div>
        <div className="flex h-10 items-center gap-2 border-t border-line px-4 text-[11.5px] text-ink-faint">
          Account
          <span className="flex items-center gap-1.5 text-ink-muted">
            <PlatformMark platform="instagram" className="size-3" />
            @northwind.kitchen
          </span>
          <span className="ml-auto hidden items-center gap-1.5 text-ink-muted sm:flex">
            <ClaudeIcon className="size-3.5 text-claude" />
            Claude can list and change these rules
          </span>
        </div>
      </div>
      <div className="mt-5 opacity-50">
        <p className="text-[13px] font-medium text-ink">Activity</p>
        <div className="mt-2 rounded-lg border border-line">
          {ACTIVITY.map(item => (
            <div key={item.comment} className="flex h-10 items-center gap-3 border-b border-line px-3 text-[12.5px] last:border-b-0">
              <Comment className="size-3.5 shrink-0 text-ink-muted" />
              <span className="min-w-0 flex-1 truncate text-ink">{item.comment}</span>
              <Chip tone={item.tone}>{item.status}</Chip>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ReplySection() {
  return (
    <Band id="reply" labelledBy="reply-title">
      <Reveal>
        <Intro id="reply-title" title="Answer every comment that asks" lead="Turn a keyword into a message.">
          A rule answers a keyword in a comment with a private message. It can ask people to follow and reply YES
          before it sends the link, and it stays inside Instagram&apos;s hourly limit.
        </Intro>
      </Reveal>
      <Hairline />
      <Reveal>
        <Stage label="A chart of private replies sent each day over four weeks, climbing from about 12 to 128 a day, with pins on the days one rule and then two more were turned on; beside it the follow-first step, other wordings, and the hourly allowance after a block rising 1, 5, 15, 40, then 100.">
          <RepliesPicture />
        </Stage>
      </Reveal>
      <Hairline />
      <Notes
        notes={[
          {
            title: 'Keyword rules',
            text: 'Pick the posts and the keywords, write the private message, and add up to four other wordings of it. A scheduled post can carry its own rule.',
            href: '/docs/use/automations',
            link: 'Set up a rule',
          },
          {
            title: 'Inside the limits',
            text: 'Replies stay inside Instagram\'s hourly limit. After a block they restart slowly: 1, 5, 15, 40, then 100 an hour.',
            href: '/docs/use/automations',
            link: 'How limits work',
          },
          {
            title: 'For administrators',
            text: 'It runs on the Worker and database you already have. You add the Instagram webhook and its verify token.',
            href: '/docs/self-host/comment-automation',
            link: 'Turn on comment automation',
          },
        ]}
      />
    </Band>
  );
}
