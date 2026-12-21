import FigureStrip from '@/components/FigureStrip';
import ChartPanel from '@/components/ChartPanel';
import Num from '@/components/Num';
import { SERIES } from '@/lib/chart';
import { METRIC_ICONS } from '@/lib/metricIcons';
import { fmtPercent } from '../../../utils/formatters';
import { likesPerComment, monthlySummary, rateOf } from './channelChartData.ts';
import ChannelVideoTable from './ChannelVideoTable';
import TrendArea from './TrendArea';
import type { VideoAnalytics } from '@shared/types/youtube.ts';

const { likes: Likes, rate: Rate, comments: Comments, score: Score, median: Ratio } = METRIC_ICONS;

export interface ChannelEngagementTabProps {
  analytics: VideoAnalytics;
}

export default function ChannelEngagementTab({ analytics }: ChannelEngagementTabProps) {
  const period = `Last ${analytics.totalVideos} videos`;
  return (
    <>
      <FigureStrip
        figures={[
          { label: 'Engagement rate', value: fmtPercent(analytics.overallEngagementRate), context: 'likes and comments per view', info: `Measured over the ${period.toLowerCase()}.` },
          { label: 'Like rate', value: rateOf(analytics.totalLikes, analytics.totalViews), context: 'likes per view', info: `Measured over the ${period.toLowerCase()}.` },
          { label: 'Comment rate', value: rateOf(analytics.totalComments, analytics.totalViews), context: 'comments per view', info: `Measured over the ${period.toLowerCase()}.` },
          { label: 'Virality', value: `${analytics.viralityScore}x`, context: 'best video against the average', info: `Measured over the ${period.toLowerCase()}.` },
          { label: 'Likes per comment', value: likesPerComment(analytics), context: period.toLowerCase() },
        ]}
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ChartPanel title="Engagement rate by month" description={monthlySummary(analytics.engagementTrend || [], 'engagement rate', true)}>
          <TrendArea data={analytics.engagementTrend || []} color={SERIES.primary} name="Engagement rate" percent />
        </ChartPanel>
        <ChartPanel title="Like rate by month" description={monthlySummary(analytics.likeRateTrend || [], 'like rate', true)}>
          <TrendArea data={analytics.likeRateTrend || []} color={SERIES.neutral} name="Like rate" percent />
        </ChartPanel>
      </div>
      <ChannelVideoTable title="Top 10 by engagement rate" videos={analytics.top10ByEngagement} />
    </>
  );
}
