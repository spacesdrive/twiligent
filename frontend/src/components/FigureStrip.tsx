import React from 'react';
import { Info } from '@/components/icons';
import { Skeleton } from '@/components/ui/skeleton';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { trendTone } from '@/lib/library';

export interface Figure {
  label: string;
  // null shows a dash: missing data is never shown as zero
  value: React.ReactNode | null;
  // a change in percent beside the value, coloured by whether it is good and read aloud with its direction
  change?: number;
  // what the change compares against, read by screen readers ("vs the previous 28 days")
  changeComparison?: string;
  upIsGood?: boolean;
  // the comparison in words when there is no change: a share, a rank, a limit or a total
  context?: React.ReactNode;
  // the explanation behind the small mark: what is measured and over what
  info?: string;
}

export interface FigureStripProps {
  figures: Figure[];
  loading?: boolean;
  className?: string;
  'aria-busy'?: boolean;
}

// a two-column grid lets five figures fit a phone, the strip's full width shows up to five at once
const COLUMNS: Record<number, string> = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5' };

function Change({ change, comparison, upIsGood }: { change: number; comparison?: string; upIsGood: boolean }) {
  const tone = trendTone(change, upIsGood);
  return (
    <span
      className={cn(
        'text-small tabular-nums',
        tone === 'good' && 'text-success',
        tone === 'bad' && 'text-danger',
        tone === 'neutral' && 'text-ink-faint',
      )}
    >
      <span className="sr-only">{change >= 0 ? 'Up' : 'Down'} </span>
      <span aria-hidden="true">{change > 0 ? '+' : change < 0 ? '-' : '+'}</span>
      {Math.abs(change)}%
      {comparison && <span className="sr-only"> {comparison}</span>}
    </span>
  );
}

// three to five equal columns with lines between them on one lifted box, as the reference's main figure strip
export default function FigureStrip({ figures, loading = false, className, ...props }: FigureStripProps) {
  return (
    <dl
      aria-busy={props['aria-busy']}
      className={cn(
        'grid grid-cols-2 overflow-hidden rounded-card bg-surface-raised shadow-sm',
        'max-lg:[&>div:last-child:nth-child(odd)]:col-span-2 max-lg:[&>div:nth-child(even)]:border-l max-lg:[&>div]:border-b max-lg:[&>div:last-child]:border-b-0 max-lg:[&>div:nth-last-child(2):nth-child(odd)]:border-b-0',
        'lg:[&>div:not(:first-child)]:border-l',
        COLUMNS[figures.length],
        className,
      )}
    >
      {figures.map(figure => (
        <div key={figure.label} className="flex min-w-0 flex-col gap-1.5 border-line px-4 py-3">
          <dt className="flex min-w-0 items-center gap-1 text-small text-ink-faint">
            <span className="truncate" title={figure.label}>{figure.label}</span>
            {figure.info && (
              <Tooltip>
                <TooltipTrigger
                  render={<button type="button" aria-label={`What ${figure.label} means`} className="flex size-4 shrink-0 items-center justify-center rounded-full text-ink-faint hover:text-ink" />}
                >
                  <Info size={14} />
                </TooltipTrigger>
                <TooltipContent>{figure.info}</TooltipContent>
              </Tooltip>
            )}
          </dt>
          <dd className="flex min-w-0 items-baseline gap-2">
            {loading ? (
              <Skeleton className="h-6 w-20" />
            ) : (
              <>
                <span className="shrink-0 text-metric font-semibold whitespace-nowrap text-ink tabular-nums">
                  {figure.value ?? <span aria-label="Not available">-</span>}
                </span>
                {figure.change !== undefined && (
                  <Change change={figure.change} comparison={figure.changeComparison} upIsGood={figure.upIsGood ?? true} />
                )}
                {figure.context && <span className="min-w-0 truncate text-small text-ink-faint" title={typeof figure.context === 'string' ? figure.context : undefined}>{figure.context}</span>}
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
