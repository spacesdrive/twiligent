import Num from '@/components/Num';
import type { Figure } from '@/components/FigureStrip';
import { IG_CONTENT_TYPES, IG_CONTENT_TYPE_META } from '../../../utils/instagramContent';
import { typeViewShare, viewTotalsOf } from './reelsLibrary.ts';
import type { MediaTypeTotals } from './reelsLibrary.ts';

export const REELS_FIGURE_LABELS = ['Views', ...IG_CONTENT_TYPES.map(type => IG_CONTENT_TYPE_META[type].plural)];

// views first, then one figure per type, each compared with its part of the views
export function reelsFigures(typeTotals: MediaTypeTotals, itemCount: number): Figure[] {
  const { totalViews, viewsReported } = viewTotalsOf(typeTotals);
  return [
    {
      label: 'Views',
      value: viewsReported > 0 ? <Num value={totalViews} /> : null,
      context: `${viewsReported} of ${itemCount} items report views`,
      info: 'Views of the loaded posts. Instagram leaves views out of some posts, so only the posts that report them count.',
    },
    ...IG_CONTENT_TYPES.map(type => {
      const share = typeViewShare(typeTotals[type], totalViews);
      return {
        label: IG_CONTENT_TYPE_META[type].plural,
        value: <Num value={typeTotals[type].count} />,
        context: share === null ? 'No views reported' : `${share}% of views`,
        info: `${IG_CONTENT_TYPE_META[type].plural} among the loaded posts, and their part of all reported views.`,
      };
    }),
  ];
}
