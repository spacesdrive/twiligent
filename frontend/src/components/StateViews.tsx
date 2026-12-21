import React from 'react';
import { AlertTriangle } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  compact?: boolean;
  // something must be connected first: a blurred sample of the result sits behind the message
  sample?: boolean;
}

function SampleBehind() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col gap-3 p-4 opacity-60 blur-[3px]">
      <div className="grid grid-cols-4 gap-3">
        {[0, 1, 2, 3].map(i => <div key={i} className="h-14 rounded-control bg-surface-sunken" />)}
      </div>
      {[0, 1, 2, 3, 4].map(i => <div key={i} className="h-8 rounded-control bg-surface-sunken" style={{ width: `${92 - i * 9}%` }} />)}
    </div>
  );
}

export function EmptyState({ icon, title, description, action, className, compact = false, sample = false }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'relative flex flex-col items-center justify-center gap-3 overflow-hidden text-center',
        compact ? 'min-h-32 px-4 py-6' : 'min-h-44 px-6 py-10',
        sample && 'min-h-64',
        className,
      )}
    >
      {sample && <SampleBehind />}
      {icon && (
        <span className="relative flex size-10 items-center justify-center rounded-control border border-dashed border-line-control bg-surface text-ink-faint [&_svg]:size-[17px] [&_svg]:stroke-[1.75]">
          {icon}
        </span>
      )}
      <div className="relative flex max-w-64 flex-col gap-0.5">
        <p className="text-label font-semibold text-ink">{title}</p>
        {description && <p className="text-small text-ink-muted">{description}</p>}
      </div>
      {action && <div className="relative mt-1">{action}</div>}
    </div>
  );
}

export interface ErrorStateProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({ title = 'This page could not load', description, onRetry, className }: ErrorStateProps) {
  return (
    <div role="alert" className={cn('flex min-h-44 flex-col items-center justify-center gap-3 px-6 py-10 text-center', className)}>
      <span className="flex size-10 items-center justify-center rounded-control bg-danger-soft text-danger">
        <AlertTriangle className="size-[17px] stroke-[1.75]" />
      </span>
      <div className="flex max-w-64 flex-col gap-0.5">
        <p className="text-label font-semibold text-ink">
          <span className="sr-only">Error: </span>{title}
        </p>
        {description && <p className="text-small text-ink-muted">{description}</p>}
      </div>
      {onRetry && <Button variant="outline" className="mt-1" onClick={onRetry}>Try again</Button>}
    </div>
  );
}

export interface LoadingStateProps {
  label?: React.ReactNode;
  className?: string;
}

export function LoadingState({ label = 'Loading', className }: LoadingStateProps) {
  return (
    <div role="status" className={cn('flex min-h-[40vh] flex-col items-center justify-center gap-3', className)}>
      <Spinner className="size-6 text-brand" />
      <p className="text-small text-ink-muted">{label}</p>
    </div>
  );
}

// placeholder with the final sizes of a report page, so nothing jumps when the data arrives
export interface PageSkeletonProps {
  metrics?: number;
}

export function PageSkeleton({ metrics = 4 }: PageSkeletonProps) {
  return (
    <div role="status" className="flex flex-col gap-6">
      <span className="sr-only">Loading page</span>
      <div className="flex flex-col gap-1">
        <Skeleton className="h-[26px] w-72 max-w-full" />
        <Skeleton className="h-5 w-96 max-w-full" />
      </div>
      {metrics > 0 && <Skeleton className="h-[74px] rounded-card" />}
      <div className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-0.5">
          <Skeleton className="h-[21px] w-40" />
          <Skeleton className="h-5 w-64 max-w-full" />
        </div>
        <Skeleton className="h-72 rounded-card" />
      </div>
    </div>
  );
}
