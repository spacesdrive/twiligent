import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  headingId?: string;
}

// heading 16, then 2 px, then one grey line; actions stand level with the description
export default function SectionHeader({ title, description, actions, className, headingId }: SectionHeaderProps) {
  return (
    <div className={cn('flex flex-wrap items-end justify-between gap-x-4 gap-y-2', className)}>
      <div className="min-w-0 flex-1">
        <h2 id={headingId} className="font-heading text-section font-semibold text-ink">{title}</h2>
        {description && (
          <div className={cn('mt-0.5 min-w-0 text-sm text-ink-muted', typeof description === 'string' && 'truncate')}>{description}</div>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
