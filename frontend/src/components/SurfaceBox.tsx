import React, { useId } from 'react';
import { cn } from '@/lib/utils';
import { SurfaceTitleContext, useSurfaceTitleId } from './surfaceTitle';

export interface SurfaceBoxProps extends Omit<React.ComponentProps<'section'>, 'title' | 'content'> {
  children?: React.ReactNode;
  title?: React.ReactNode;
  subheader?: React.ReactNode;
  secondary?: React.ReactNode;
  footer?: React.ReactNode;
  content?: boolean;
  contentClassName?: string;
  className?: string;
  noPadding?: boolean;
  headingLevel?: 'h2' | 'h3';
}

// the one container for grouped content: a 48 px header, 16 px body and an optional 40 px footer; never nested
export default function SurfaceBox({
  children,
  title,
  subheader,
  secondary,
  footer,
  content = true,
  contentClassName = '',
  className = '',
  noPadding = false,
  headingLevel: Heading = 'h2',
  ...props
}: SurfaceBoxProps) {
  const titleId = useId();
  // an untitled box inside a Section keeps the section heading as its table's name
  const inheritedTitleId = useSurfaceTitleId();
  return (
    <SurfaceTitleContext.Provider value={title ? titleId : inheritedTitleId}>
      <section
        className={cn('flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface text-ink', className)}
        {...props}
      >
        {title && (
          <header className="flex min-h-(--card-header-h) items-center justify-between gap-3 border-b border-divider px-4 py-2">
            <div className="min-w-0">
              <Heading id={titleId} className="truncate font-sans text-label font-semibold">{title}</Heading>
              {subheader && <div className="mt-0.5 max-w-prose text-small text-ink-faint">{subheader}</div>}
            </div>
            {secondary && <div className="flex shrink-0 items-center gap-2">{secondary}</div>}
          </header>
        )}
        {content ? (
          <div className={cn('p-4', noPadding && 'p-0', contentClassName)}>{children}</div>
        ) : (
          children
        )}
        {footer && (
          <footer className="flex min-h-(--card-footer-h) items-center gap-3 border-t border-divider px-4 py-2 text-small text-ink-faint">
            {footer}
          </footer>
        )}
      </section>
    </SurfaceTitleContext.Provider>
  );
}
