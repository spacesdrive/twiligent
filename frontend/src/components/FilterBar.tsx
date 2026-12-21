import React from 'react';
import { cn } from '@/lib/utils';

export interface FilterBarProps {
  // filters, on the left
  children: React.ReactNode;
  // page actions, on the right; the main button goes last
  actions?: React.ReactNode;
  className?: string;
}

// stays under the title bar while the content scrolls; on a phone it wraps and scrolls away with the page
export default function FilterBar({ children, actions, className }: FilterBarProps) {
  return (
    <div
      className={cn(
        'z-10 -mx-(--page-pad) -mt-(--page-top) mb-(--page-top) flex flex-wrap items-center gap-2 border-b border-line bg-surface px-(--page-pad) py-2',
        'md:sticky md:top-0 md:min-h-(--filterbar-h) md:flex-nowrap md:py-0',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 md:flex-nowrap">{children}</div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
