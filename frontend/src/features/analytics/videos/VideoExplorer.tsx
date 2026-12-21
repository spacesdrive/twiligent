import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PlaySquare, Add } from '@/components/icons';

import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import PageHeader from '@/components/PageHeader';
import FigureStrip from '@/components/FigureStrip';
import type { Figure } from '@/components/FigureStrip';
import FilterBar from '@/components/FilterBar';
import Section from '@/components/Section';
import Num from '@/components/Num';
import SurfaceBox from '@/components/SurfaceBox';
import Pager from '@/components/Pager';
import RefreshButton from '@/components/RefreshButton';
import DataFreshness from '@/components/DataFreshness';
import ActiveFilters from '@/components/ActiveFilters';
import NoResults from '@/components/NoResults';
import FailedSourcesAlert from '@/components/FailedSourcesAlert';
import StackedBars from '@/components/StackedBars';
import { EmptyState, ErrorState } from '@/components/StateViews';
import { VIEW_TIERS, pageSlice, resultCountLabel } from '@/lib/library';
import { fmtNum } from '../../../utils/formatters';
import { SERIES } from '@/lib/chart';
import { useChannelVideos } from './useChannelVideos';
import { useLibraryParams } from '../useLibraryParams';
import {
  VIDEO_SORT_OPTIONS,
  filterAndSortVideos,
  nextSort,
  shareLabel,
  sortFromKey,
  sortKeyOf,
  videoInsightsOf,
  videoStatsOf,
  videosDescription,
  videosTitle,
} from './videoLibrary.ts';
import type { VideoSortField } from './videoLibrary.ts';
import VideoFilters from './VideoFilters';
import VideoListTable from './VideoListTable';
import VideoGrid from './VideoGrid';
import type { LayoutMode } from './LayoutToggle';
import { uploadsByPeriod } from './uploadsChart.ts';

const ITEMS_PER_PAGE = 25;
const RESULTS_ID = 'video-results';

// a year by month and a quarter by week show the publishing rhythm without crowding the bars
const UPLOAD_MONTHS = 12;
const UPLOAD_WEEKS = 13;
// both kinds are YouTube, so they share its blue family and leave the other hues to the other platforms
const UPLOAD_SERIES = [
  { label: 'Videos', color: SERIES.primary },
  { label: 'Shorts', color: SERIES.deep },
];

const DEFAULTS = { q: '', channel: 'all', views: 'all', sort: 'viewCount:desc', view: 'table' };

const FIGURE_LABELS = ['Views', 'Average views', 'Likes', 'Comments'];

export default function VideoExplorer() {
  const { videos, channels, channelCount, failures, fetchedAt, loading, refreshing, refresh } = useChannelVideos();
  const { values, page, update, clear, setPage } = useLibraryParams(DEFAULTS);
  const sort = sortFromKey(values.sort);
  const viewMode: LayoutMode = values.view === 'grid' ? 'grid' : 'table';

  const filtered = useMemo(
    () =>
      filterAndSortVideos(videos, {
        channelFilter: values.channel,
        search: values.q,
        tier: values.views,
        sort: sortFromKey(values.sort),
      }),
    [videos, values.channel, values.q, values.views, values.sort],
  );
  const paged = pageSlice(filtered, page, ITEMS_PER_PAGE);
  const stats = useMemo(() => videoStatsOf(filtered), [filtered]);
  const insights = useMemo(() => videoInsightsOf(filtered), [filtered]);
  // the rhythm follows the channel filter only; a search or a view tier would hide uploads, not explain them
  const uploadViews = useMemo(() => {
    const channelVideos =
      values.channel === 'all' ? videos : videos.filter(video => video.channelId === values.channel);
    return [
      { id: 'month', label: 'Month', points: uploadsByPeriod(channelVideos, 'month', UPLOAD_MONTHS) },
      { id: 'week', label: 'Week', points: uploadsByPeriod(channelVideos, 'week', UPLOAD_WEEKS) },
    ];
  }, [videos, values.channel]);

  const handleSort = (field: VideoSortField) => update({ sort: sortKeyOf(nextSort(sort, field)) });
  const clearFilters = () => clear(['q', 'channel', 'views']);
  const channelTitle = channels.find(channel => channel.id === values.channel)?.title;
  const tierLabel = VIEW_TIERS.find(tier => tier.value === values.views)?.label;
  const activeFilters = [
    values.q && { key: 'q', label: `"${values.q}"`, onRemove: () => update({ q: '' }) },
    values.channel !== 'all' &&
      channelTitle && { key: 'channel', label: channelTitle, onRemove: () => update({ channel: 'all' }) },
    values.views !== 'all' && tierLabel && { key: 'views', label: tierLabel, onRemove: () => update({ views: 'all' }) },
  ].filter(Boolean) as { key: string; label: string; onRemove: () => void }[];

  const allFailed = channelCount > 0 && failures.length >= channelCount && videos.length === 0;
  const refreshButton = (
    <RefreshButton refreshing={refreshing} onRefresh={refresh} disabled={loading || channelCount === 0} />
  );
  const meaning = (
    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span>{videosDescription(loading, videos.length, channels.length)}</span>
      {!loading && fetchedAt && (
        <DataFreshness fetchedAt={fetchedAt} qualifier={channels.length > 1 ? 'oldest channel' : undefined} />
      )}
    </span>
  );

  const figures: Figure[] = [
    {
      label: 'Views',
      value: <Num value={stats.views} />,
      context: 'all time',
      info: 'Views of the matching videos since each was published.',
    },
    {
      label: 'Average views',
      value: stats.total ? <Num value={stats.avgViews} /> : null,
      context: insights.medianViews !== null ? `median ${fmtNum(insights.medianViews)}` : undefined,
      info: 'Views per matching video. The median is the middle video, so one hit does not lift it.',
    },
    {
      label: 'Likes',
      value: <Num value={stats.likes} />,
      context: insights.likeRate !== null ? `${shareLabel(insights.likeRate, stats.likes)} of views` : undefined,
      info: 'Likes on the matching videos, and how many that is for every 100 views.',
    },
    {
      label: 'Comments',
      value: <Num value={stats.comments} />,
      context:
        insights.commentsPerThousandViews !== null ? `${insights.commentsPerThousandViews} per 1K views` : undefined,
      info: 'Comments on the matching videos, and how many that is for every 1,000 views.',
    },
  ];

  if (loading) {
    return (
      <>
        <FilterBar actions={refreshButton}>
          <Skeleton className="h-(--control-h-lg) w-full lg:w-60" />
          <Skeleton className="h-(--control-h) w-40" />
          <Skeleton className="h-(--control-h) w-32" />
        </FilterBar>
        <div className="flex flex-col gap-6">
          <PageHeader title="Videos" description={meaning} />
          <FigureStrip loading figures={FIGURE_LABELS.map(label => ({ label, value: null }))} />
          <Section title="Uploads" description="Videos and Shorts published, newest on the right">
            <Skeleton className="h-60 rounded-card" />
          </Section>
          <Section title="All videos" description="Loading">
            <Skeleton className="h-96 rounded-card" />
          </Section>
        </div>
      </>
    );
  }

  if (channelCount === 0) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Videos" description="Compare the videos of every channel you add, side by side." />
        <SurfaceBox>
          <EmptyState
            sample
            icon={<PlaySquare />}
            title="No YouTube channels yet"
            description="Add a channel to browse and compare its videos here."
            action={
              <Button render={<Link to="/accounts?add=1" />}>
                <Add data-icon="inline-start" aria-hidden="true" />
                Add a channel
              </Button>
            }
          />
        </SurfaceBox>
      </div>
    );
  }

  if (allFailed) {
    return (
      <>
        <FilterBar actions={refreshButton}>{null}</FilterBar>
        <div className="flex flex-col gap-6">
          <PageHeader title="Videos" description={meaning} />
          <SurfaceBox>
            <ErrorState
              title="Your videos could not load"
              description="YouTube did not answer for any of your channels. Try again in a minute."
              onRetry={refresh}
            />
          </SurfaceBox>
        </div>
      </>
    );
  }

  return (
    <>
      <FilterBar actions={refreshButton}>
        <VideoFilters
          channels={channels}
          search={values.q}
          onSearchChange={value => update({ q: value }, { replace: true })}
          channelFilter={values.channel}
          onChannelChange={value => update({ channel: value })}
          sortOptions={VIDEO_SORT_OPTIONS}
          sortKey={sortKeyOf(sort)}
          onSortChange={value => update({ sort: value })}
          viewMode={viewMode}
          onViewModeChange={value => update({ view: value, page: String(page) })}
          tier={values.views}
          onTierChange={value => update({ views: value })}
        />
      </FilterBar>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <PageHeader title={videosTitle(stats.total, stats.views, insights.topShare)} description={meaning} />
          <FailedSourcesAlert
            failures={failures}
            total={channelCount}
            noun="channels"
            onRetry={refresh}
            retrying={refreshing}
          />
          <FigureStrip figures={figures} aria-busy={refreshing} />
        </div>

        <StackedBars
          asSection
          title="Uploads"
          subtitle={`Videos and Shorts published${channelTitle ? ` on ${channelTitle}` : ''}, newest on the right`}
          unit="uploads"
          series={UPLOAD_SERIES}
          views={uploadViews}
        />

        <Section
          title="All videos"
          description={
            <ActiveFilters
              countLabel={resultCountLabel(filtered.length, videos.length, 'videos')}
              filters={activeFilters}
              onClearAll={clearFilters}
            />
          }
        >
          <div id={RESULTS_ID} tabIndex={-1} className="flex flex-col gap-3 outline-none" aria-busy={refreshing}>
            {filtered.length === 0 ? (
              <SurfaceBox>
                <NoResults noun="videos" query={values.q} onClear={clearFilters} />
              </SurfaceBox>
            ) : viewMode === 'table' ? (
              <VideoListTable paged={paged} sort={sort} onSort={handleSort} showChannel={channels.length > 1} />
            ) : (
              <VideoGrid items={paged.items} showChannel={channels.length > 1} />
            )}
            <Pager
              page={paged.page}
              pageCount={paged.pageCount}
              onPageChange={setPage}
              total={filtered.length}
              shown={paged.items.length}
              pageSize={ITEMS_PER_PAGE}
              noun="videos"
              resultsId={RESULTS_ID}
            />
          </div>
        </Section>
      </div>
    </>
  );
}
