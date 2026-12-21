import React, { useId } from 'react';
import { cn } from '@/lib/utils';
import SectionHeader from './SectionHeader';
import { SurfaceTitleContext } from './surfaceTitle';

export interface SectionProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  // tabs stand between the description and the card
  tabs?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

// every section has one shape, so the card starts the same distance under its heading on every page
export default function Section({ title, description, actions, tabs, children, className }: SectionProps) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className={cn('flex min-w-0 flex-col', className)}>
      <SectionHeader headingId={headingId} title={title} description={description} actions={actions} />
      {tabs && <div className="mt-3">{tabs}</div>}
      <SurfaceTitleContext.Provider value={headingId}>
        <div className={tabs ? 'mt-4' : 'mt-3.5'}>{children}</div>
      </SurfaceTitleContext.Provider>
    </section>
  );
}
