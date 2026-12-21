import PageHeader from '@/components/PageHeader';
import DataFreshness from '@/components/DataFreshness';
import { AccountAvatar } from '@/components/platform';
import type { PageHeaderBack } from '@/components/PageHeader';
import type { AppAccount } from '../../../utils/formatters';
import type { InstagramProfileFields } from './instagramAnalyticsData.ts';

export interface InstagramHeaderProps {
  account: AppAccount;
  profile: InstagramProfileFields;
  back: PageHeaderBack;
  // the finding; without analytics the account's name is the title
  title?: string;
  fetchedAt: string | null;
}

export default function InstagramHeader({ account, profile, back, title, fetchedAt }: InstagramHeaderProps) {
  const name = profile.name || profile.username;
  return (
    <PageHeader
      back={back}
      media={<AccountAvatar account={{ ...account, profilePictureUrl: profile.profilePictureUrl || account.profilePictureUrl }} size="xl" showPlatform decorative />}
      eyebrow={title ? name : undefined}
      title={title || name}
      description={
        <span className="flex flex-col gap-1">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>@{profile.username}</span>
            <DataFreshness fetchedAt={fetchedAt} />
          </span>
          {profile.biography && <span className="line-clamp-2 max-w-prose text-small text-ink-faint" title={profile.biography}>{profile.biography}</span>}
        </span>
      }
    />
  );
}
