import { useParams } from 'react-router-dom';
import { UserRemove } from '@/components/icons';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertAction, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/PageHeader';
import FilterBar from '@/components/FilterBar';
import FigureStrip from '@/components/FigureStrip';
import RefreshButton from '@/components/RefreshButton';
import SurfaceBox from '@/components/SurfaceBox';
import { EmptyState, ErrorState } from '@/components/StateViews';
import { useAppContext } from '../../../context/AppContext';
import { useAccountAnalytics } from '../../../hooks/use-account-analytics';
import { useDocumentTitle } from '@/hooks/use-document-title';
import { accountName } from '@/lib/accounts';
import { api } from '../../../services/api';
import { instagramChartsOf, instagramTitle } from './instagramAnalyticsData.ts';
import type { InstagramAnalytics as InstagramAnalyticsData } from '@shared/types/instagram.ts';
import InstagramHeader from './InstagramHeader';
import InstagramMetrics from './InstagramMetrics';
import InstagramInsightChips from './InstagramInsightChips';
import InstagramEngagementCharts from './InstagramEngagementCharts';
import InstagramPostCharts from './InstagramPostCharts';
import InstagramHashtags from './InstagramHashtags';
import InstagramRecentGrid from './InstagramRecentGrid';
import InstagramTopPostsTable from './InstagramTopPostsTable';
import InstagramTypeSummaryTable from './InstagramTypeSummaryTable';

const BACK = { to: '/', label: 'Overview' };

const FIGURE_LABELS = ['Followers', 'Views', 'Likes', 'Comments', 'Engagement rate'];

export default function InstagramAnalytics() {
  const { id } = useParams();
  const { accounts } = useAppContext();
  const account = accounts.find(item => item.id === id);
  const { initialLoading, error, profile, analytics, fetchedAt, refreshing, handleRefresh, retry } = useAccountAnalytics(
    account, api.getIGAnalytics, 'Instagram', { live: true },
  );
  useDocumentTitle(account ? accountName(account) : null);

  if (!account) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Instagram account" back={BACK} />
        <SurfaceBox>
          <EmptyState icon={<UserRemove />} title="Account not found" description="It may have been removed. Choose another account from the sidebar." />
        </SurfaceBox>
      </div>
    );
  }

  const refreshButton = <RefreshButton refreshing={refreshing} onRefresh={handleRefresh} disabled={initialLoading} />;

  if (initialLoading) {
    return (
      <>
        <FilterBar actions={refreshButton}>{null}</FilterBar>
        <div className="flex flex-col gap-6">
          <PageHeader title={accountName(account) || 'Instagram account'} back={BACK} />
          <FigureStrip loading figures={FIGURE_LABELS.map(label => ({ label, value: null }))} />
          <Skeleton className="h-72 rounded-card" />
          <Skeleton className="h-72 rounded-card" />
        </div>
      </>
    );
  }

  const profileData = profile || account;

  if (!analytics) {
    return (
      <>
        <FilterBar actions={refreshButton}>{null}</FilterBar>
        <div className="flex flex-col gap-6">
          <InstagramHeader account={account} profile={profileData} back={BACK} fetchedAt={null} />
          <SurfaceBox>
            <ErrorState title="Instagram analytics could not load" description={error ?? undefined} onRetry={retry} />
          </SurfaceBox>
        </div>
      </>
    );
  }

  const analyticsData: Partial<InstagramAnalyticsData> = analytics;
  const charts = instagramChartsOf(analyticsData);
  const hashtags = analyticsData.hashtagAnalysis || [];
  const topPosts = analyticsData.topPosts || [];

  return (
    <>
      <FilterBar actions={refreshButton}>{null}</FilterBar>

      <div className="flex flex-col gap-6" aria-busy={refreshing}>
        <div className="flex flex-col gap-4">
          <InstagramHeader account={account} profile={profileData} back={BACK} title={instagramTitle(analyticsData)} fetchedAt={fetchedAt} />
          {error && (
            <Alert variant="destructive" role="alert">
              <AlertDescription>{error} The numbers below are from the last successful load.</AlertDescription>
              <AlertAction><Button size="xs" variant="outline" onClick={retry}>Try again</Button></AlertAction>
            </Alert>
          )}
          <InstagramMetrics profile={profileData} analytics={analyticsData} />
        </div>
        <InstagramInsightChips analytics={analyticsData} />
        <InstagramEngagementCharts charts={charts} />
        <InstagramPostCharts charts={charts} />

        {hashtags.length > 0 && <InstagramHashtags hashtags={hashtags} />}

        <InstagramRecentGrid posts={analyticsData.recentMedia || []} fetchedPosts={analyticsData.fetchedPosts} />

        {topPosts.length > 0 && <InstagramTopPostsTable posts={topPosts} />}

        {charts.typeRows.length > 0 && <InstagramTypeSummaryTable rows={charts.typeRows} />}
      </div>
    </>
  );
}
