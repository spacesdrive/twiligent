import React from 'react';
import { Info } from '@/components/icons';
import { Skeleton } from '@/components/ui/skeleton';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { trendTone } from '@/lib/library';
import { figureColumns } from '@/lib/figureStrip';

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

// a two-column grid lets five figures fit a phone; on wider screens each column count draws its own lines between columns and rows
const COLUMNS: Record<number, string> = {
  1: 'lg:grid-cols-1 lg:[&>div:nth-child(n+2)]:border-t',
  2: 'lg:grid-cols-2 lg:[&>div:not(:nth-child(2n+1))]:border-l lg:[&>div:nth-child(n+3)]:border-t',
  3: 'lg:grid-cols-3 lg:[&>div:not(:nth-child(3n+1))]:border-l lg:[&>div:nth-child(n+4)]:border-t',
  4: 'lg:grid-cols-4 lg:[&>div:not(:nth-child(4n+1))]:border-l lg:[&>div:nth-child(n+5)]:border-t',
  5: 'lg:grid-cols-5 lg:[&>div:not(:nth-child(5n+1))]:border-l lg:[&>div:nth-child(n+6)]:border-t',
};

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
        COLUMNS[figureColumns(figures.length)],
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
          <dd className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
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
                {figure.context && <span className="min-w-0 text-small text-pretty text-ink-faint">{figure.context}</span>}
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
