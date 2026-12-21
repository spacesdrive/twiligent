import { Clock, Star, Activity, type AppIcon } from '@/components/icons';
import type { ReactNode } from 'react';
import { fmtNum } from '../../../utils/formatters';
import type { InstagramAnalytics } from '@shared/types/instagram.ts';

interface InsightChipProps {
  icon: AppIcon;
  children: ReactNode;
}

function InsightChip({ icon, children }: InsightChipProps) {
  const Icon = icon;
  return (
    <li className="inline-flex h-8 items-center gap-1.5 rounded-field border border-line bg-surface px-3 text-small font-medium text-ink">
      <Icon className="size-3.5 stroke-[1.75] text-ink-faint" aria-hidden="true" />
      {children}
    </li>
  );
}

export interface InstagramInsightChipsProps {
  analytics: Partial<InstagramAnalytics>;
}

export default function InstagramInsightChips({ analytics }: InstagramInsightChipsProps) {
  return (
    <ul aria-label="Posting insights" className="flex flex-wrap items-center gap-2">
      {analytics.bestPostingDay && <InsightChip icon={Star}>Best day: {analytics.bestPostingDay}</InsightChip>}
      {analytics.bestPostingHour && <InsightChip icon={Clock}>Best hour: {analytics.bestPostingHour}</InsightChip>}
      <InsightChip icon={Activity}>Interactions per post: {fmtNum(analytics.avgEngagement || 0)} likes and comments</InsightChip>
    </ul>
  );
}
