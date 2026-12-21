import MetricDetails from '@/components/MetricDetails';
import Num from '@/components/Num';
import Section from '@/components/Section';
import MediaCard, { MediaChip } from '@/components/MediaCard';
import { fmtNum } from '../../../utils/formatters';
import { bestVideosOf, likesLabel, watchUrl } from './channelChartData.ts';
import type { VideoAnalytics } from '@shared/types/youtube.ts';
import type { ChannelDetails } from './channelChartData.ts';

function BestVideos({ analytics }: { analytics: VideoAnalytics }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {bestVideosOf(analytics).map(({ label, video }) => (
        <li key={label} className="flex">
          <MediaCard
            className="w-full"
            href={watchUrl(video.videoId)}
            linkLabel={`${label}: ${video.title}, ${fmtNum(video.viewCount)} views, ${likesLabel(video.likeCount)}. Opens on YouTube in a new tab.`}
            image={video.thumbnail}
            title={video.title}
            topLeft={<MediaChip>{label}</MediaChip>}
            meta={<span>{fmtNum(video.viewCount)} views, {likesLabel(video.likeCount)}</span>}
          />
        </li>
      ))}
    </ul>
  );
}

export interface ChannelOverviewTabProps {
  channel: ChannelDetails;
  analytics: VideoAnalytics;
}

// the five headline numbers sit above the tabs; the rest sit in one quiet list, and each tab owns its own figures
export default function ChannelOverviewTab({ channel, analytics }: ChannelOverviewTabProps) {
  const videosPeriod = `Last ${analytics.totalVideos} videos`;
  return (
    <>
      <MetricDetails
        subheader={`Worked out from the ${analytics.totalVideos} videos loaded from this channel.`}
        groups={[
          {
            title: 'Per video',
            items: [
              { label: 'Average views', value: <Num value={analytics.avgViews} /> },
              { label: 'Median views', value: <Num value={analytics.medianViews} />, hint: 'Half the videos have more, half have fewer' },
              { label: 'Average likes', value: <Num value={analytics.avgLikes} /> },
              { label: 'Average comments', value: <Num value={analytics.avgComments} /> },
              { label: 'Average length', value: analytics.avgDurationFormatted },
            ],
          },
          {
            title: 'Recent uploads',
            items: [
              { label: 'Last 7 days', value: analytics.videosLast7Days },
              { label: 'Last 30 days', value: analytics.videosLast30Days },
              { label: 'Last 90 days', value: analytics.videosLast90Days },
              { label: 'Last 365 days', value: analytics.videosLast365Days },
            ],
          },
          {
            title: 'Audience',
            items: [
              { label: 'Comments', value: <Num value={analytics.totalComments} />, hint: videosPeriod },
              { label: 'Views per subscriber', value: channel.viewsPerSubscriber, hint: 'All-time views divided by subscribers' },
            ],
          },
        ]}
      />

      <Section title="Best performing videos" description="The top video for views, likes, comments and engagement rate">
        <BestVideos analytics={analytics} />
      </Section>
    </>
  );
}
