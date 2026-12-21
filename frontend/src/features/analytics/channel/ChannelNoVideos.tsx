import FigureStrip from '@/components/FigureStrip';
import Num from '@/components/Num';
import SurfaceBox from '@/components/SurfaceBox';
import { EmptyState } from '@/components/StateViews';
import { METRIC_ICONS } from '@/lib/metricIcons';
import type { ChannelDetails } from './channelChartData.ts';

const { audience: Audience, views: Views, videos: Videos } = METRIC_ICONS;

export interface ChannelNoVideosProps {
  channel: ChannelDetails;
}

export default function ChannelNoVideos({ channel }: ChannelNoVideosProps) {
  return (
    <>
      <FigureStrip
        figures={[
          { label: 'Subscribers', value: <Num value={channel.subscriberCount} />, context: 'now' },
          { label: 'Views', value: <Num value={channel.viewCount} />, context: 'all time' },
          { label: 'Videos', value: <Num value={channel.videoCount} />, context: 'public uploads' },
        ]}
      />
      <SurfaceBox>
        <EmptyState
          icon={<Videos />}
          title="No public videos yet"
          description="Video analytics start with this channel's first public upload. After publishing, choose Refresh."
        />
      </SurfaceBox>
    </>
  );
}
