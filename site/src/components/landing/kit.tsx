import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { cn } from '@/lib/cn';
import { ArrowRight } from '@/components/icons';

// the landing page's building blocks, measured from the reference: a 1248 px column between faint guide lines,
// hairlines that run the full width between blocks, a two-column intro, a 640 px stage and a row of three notes

export interface BandProps {
  id?: string;
  labelledBy?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

// one block of the page: the content column with its two guide lines; the lines only show from tablet width up
export function Band({ id, labelledBy, className, innerClassName, children }: BandProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('relative scroll-mt-24', className)}>
      <div className="container-wide">
        <div className={cn('relative md:border-x md:border-line', innerClassName)}>{children}</div>
      </div>
    </section>
  );
}

// a hairline across the whole window, the reference's divider between a block's parts
export function Hairline({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('relative h-px', className)}>
      <span className="absolute top-0 left-1/2 w-screen -translate-x-1/2 border-t border-line" />
    </div>
  );
}

export interface IntroProps {
  id: string;
  title: ReactNode;
  lead: string;
  children: ReactNode;
  className?: string;
}

// a block's heading on the left at 48 px, and on the right a bold line with a quiet paragraph under it
export function Intro({ id, title, lead, children, className }: IntroProps) {
  return (
    <div
      className={cn(
        'grid gap-5 px-5 pt-20 pb-10 md:px-6 md:pt-28 md:pb-11 lg:grid-cols-[1fr_384px] lg:gap-10',
        className,
      )}
    >
      <h2
        id={id}
        className="display max-w-[14ch] text-[36px] leading-[38px] text-ink md:text-[48px] md:leading-[50.4px]"
      >
        {title}
      </h2>
      <div className="max-w-[384px] lg:pr-6">
        <p className="text-base leading-[22.4px] font-medium text-ink">{lead}</p>
        <p className="mt-1.5 text-base leading-6 text-ink-muted">{children}</p>
      </div>
    </div>
  );
}

export interface StageProps {
  label: string;
  className?: string;
  frameClassName?: string;
  children: ReactNode;
}

// the picture's stage: 640 px tall on desktop, its card running off the bottom into a blurred fade
export function Stage({ label, className, frameClassName, children }: StageProps) {
  return (
    <div className={cn('relative px-2 pt-2', className)}>
      <div
        role="img"
        aria-label={label}
        className={cn(
          'relative h-[460px] overflow-hidden rounded-t-xl border border-b-0 border-line bg-surface-raised shadow-window sm:h-[540px] md:h-[640px]',
          frameClassName,
        )}
      >
        <div aria-hidden="true" className="h-full">
          {children}
        </div>
        <div aria-hidden="true" className="stage-shade" />
      </div>
    </div>
  );
}

export interface Note {
  title: string;
  text: string;
  href: string;
  link: string;
}

// three short notes under a stage, split by guide lines, each ending in a link to the guide
export function Notes({ notes }: { notes: Note[] }) {
  return (
    <ul className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
      {notes.map(note => (
        <li key={note.title} className="flex flex-col px-5 py-8 md:px-6 md:pt-8 md:pb-10">
          <h3 className="text-base leading-[22.4px] font-medium text-ink">{note.title}</h3>
          <p className="mt-1.5 text-base leading-6 text-ink-muted">{note.text}</p>
          <TextLink href={note.href} className="mt-4">
            {note.link}
          </TextLink>
        </li>
      ))}
    </ul>
  );
}

export interface TextLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

// the reference's quiet link: ink text, an arrow that steps right under the pointer
export function TextLink({ href, className, children }: TextLinkProps) {
  const cls = cn(
    'group inline-flex min-h-11 w-fit items-center gap-1.5 text-base text-ink transition-colors hover:text-ink-muted',
    className,
  );
  const arrow = (
    <ArrowRight className="size-4 transition-transform duration-200 ease-(--ease-panel) group-hover:translate-x-0.5 motion-reduce:transition-none" />
  );
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={cls}>
        {children}
        {arrow}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
      {arrow}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export type ChipTone = 'violet' | 'green' | 'blue' | 'orange' | 'grey' | 'red';

const CHIP_TONES: Record<ChipTone, string> = {
  violet: 'border-violet-line bg-violet-soft text-violet',
  green: 'border-success/15 bg-success-soft text-success',
  blue: 'border-info/15 bg-info-soft text-info',
  orange: 'border-afterglow-text/15 bg-afterglow-soft text-afterglow-text',
  grey: 'border-line bg-surface-sunken text-ink-muted',
  red: 'border-danger/15 bg-danger-soft text-danger',
};

// a tag inside a picture: a tinted fill, a hairline of the same hue and darker text
export function Chip({ tone = 'grey', className, children }: { tone?: ChipTone; className?: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        'inline-flex h-6 shrink-0 items-center gap-1 rounded-[5px] border px-1.5 text-[13px] leading-none whitespace-nowrap',
        CHIP_TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

// a change beside a figure: green when it rose, red when it fell
export function Delta({ value, className }: { value: string; className?: string }) {
  const down = value.startsWith('-');
  return <span className={cn('text-[12px] tabular-nums', down ? 'text-danger' : 'text-success', className)}>{value}</span>;
}

export interface FigureCell {
  label: string;
  value: string;
  delta?: string;
}

// a strip of figures in one bordered box, the app's own figure strip
export function FigureStrip({ cells, className }: { cells: FigureCell[]; className?: string }) {
  return (
    <div
      className={cn(
        'grid divide-x divide-line rounded-lg border border-line bg-surface-raised',
        cells.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4',
        className,
      )}
    >
      {cells.map(cell => (
        <div key={cell.label} className="min-w-0 px-4 py-3">
          <p className="truncate text-[12px] text-ink-muted">{cell.label}</p>
          <p className="mt-1.5 flex items-baseline gap-1.5 text-[14px] font-medium text-ink tabular-nums">
            {cell.value}
            {cell.delta && <Delta value={cell.delta} />}
          </p>
        </div>
      ))}
    </div>
  );
}

// a card inside a picture: a hairline box with a small title row
export function Panel({
  title,
  aside,
  className,
  bodyClassName,
  children,
}: {
  title: string;
  aside?: ReactNode;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn('flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-surface-raised', className)}>
      <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-line px-4">
        <p className="truncate text-[13px] font-medium text-ink">{title}</p>
        {aside}
      </div>
      <div className={cn('min-h-0 flex-1', bodyClassName)}>{children}</div>
    </div>
  );
}
