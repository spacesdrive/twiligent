import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Add } from '@/components/icons';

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
import { EmptyState, ErrorState } from '@/components/StateViews';
import { VIEW_TIERS, pageSlice, resultCountLabel } from '@/lib/library';
import { fmtNum } from '../../../utils/formatters';
import { useChannelVideos } from '../videos/useChannelVideos';
import { useLibraryParams } from '../useLibraryParams';
import { shareLabel, videoInsightsOf, videoStatsOf } from '../videos/videoLibrary.ts';
import ShortsFilters from './ShortsFilters';
import ShortsGrid from './ShortsGrid';
import { SHORTS_SORT_OPTIONS, filterAndSortShorts, shortsDescription, shortsOf, shortsSortOf, shortsTitle } from './shortsLibrary.ts';

const ITEMS_PER_PAGE = 24;
const RESULTS_ID = 'shorts-results';

const DEFAULTS = { q: '', channel: 'all', views: 'all', sort: 'viewCount' };

const FIGURE_LABELS = ['Views', 'Average views', 'Likes', 'Comments'];

export default function ShortsExplorer() {
  const { videos, channels, channelCount, failures, fetchedAt, loading, refreshing, refresh } = useChannelVideos();
  const { values, page, update, clear, setPage } = useLibraryParams(DEFAULTS);

  const shorts = useMemo(() => shortsOf(videos), [videos]);
  const filtered = useMemo(
    () => filterAndSortShorts(shorts, { channelFilter: values.channel, search: values.q, tier: values.views, sortField: shortsSortOf(values.sort) }),
    [shorts, values.channel, values.q, values.views, values.sort],
  );
  const paged = pageSlice(filtered, page, ITEMS_PER_PAGE);
  const stats = useMemo(() => videoStatsOf(filtered), [filtered]);
  const insights = useMemo(() => videoInsightsOf(filtered), [filtered]);

  const clearFilters = () => clear(['q', 'channel', 'views']);
  const channelTitle = channels.find(channel => channel.id === values.channel)?.title;
  const tierLabel = VIEW_TIERS.find(tier => tier.value === values.views)?.label;
  const activeFilters = [
    values.q && { key: 'q', label: `"${values.q}"`, onRemove: () => update({ q: '' }) },
    values.channel !== 'all' && channelTitle && { key: 'channel', label: channelTitle, onRemove: () => update({ channel: 'all' }) },
    values.views !== 'all' && tierLabel && { key: 'views', label: tierLabel, onRemove: () => update({ views: 'all' }) },
  ].filter(Boolean) as { key: string; label: string; onRemove: () => void }[];

  const allFailed = channelCount > 0 && failures.length >= channelCount && videos.length === 0;
  const refreshButton = <RefreshButton refreshing={refreshing} onRefresh={refresh} disabled={loading || channelCount === 0} />;
  const meaning = (
    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span>{shortsDescription(loading, shorts.length, channels.length)}</span>
      {!loading && fetchedAt && <DataFreshness fetchedAt={fetchedAt} qualifier={channels.length > 1 ? 'oldest channel' : undefined} />}
    </span>
  );

  const figures: Figure[] = [
    {
      label: 'Views',
      value: <Num value={stats.views} />,
      context: 'all time',
      info: 'Views of the matching Shorts since each was published.',
    },
    {
      label: 'Average views',
      value: stats.total ? <Num value={stats.avgViews} /> : null,
      context: insights.medianViews !== null ? `median ${fmtNum(insights.medianViews)}` : undefined,
      info: 'Views per matching Short. The median is the middle Short, so one hit does not lift it.',
    },
    {
      label: 'Likes',
      value: <Num value={stats.likes} />,
      context: insights.likeRate !== null ? `${shareLabel(insights.likeRate, stats.likes)} of views` : undefined,
      info: 'Likes on the matching Shorts, and how many that is for every 100 views.',
    },
    {
      label: 'Comments',
      value: <Num value={stats.comments} />,
      context: insights.commentsPerThousandViews !== null ? `${insights.commentsPerThousandViews} per 1K views` : undefined,
      info: 'Comments on the matching Shorts, and how many that is for every 1,000 views.',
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
          <PageHeader title="Shorts" description={meaning} />
          <FigureStrip loading figures={FIGURE_LABELS.map(label => ({ label, value: null }))} />
          <Section title="All Shorts" description="Loading">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
              {Array.from({ length: 12 }).map((_, i) => <Skeleton key={i} className="aspect-[9/16] rounded-card" />)}
            </div>
          </Section>
        </div>
      </>
    );
  }

  if (channelCount === 0) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Shorts" description="Rank the Shorts of every channel you add by views, likes and comments." />
        <SurfaceBox>
          <EmptyState
            sample
            icon={<Scissors />}
            title="No YouTube channels yet"
            description="Add a channel and its Shorts appear here, ranked by views."
            action={<Button render={<Link to="/accounts?add=1" />}><Add data-icon="inline-start" aria-hidden="true" />Add a channel</Button>}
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
          <PageHeader title="Shorts" description={meaning} />
          <SurfaceBox>
            <ErrorState
              title="Your Shorts could not load"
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
        <ShortsFilters
          channels={channels}
          sortOptions={SHORTS_SORT_OPTIONS}
          search={values.q}
          onSearchChange={value => update({ q: value }, { replace: true })}
          channelFilter={values.channel}
          onChannelChange={value => update({ channel: value })}
          sortField={shortsSortOf(values.sort)}
          onSortChange={value => update({ sort: value })}
          tier={values.views}
          onTierChange={value => update({ views: value })}
        />
      </FilterBar>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <PageHeader title={shorts.length === 0 ? 'No Shorts yet' : shortsTitle(stats.total, stats.views, insights.topShare)} description={meaning} />
          <FailedSourcesAlert failures={failures} total={channelCount} noun="channels" onRetry={refresh} retrying={refreshing} />
          {shorts.length > 0 && <FigureStrip figures={figures} aria-busy={refreshing} />}
        </div>

        <Section
          title="All Shorts"
          description={<ActiveFilters countLabel={resultCountLabel(filtered.length, shorts.length, 'Shorts')} filters={activeFilters} onClearAll={clearFilters} />}
        >
          <div id={RESULTS_ID} tabIndex={-1} className="flex flex-col gap-3 outline-none" aria-busy={refreshing}>
            {shorts.length === 0 ? (
              <SurfaceBox>
                <EmptyState
                  compact
                  icon={<Scissors />}
                  title="No Shorts yet"
                  description="Videos of 60 seconds or less appear here once your channels publish them."
                />
              </SurfaceBox>
            ) : filtered.length === 0 ? (
              <SurfaceBox><NoResults noun="Shorts" query={values.q} onClear={clearFilters} /></SurfaceBox>
            ) : (
              <ShortsGrid shorts={paged.items} />
            )}
            <Pager
              page={paged.page}
              pageCount={paged.pageCount}
              onPageChange={setPage}
              total={filtered.length}
              shown={paged.items.length}
              pageSize={ITEMS_PER_PAGE}
              noun="Shorts"
              resultsId={RESULTS_ID}
            />
          </div>
        </Section>
      </div>
    </>
  );
}
