import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import SurfaceBox from '@/components/SurfaceBox';
import FigureStrip from '@/components/FigureStrip';
import Num from '@/components/Num';
import MetricAreaChart from '@/components/MetricAreaChart';
import { EmptyState } from '@/components/StateViews';
import { SERIES, pointsOf, rankingSummary } from '@/lib/chart';
import { METRIC_ICONS } from '@/lib/metricIcons';
import { fmtNum, fmtNumFull, fmtPercent } from '../../../utils/formatters';
import { CATEGORY_SERIES } from './overviewCharts.ts';
import { pluralWord } from './overviewLabels.ts';
import type { OverviewStats } from './useOverviewStats';

const { comments: Comments } = METRIC_ICONS;

export interface CommentsTabProps {
  stats: OverviewStats;
}

export default function CommentsTab({ stats }: CommentsTabProps) {
  const { cacheTotals, summary, charts } = stats;
  const { totalComments, totalContent } = summary;
  return (
    <>
      <FigureStrip
        figures={[
          { label: 'Total comments', value: <Num value={totalComments} />, context: totalComments > 0 ? 'across all platforms' : 'open an analytics page to load', info: 'Comments on the loaded content.' },
          { label: 'YouTube comments', value: <Num value={summary.ytComments} />, context: `${fmtPercent(summary.commentShare.youtube)} of all comments`, info: 'Comments on the loaded videos.' },
          { label: 'Instagram comments', value: <Num value={cacheTotals.igComments} />, context: `${fmtPercent(summary.commentShare.instagram)} of all comments`, info: 'Comments on the loaded posts.' },
          { label: 'Comments per item', value: <Num value={summary.avgCommentsPerContent} />, context: `average across ${fmtNum(totalContent)} ${pluralWord(totalContent, 'item')}` },
        ]}
      />

      {totalComments === 0 ? (
        <SurfaceBox>
          <EmptyState
            icon={<Comments />}
            title="No comment data yet"
            description="Open a channel or account analytics page to load its comments, or track individual videos."
            action={<Button size="sm" variant="outline" render={<Link to="/tracked-content" />}>Track content</Button>}
          />
        </SurfaceBox>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <SurfaceBox title="Comments by tracked video" subheader="Top 12 tracked videos ranked by comments">
            <MetricAreaChart
              data={charts.commentByContent}
              dataKey="comments"
              label="Comments"
              title="Comments by tracked video"
              description={rankingSummary(pointsOf(charts.commentByContent, 'name', 'comments'), fmtNumFull, 'comments')}
              color={SERIES.neutral}
              emptyMessage="Track content to compare comment volume"
            />
          </SurfaceBox>
          <SurfaceBox title="Comments by category" subheader="Total comments across every video in each category">
            <MetricAreaChart
              data={charts.commentByCategory}
              dataKey="comments"
              label="Comments"
              title="Comments by category"
              description={rankingSummary(pointsOf(charts.commentByCategory, 'name', 'comments'), fmtNumFull, 'comments')}
              color={CATEGORY_SERIES}
              emptyMessage="Assign categories to tracked content to see this breakdown"
            />
          </SurfaceBox>
        </div>
      )}
    </>
  );
}
