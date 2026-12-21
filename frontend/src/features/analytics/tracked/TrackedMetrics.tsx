import Num from '@/components/Num';
import type { Figure } from '@/components/FigureStrip';
import { fmtNum } from '../../../utils/formatters';
import type { TrackedStats } from './trackedList.ts';
import { shareOf } from './trackedCategoryStats.ts';
import type { YouTubeCategoryStats } from './trackedCategoryStats.ts';

export const TRACKED_FIGURE_LABELS = ['Tracked videos', 'Views', 'Videos', 'Shorts'];

// counts over everything tracked, each with a comparison: its categories, views per video, or its part of the list
export function trackedFigures(stats: TrackedStats, youtube: YouTubeCategoryStats): Figure[] {
  return [
    {
      label: 'Tracked videos',
      value: <Num value={stats.total} />,
      context: stats.categories === 0 ? 'No categories yet' : `in ${stats.categories} ${stats.categories === 1 ? 'category' : 'categories'}`,
      info: 'Every YouTube video and Short you follow here.',
    },
    {
      label: 'Views',
      value: <Num value={youtube.views} />,
      context: stats.total ? `${fmtNum(youtube.avgViews)} per video` : undefined,
      info: 'Views of every tracked video, as YouTube last reported them.',
    },
    {
      label: 'Videos',
      value: <Num value={stats.videos} />,
      context: `${shareOf(stats.videos, stats.total)}% of tracked`,
      info: 'Tracked videos longer than 60 seconds.',
    },
    {
      label: 'Shorts',
      value: <Num value={stats.shorts} />,
      context: `${shareOf(stats.shorts, stats.total)}% of tracked`,
      info: 'Tracked Shorts, 60 seconds or less.',
    },
  ];
}
