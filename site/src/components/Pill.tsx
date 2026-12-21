import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { cn } from '@/lib/cn';

// dusk and white sit on the dark fold band: white is its main action, dusk the quiet second one;
// soft is the reference's raised button: no border, a 1 px shadow ring and a 3 percent fill on hover
export type PillVariant = 'accent' | 'soft' | 'ink' | 'dusk' | 'white';
export type PillSize = 'sm' | 'md' | 'lg';

const VARIANTS: Record<PillVariant, string> = {
  accent: 'bg-accent text-on-accent hover:bg-accent-hover',
  soft: 'bg-surface-raised text-ink shadow-sm hover:bg-surface-sunken',
  ink: 'bg-ink text-ink-inverse hover:bg-ink/85',
  dusk: 'bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/15',
  white: 'bg-white text-dusk hover:bg-paper',
};

const SIZES: Record<PillSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-base',
};

export interface PillProps {
  href: string;
  variant?: PillVariant;
  size?: PillSize;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

// the site's button, at the reference's 8 px corner; a path inside the site uses the router, anything else is a plain link
export function Pill({ href, variant = 'accent', size = 'md', className, children, onClick }: PillProps) {
  const cls = cn(
    'group inline-flex shrink-0 items-center justify-center gap-2 rounded-control font-medium whitespace-nowrap transition-[background-color,color,box-shadow] duration-150 ease-(--ease-panel)',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={cls} onClick={onClick}>
        {children}
      </Link>
    );
  }
  const external = !href.startsWith('https://app.twiligent.ujjwal.fyi');
  return (
    <a
      href={href}
      className={cls}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
