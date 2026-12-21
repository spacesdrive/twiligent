import SurfaceBox from '@/components/SurfaceBox';
import FigureStrip from '@/components/FigureStrip';
import Num from '@/components/Num';
import MetricAreaChart from '@/components/MetricAreaChart';
import { pointsOf, rankingSummary } from '@/lib/chart';
import { fmtNumFull } from '../../../utils/formatters';
import { CATEGORY_SERIES } from './overviewCharts.ts';
import { countLabel, igTypeSummary } from './overviewLabels.ts';
import InstagramViewsTable from './InstagramViewsTable';
import YouTubeViewsTable from './YouTubeViewsTable';
import type { OverviewStats } from './useOverviewStats';

export interface ViewsTabProps {
  stats: OverviewStats;
  isSyncing: boolean;
}

function instagramViewsSubtitle(stats: OverviewStats): string {
  if (stats.groups.instagram.length > 0) return igTypeSummary(stats.cacheTotals.igTypes, 'views');
  return 'No Instagram accounts';
}

export default function ViewsTab({ stats, isSyncing }: ViewsTabProps) {
  const { groups, totals, cacheTotals, trackedStats, summary } = stats;
  return (
    <>
      <FigureStrip
        figures={[
          { label: 'Total views', value: <Num value={summary.totalViews} />, context: 'all sources', info: 'Views across YouTube, Instagram and tracked content.' },
          { label: 'Channel views', value: <Num value={totals.views} />, context: countLabel(groups.youtube.length, 'YouTube channel'), info: 'All-time views of your YouTube channels.' },
          { label: 'Instagram views', value: <Num value={cacheTotals.igViews} />, context: instagramViewsSubtitle(stats), info: 'Views of the loaded Instagram posts.' },
          { label: 'Tracked views', value: <Num value={summary.trackedViewTotal} />, context: countLabel(trackedStats.total, 'tracked video'), info: 'Views of the videos you track.' },
        ]}
      />

      {groups.instagram.length > 0 && <InstagramViewsTable rows={stats.igAccountRows} isSyncing={isSyncing} />}

      {stats.categoryStats.length > 0 && (
        <SurfaceBox title="Views by category" subheader="Views across the tracked videos in each category">
          <MetricAreaChart
            data={stats.charts.categoryViews}
            dataKey="views"
            label="Views"
            title="Views by category"
            description={rankingSummary(pointsOf(stats.charts.categoryViews, 'name', 'views'), fmtNumFull, 'views')}
            color={CATEGORY_SERIES}
            emptyMessage="No views recorded for these categories yet"
          />
        </SurfaceBox>
      )}

      {groups.youtube.length > 0 && <YouTubeViewsTable accounts={stats.byChannelViews} />}
    </>
  );
}
