import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import FilterBar from '@/components/FilterBar';
import FigureStrip from '@/components/FigureStrip';

export interface PageSkeletonProps {
  // the real page header, so the title is read and focused while the rest loads
  header: React.ReactNode;
  actions?: React.ReactNode;
  // library pages hold a search and two dropdowns; account pages hold their section tabs
  filters?: 'library' | 'tabs';
  // the figure labels show at once, so the page keeps its shape when the numbers arrive
  figureLabels: readonly string[];
  // the sections below the figures, each in its loading state
  children?: React.ReactNode;
}

const FILTERS: Record<NonNullable<PageSkeletonProps['filters']>, React.ReactNode> = {
  library: (
    <>
      <Skeleton className="h-(--control-h-lg) w-full lg:w-60" />
      <Skeleton className="h-(--control-h) w-40" />
      <Skeleton className="h-(--control-h) w-32" />
    </>
  ),
  tabs: <Skeleton className="h-(--control-h) w-full max-w-xl" />,
};

// the loading page every analytics page shares: filter bar, title, figure strip, then its sections
export default function PageSkeleton({ header, actions, filters, figureLabels, children }: PageSkeletonProps) {
  return (
    <>
      <FilterBar actions={actions}>{filters && FILTERS[filters]}</FilterBar>
      <div className="flex flex-col gap-6" aria-busy="true">
        {header}
        <FigureStrip loading figures={figureLabels.map(label => ({ label, value: null }))} />
        {children}
      </div>
    </>
  );
}
