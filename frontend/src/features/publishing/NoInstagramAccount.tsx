import { Link } from 'react-router-dom';
import { Add } from '@/components/icons';

import { Button } from '@/components/ui/button';
import PageHeader from '@/components/PageHeader';
import SurfaceBox from '@/components/SurfaceBox';
import { EmptyState } from '@/components/StateViews';
import { InstagramIcon } from '@/components/brand/platform-icons';

export default function NoInstagramAccount() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Instagram publishing" description="Post and schedule photos, Reels and Stories to Instagram." />
      <SurfaceBox>
        <EmptyState
          icon={<InstagramIcon />}
          title="Connect an Instagram account to publish"
          description="Publishing works with Instagram Business and Creator accounts. YouTube publishing is not available yet."
          action={<Button render={<Link to="/accounts?add=1" />}><Add data-icon="inline-start" />Add account</Button>}
        />
      </SurfaceBox>
    </div>
  );
}
