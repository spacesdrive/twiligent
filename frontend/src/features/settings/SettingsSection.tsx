import React from 'react';
import SectionHeader from '@/components/SectionHeader';

export interface SettingsSectionProps {
  id: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

// the same shape as every section: heading, one grey line, then the boxes 14 px under it
export default function SettingsSection({ id, title, description, children }: SettingsSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex min-w-0 scroll-mt-20 flex-col">
      {/* a span keeps a long description on several lines instead of cutting it to one */}
      <SectionHeader headingId={`${id}-title`} title={title} description={description ? <span>{description}</span> : undefined} />
      {children && <div className="mt-3.5 flex min-w-0 flex-col gap-4">{children}</div>}
    </section>
  );
}
