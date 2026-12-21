import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/PageHeader';
import DataFreshness from '@/components/DataFreshness';
import { AccountAvatar } from '@/components/platform';
import type { PageHeaderBack } from '@/components/PageHeader';
import type { AppAccount } from '../../../utils/formatters';
import { channelMeta, channelTitle } from './channelChartData.ts';
import type { ChannelDetails } from './channelChartData.ts';
import type { VideoAnalytics } from '@shared/types/youtube.ts';

export interface ChannelHeaderProps {
  account: AppAccount | undefined;
  channel: ChannelDetails;
  analytics: VideoAnalytics;
  back: PageHeaderBack;
  fetchedAt: string | null;
}

// the title states the finding; the channel's name sits above it as the small line
export default function ChannelHeader({ account, channel, analytics, back, fetchedAt }: ChannelHeaderProps) {
  return (
    <PageHeader
      back={back}
      media={<AccountAvatar account={{ ...account, thumbnail: channel.thumbnails?.high || channel.thumbnails?.medium || account?.thumbnail }} size="xl" showPlatform decorative />}
      eyebrow={channel.title}
      title={channelTitle(analytics)}
      description={
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {channelMeta(channel).map(item => <Badge key={item} variant="outline">{item}</Badge>)}
          <DataFreshness fetchedAt={fetchedAt} />
        </span>
      }
    />
  );
}
