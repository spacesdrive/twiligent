import { useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { useInView } from 'motion/react';
import { cn } from '@/lib/cn';
import {
  AltArrowDown,
  Calendar,
  CheckCircle,
  Clapperboard,
  ClockCircle,
  Cloud,
  Copy,
  Flash,
  Pen,
  Server,
} from '@/components/icons';
import type { Icon } from '@/components/icons';
import { PlatformMark } from '@/components/landing/PlatformMark';
import { Band, Chip, Hairline, Intro, Notes, Stage } from '../kit';
import { Reveal } from '../Reveal';
import { PostThumb } from '../screens';
import { DEMO_POSTS } from '../sample';

// the Friday reel from the week's queue, the post this picture opens
const POST = DEMO_POSTS.find(post => post.day === 'Fri' && post.platform === 'instagram');

const STEPS = [
  { text: 'Video, 0:48, uploaded to Cloudinary', done: true },
  { text: 'Cover image, with the thumbnail frame at 3 seconds', done: true },
  { text: 'Caption, 214 of 2,200 characters', done: true },
  { text: 'Alt text and a collaborator', done: false },
];

function stagger(ms: number): CSSProperties {
  return { '--delay': `${ms}ms` } as CSSProperties;
}

function SmallButton({ icon: ItemIcon, children }: { icon?: Icon; children: ReactNode }) {
  return (
    <span className="flex h-7 items-center gap-1.5 rounded-md border border-line bg-surface-raised px-2 text-[12.5px] text-ink shadow-[0_1px_1px_rgb(0_0_0/0.03)]">
      {ItemIcon && <ItemIcon className="size-3.5 text-ink-muted" />}
      {children}
    </span>
  );
}

interface Property {
  label: string;
  value: ReactNode;
  icon: ReactNode;
}

function PostPicture() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.15 });
  const account = POST?.account ?? '@northwind.kitchen';
  const properties: Property[] = [
    { label: 'Status', value: 'Scheduled', icon: <ClockCircle className="size-4 text-info" /> },
    { label: 'Account', value: account, icon: <PlatformMark platform="instagram" className="size-4" /> },
    { label: 'Publish at', value: `Fri 26 Dec, ${POST?.time ?? '7:00 PM'}`, icon: <Calendar className="size-4 text-ink-muted" /> },
    { label: 'Type', value: POST?.kind ?? 'Reel', icon: <Clapperboard className="size-4 text-ink-muted" /> },
    { label: 'Media', value: 'Cloudinary', icon: <Cloud className="size-4 text-ink-muted" /> },
    { label: 'Backup scheduler', value: 'GitHub Actions', icon: <Server className="size-4 text-ink-muted" /> },
    {
      label: 'Comment reply',
      value: <Chip tone="violet">GUIDE</Chip>,
      icon: <Flash className="size-4 text-afterglow-text" />,
    },
  ];
  return (
    <div ref={ref} className="grid h-full lg:grid-cols-[1fr_380px]">
      <div className="flex min-w-0 flex-col">
        <div className="flex h-11 shrink-0 items-center border-b border-line bg-surface px-4 text-[12.5px] text-ink-muted">
          Post #214
        </div>
        <div className="px-4 pt-5 md:px-5">
          <div className="flex items-start gap-3">
            <PostThumb index={3} className="hidden size-12 sm:block" />
            <p className="max-w-[560px] text-[18px] leading-6 font-medium tracking-[-0.01em] text-ink md:text-[22px] md:leading-7">
              {POST?.caption ?? 'Stock from scraps. Comment GUIDE for the list.'}
            </p>
          </div>
          <div className="mt-3.5 flex gap-1.5">
            <SmallButton icon={Copy}>Copy caption</SmallButton>
            <SmallButton icon={Pen}>Edit</SmallButton>
          </div>
          <p className="mt-7 text-[12.5px] text-ink-muted">What goes out</p>
          <div className="mt-2.5 flex h-9 items-center gap-2.5 rounded-md bg-surface-sunken px-2.5 text-[12.5px] text-ink">
            <span className="grid size-4 shrink-0 place-items-center rounded-[4px] bg-info">
              <span className="h-0.5 w-2 rounded-full bg-surface-raised" />
            </span>
            <span className="min-w-0 flex-1 truncate">One Reel to {account}, with its own reply rule</span>
            <AltArrowDown className="size-3.5 text-ink-muted" />
          </div>
          <div className="ml-[17px] border-l border-line pl-4">
            {STEPS.map((step, i) => (
              <div
                key={step.text}
                className={cn('flex h-10 items-center gap-2.5 text-[12.5px] text-ink', seen ? 'step-in' : 'opacity-0')}
                style={stagger(260 + i * 80)}
              >
                {step.done ? (
                  <CheckCircle className="size-4 shrink-0 text-success" />
                ) : (
                  <span className="size-4 shrink-0 rounded-full border border-line-strong/60" />
                )}
                <span className="truncate">{step.text}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 opacity-50">
            <p className="text-[12.5px] text-ink-muted">Private reply rule</p>
            <div className="mt-2.5 flex flex-col gap-2 rounded-lg border border-line p-3 text-[12.5px]">
              <p className="flex items-center gap-2 text-ink">
                When a comment says <Chip tone="violet">GUIDE</Chip>
              </p>
              <p className="text-ink-muted">Ask them to follow and reply YES, then send the shopping list.</p>
              <p className="text-ink-muted">3 other wordings of the first message</p>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden min-w-0 flex-col border-l border-line lg:flex">
        <div className="flex h-11 shrink-0 items-center border-b border-line bg-surface px-4 text-[12.5px] text-ink-muted">
          Properties
        </div>
        <div className="flex flex-col px-4 pt-3">
          {properties.map((property, i) => (
            <div
              key={property.label}
              className={cn('flex h-10 items-center gap-3 text-[12.5px]', seen ? 'step-in' : 'opacity-0')}
              style={stagger(320 + i * 50)}
            >
              <span className="w-[116px] shrink-0 text-ink-muted">{property.label}</span>
              <span className="grid size-5 shrink-0 place-items-center">{property.icon}</span>
              <span className="min-w-0 truncate text-ink">{property.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PublishSection() {
  return (
    <Band id="publish" labelledBy="publish-title">
      <Reveal>
        <Intro id="publish-title" title="Post now, or at the hour you pick" lead="Queue a week in one sitting.">
          The server publishes each Instagram post within 15 minutes of its time, with your browser closed. Bulk upload
          spreads many files over the days ahead, and YouTube uploads take a title, tags, visibility and a publish time.
        </Intro>
      </Reveal>
      <Hairline />
      <Reveal>
        <Stage label="A scheduled Instagram Reel, post 214, with its caption, Copy caption and Edit buttons, and a checklist of what goes out: the video, the cover image, the caption and the optional extras. Beside it the post's properties: scheduled for @northwind.kitchen on Friday 26 December at 7:00 PM, media from Cloudinary, GitHub Actions as the backup scheduler, and a comment reply rule for the keyword GUIDE.">
          <PostPicture />
        </Stage>
      </Reveal>
      <Hairline />
      <Notes
        notes={[
          {
            title: 'Instagram publishing',
            text: 'Photos, Reels and Stories, published now or at a time you pick, one at a time or many at once with bulk upload.',
            href: '/docs/use/publishing',
            link: 'Publish to Instagram',
          },
          {
            title: 'YouTube uploads',
            text: 'Upload a video or a Short to your channel with its title, tags and visibility, and pick the time it goes out.',
            href: '/docs/self-host/youtube-publishing',
            link: 'Set up YouTube uploads',
          },
          {
            title: 'How scheduling works',
            text: 'The Worker publishes every due post on a 15 minute schedule, and an optional GitHub workflow catches any it missed.',
            href: '/docs/reference/scheduling',
            link: 'Read about scheduling',
          },
        ]}
      />
    </Band>
  );
}
