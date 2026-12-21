import React from 'react';
import { ArrowRight, Docs, External } from '@/components/icons';
import SurfaceBox from '@/components/SurfaceBox';
import SettingsSection from './SettingsSection';
import { DOC_LINKS, EXTERNAL_LINKS } from './settingsData';

export default function UsefulLinksSection() {
  return (
    <SettingsSection id="links" title="Useful links" description="Analytics and publishing for YouTube and Instagram, run on your own infrastructure.">
      <SurfaceBox content={false} className="divide-y divide-divider">
        {DOC_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 px-5 py-3 text-sm text-ink transition-colors duration-(--duration-fast) hover:bg-surface-hover"
          >
            <span className="flex items-center gap-2"><Docs className="size-4 shrink-0 stroke-[1.75] text-ink-faint" />{label}</span>
            <ArrowRight className="size-4 shrink-0 text-ink-faint" />
          </a>
        ))}
        {EXTERNAL_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-2 px-5 py-3 text-sm text-ink transition-colors duration-(--duration-fast) hover:bg-surface-hover"
          >
            {label}
            <External className="size-4 shrink-0 text-ink-faint" />
          </a>
        ))}
      </SurfaceBox>
    </SettingsSection>
  );
}
