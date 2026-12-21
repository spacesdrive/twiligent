import React, { useMemo } from 'react';
import { Bookmark, Add } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import PageHeader from '@/components/PageHeader';
import FigureStrip from '@/components/FigureStrip';
import FilterBar from '@/components/FilterBar';
import Section from '@/components/Section';
import SurfaceBox from '@/components/SurfaceBox';
import ActiveFilters from '@/components/ActiveFilters';
import NoResults from '@/components/NoResults';
import { EmptyState, ErrorState } from '@/components/StateViews';
import { resultCountLabel } from '@/lib/library';
import { useAppContext } from '../../../context/AppContext';
import AddTrackedDialog from './AddTrackedDialog';
import BulkCategoryBar from './BulkCategoryBar';
import EditTrackedDialog from './EditTrackedDialog';
import TrackedFilters from './TrackedFilters';
import { TRACKED_FIGURE_LABELS, trackedFigures } from './TrackedMetrics';
import { topViewShare, trackedTitle, youtubeStatsOf } from './trackedCategoryStats.ts';
import TrackedTable from './TrackedTable';
import { typeChipsOf } from './trackedList.ts';
import { useAddTracked } from './useAddTracked';
import { useBulkCategory } from './useBulkCategory';
import { useTrackedDelete } from './useTrackedDelete';
import { useTrackedEditor } from './useTrackedEditor';
import { useTrackedFilters } from './useTrackedFilters';
import { useTrackedItems } from './useTrackedItems';
import { useTrackedSelection } from './useTrackedSelection';

const RESULTS_ID = 'tracked-results';

export default function TrackedContent() {
  const { showToast } = useAppContext();
  const tracked = useTrackedItems(showToast);
  const { setItems, replaceItem } = tracked;
  const filters = useTrackedFilters(tracked.items);
  const selection = useTrackedSelection(filters.filtered);
  const bulk = useBulkCategory({ selection, setItems, showToast });
  const removal = useTrackedDelete({ setItems, dropSelection: selection.drop, showToast });
  const add = useAddTracked({ setItems, showToast });
  const editor = useTrackedEditor({ replaceItem, showToast });
  const isEmpty = !tracked.loading && !tracked.error && tracked.items.length === 0;

  const typeLabel = typeChipsOf(filters.stats).find(chip => chip.value === filters.typeFilter && chip.value !== 'all')?.label;
  const activeFilters = [
    filters.query && { key: 'q', label: `"${filters.query}"`, onRemove: () => filters.setQuery('') },
    typeLabel && { key: 'type', label: typeLabel, onRemove: () => filters.setTypeFilter('all') },
    filters.categoryFilter !== 'all' && { key: 'category', label: filters.categoryFilter, onRemove: () => filters.setCategoryFilter('all') },
  ].filter(Boolean) as { key: string; label: string; onRemove: () => void }[];

  const allStats = useMemo(() => youtubeStatsOf(tracked.items), [tracked.items]);
  const shownStats = useMemo(() => youtubeStatsOf(filters.filtered), [filters.filtered]);
  const topShare = useMemo(() => topViewShare(filters.filtered), [filters.filtered]);
  const description = 'YouTube videos you follow, with their views, likes and comments.';

  // the empty state carries the one primary action, so the filter bar does not repeat it
  const trackButton = !isEmpty && (
    <Button onClick={() => add.setOpen(true)}>
      <Add data-icon="inline-start" aria-hidden="true" />
      Track content
    </Button>
  );

  let content: React.ReactNode;
  if (tracked.loading) {
    content = (
      <>
        <FilterBar actions={trackButton}>
          <Skeleton className="h-(--control-h-lg) w-full lg:w-64" />
          <Skeleton className="h-(--control-h) w-36" />
          <Skeleton className="h-(--control-h) w-32" />
        </FilterBar>
        <div className="flex flex-col gap-6">
          <PageHeader title="Tracked content" description={description} />
          <FigureStrip loading figures={TRACKED_FIGURE_LABELS.map(label => ({ label, value: null }))} />
          <Section title="All tracked videos" description="Loading">
            <Skeleton className="h-72 rounded-card" />
          </Section>
        </div>
      </>
    );
  } else if (tracked.error) {
    content = (
      <div className="flex flex-col gap-6">
        <PageHeader title="Tracked content" description={description} />
        <SurfaceBox>
          <ErrorState title="Tracked content could not load" description={tracked.error} onRetry={tracked.retry} />
        </SurfaceBox>
      </div>
    );
  } else if (isEmpty) {
    content = (
      <div className="flex flex-col gap-6">
        <PageHeader title="Tracked content" description={description} />
        <SurfaceBox>
          <EmptyState
            sample
            icon={<Bookmark />}
            title="Nothing tracked yet"
            description="Paste a YouTube video or Shorts link to follow its views, likes and comments."
            action={<Button onClick={() => add.setOpen(true)}><Add data-icon="inline-start" aria-hidden="true" />Track content</Button>}
          />
        </SurfaceBox>
      </div>
    );
  } else {
    content = (
      <>
        <FilterBar actions={trackButton}>
          <TrackedFilters filters={filters} />
        </FilterBar>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <PageHeader title={trackedTitle(filters.filtered.length, shownStats.views, topShare)} description={description} />
            <FigureStrip figures={trackedFigures(filters.stats, allStats)} />
          </div>
          <Section
            title="All tracked videos"
            description={<ActiveFilters countLabel={resultCountLabel(filters.filtered.length, tracked.items.length, 'videos')} filters={activeFilters} onClearAll={filters.clearFilters} />}
          >
            <div className="flex flex-col gap-3">
              {selection.someSelected && <BulkCategoryBar selectedCount={selection.selected.size} bulk={bulk} onClear={selection.clear} />}
              <div id={RESULTS_ID} tabIndex={-1} className="outline-none">
                {filters.filtered.length === 0 ? (
                  <SurfaceBox><NoResults noun="videos" query={filters.query} onClear={filters.clearFilters} /></SurfaceBox>
                ) : (
                  <TrackedTable
                    filtered={filters.filtered}
                    selection={selection}
                    refreshingIds={tracked.refreshingIds}
                    onRefresh={tracked.handleRefresh}
                    onEdit={editor.openEdit}
                    onDelete={removal.remove}
                  />
                )}
              </div>
            </div>
          </Section>
        </div>
      </>
    );
  }

  return (
    <>
      {content}
      <AddTrackedDialog add={add} categories={filters.categories} />
      <EditTrackedDialog editor={editor} categories={filters.categories} />
    </>
  );
}
