import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/PageHeader';
import FigureStrip from '@/components/FigureStrip';
import type { Figure } from '@/components/FigureStrip';
import Section from '@/components/Section';
import { Skeleton } from '@/components/ui/skeleton';
import Num from '@/components/Num';
import SurfaceBox from '@/components/SurfaceBox';
import { EmptyState, ErrorState } from '@/components/StateViews';
import { METRIC_ICONS } from '@/lib/metricIcons';
import { useDocumentTitle } from '@/hooks/use-document-title';
import { api } from '../../../services/api';
import CategoryYouTubeSection from './CategoryYouTubeSection';
import { fmtNum } from '../../../utils/formatters';
import { categoryDescription, categoryTitle, shortsSubtitle, topViewShare, youtubeStatsOf } from './trackedCategoryStats.ts';
import type { TrackedContentItem } from '@shared/types/domain.ts';

const BACK_LINK = { to: '/tracked-content', label: 'Tracked content' };

const { category: Category } = METRIC_ICONS;

const FIGURE_LABELS = ['Videos', 'Views', 'Likes', 'Comments'];

export default function TrackedCategory() {
  const { name } = useParams();
  const categoryName = decodeURIComponent(name || '');
  useDocumentTitle(categoryName ? `${categoryName} category` : null);

  const [items, setItems] = useState<TrackedContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getTrackedContent();
      setItems((Array.isArray(data) ? data : []).filter(item => item.category === categoryName));
      setError(null);
    } catch (err) {
      setError(`Couldn't load this category. ${(err as Error).message}`);
    } finally {
      setLoading(false);
    }
  }, [categoryName]);

  useEffect(() => { load(); }, [load]);

  const stats = useMemo(() => youtubeStatsOf(items), [items]);
  const topShare = useMemo(() => topViewShare(items), [items]);

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <PageHeader back={BACK_LINK} eyebrow="Category" title={categoryName} description="Loading" />
          <FigureStrip loading figures={FIGURE_LABELS.map(label => ({ label, value: null }))} />
        </div>
        <Section title="Video views" description="Loading"><Skeleton className="h-72 rounded-card" /></Section>
        <Section title="All videos in this category" description="Loading"><Skeleton className="h-72 rounded-card" /></Section>
      </div>
    );
  }

  const figures: Figure[] = [
    { label: 'Videos', value: <Num value={stats.count} />, context: shortsSubtitle(stats), info: 'Tracked YouTube videos in this category.' },
    { label: 'Views', value: <Num value={stats.views} />, context: `${fmtNum(stats.avgViews)} per video on average`, info: 'Views of the videos in this category, as YouTube last reported them.' },
    { label: 'Likes', value: <Num value={stats.likes} />, context: `${stats.likeRatio}% of views`, info: 'Likes on the videos in this category, and how many that is for every 100 views.' },
    { label: 'Comments', value: <Num value={stats.comments} />, context: `${fmtNum(stats.avgComments)} per video on average`, info: 'Comments on the videos in this category.' },
  ];

  if (error) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader back={BACK_LINK} eyebrow="Category" title={categoryName} />
        <SurfaceBox><ErrorState title="This category could not load" description={error} onRetry={load} /></SurfaceBox>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader back={BACK_LINK} eyebrow="Category" title={categoryName} description="No items in this category" />
        <SurfaceBox>
          <EmptyState
            sample
            icon={<Category />}
            title={`Nothing tracked in ${categoryName}`}
            description="Assign this category to a YouTube video in Tracked content and its analytics appear here."
            action={<Button size="sm" render={<Link to="/tracked-content" />}>Open tracked content</Button>}
          />
        </SurfaceBox>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <PageHeader
          back={BACK_LINK}
          eyebrow="Category"
          title={categoryTitle(categoryName, stats.count, stats.views, topShare)}
          description={categoryDescription(stats)}
          actions={<Button variant="outline" render={<Link to="/tracked-content" />}>Manage content</Button>}
        />
        <FigureStrip figures={figures} />
      </div>
      <CategoryYouTubeSection items={items} />
    </div>
  );
}
