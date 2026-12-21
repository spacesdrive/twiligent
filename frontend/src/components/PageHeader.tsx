import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from '@/components/icons';
import { cn } from '@/lib/utils';
import { takeHeadingFocus } from '@/layout/routeFocus';

export interface PageHeaderBack {
  to: string;
  label: React.ReactNode;
}

export interface PageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  actions?: React.ReactNode;
  back?: PageHeaderBack;
  media?: React.ReactNode;
  size?: 'default' | 'display';
  className?: string;
}

// the one title per page: the finding in 20 px, then one line of meaning 4 px under it
export default function PageHeader({
  title,
  description,
  eyebrow,
  actions,
  back,
  media,
  size = 'default',
  className,
}: PageHeaderProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const liveRef = useRef<HTMLParagraphElement>(null);
  const shownTitle = useRef<string | null>(null);
  useEffect(() => { takeHeadingFocus(headingRef.current); }, []);
  // a title that states a finding changes with the filters; focus reads the first one, this reads the ones after it
  useEffect(() => {
    const text = headingRef.current?.textContent ?? '';
    if (shownTitle.current !== null && text !== shownTitle.current && liveRef.current) liveRef.current.textContent = text;
    shownTitle.current = text;
  }, [title]);
  return (
    <header className={cn('flex flex-col gap-2', className)}>
      {back && (
        <Link
          to={back.to}
          className="inline-flex w-fit items-center gap-1.5 rounded-row text-small font-medium text-ink-muted transition-colors duration-(--duration-fast) hover:text-ink"
        >
          <ArrowLeft className="size-4 stroke-[1.75]" />
          {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="flex min-w-0 items-center gap-3">
          {media}
          <div className="min-w-0">
            {eyebrow && <p className="mb-1 text-small text-ink-faint">{eyebrow}</p>}
            <h1
              ref={headingRef}
              tabIndex={-1}
              className={cn(
                'font-heading font-semibold text-ink outline-none',
                size === 'display' ? 'text-display' : 'text-page-title',
                'text-balance',
              )}
            >
              {title}
            </h1>
            {description && <div className="mt-1 max-w-prose text-sm text-ink-muted">{description}</div>}
            <p ref={liveRef} className="sr-only" aria-live="polite" aria-atomic="true" />
          </div>
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </header>
  );
}
