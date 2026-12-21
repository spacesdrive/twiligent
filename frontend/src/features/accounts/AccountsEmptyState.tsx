import React from 'react';
import SectionHeader from '@/components/SectionHeader';
import ChoiceCard from '@/components/ChoiceCard';
import { PLATFORM_CHOICES } from './platformChoices';
import type { Platform } from '@shared/types/domain.ts';

export interface AccountsEmptyStateProps {
  onChoose: (platform: Platform) => void;
}

export default function AccountsEmptyState({ onChoose }: AccountsEmptyStateProps) {
  return (
    <section aria-label="Choose what to connect" className="flex flex-col">
      <SectionHeader title="Choose what to connect" />
      <div role="list" className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-3">
        {PLATFORM_CHOICES.map(choice => (
          <div role="listitem" key={choice.value}>
            <ChoiceCard
              icon={<choice.Icon />}
              title={choice.title}
              description={choice.description}
              onSelect={() => onChoose(choice.value)}
              className="h-full"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
