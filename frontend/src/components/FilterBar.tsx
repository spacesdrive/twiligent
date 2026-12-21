import React from 'react';
import { cn } from '@/lib/utils';

export interface FilterBarProps {
  // filters, on the left; a page with nothing to filter leaves them out and keeps only its actions
  children?: React.ReactNode;
  // page actions, on the right; the main button goes last
  actions?: React.ReactNode;
  className?: string;
}

// stays under the title bar while the content scrolls; below 1024 px it wraps and scrolls away with the page
export default function FilterBar({ children, actions, className }: FilterBarProps) {
  return (
    <div
      className={cn(
        'z-10 -mx-(--page-pad) -mt-(--page-top) mb-(--page-top) flex flex-wrap items-center gap-2 border-b border-line bg-surface px-(--page-pad) py-2',
        'lg:sticky lg:top-0 lg:min-h-(--filterbar-h) lg:flex-nowrap lg:py-0',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 lg:flex-nowrap">{children}</div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
