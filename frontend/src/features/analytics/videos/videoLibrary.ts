import { VIEW_TIERS, filterByTier, matchesText, engagementPercent, parseIsoDuration } from '../../../lib/library.ts';
import { fmtNum } from '../../../utils/formatters.ts';
import type { YouTubeVideo } from '../../../../../shared/types/youtube.ts';

// the fields mergeChannelVideos reads from each fulfilled GET /api/accounts/:id/videos
export interface ChannelVideosResult {
  videos: YouTubeVideo[];
  fetchedAt?: string;
}

export interface VideoChannelAccount {
  id: string;
  title?: string | null;
}

export interface LibraryChannel<A extends VideoChannelAccount = VideoChannelAccount> {
  id: string;
  title: string;
  account: A;
}

// a video in the library pages, tagged with its channel
export interface LibraryVideo extends YouTubeVideo {
  thumbnail: string;
  channelId: string;
  engagementRate: string;
  durationSeconds: number;
}

export type VideoSortField = 'title' | 'viewCount' | 'likeCount' | 'commentCount' | 'engagementRate' | 'durationSeconds' | 'publishedAt';

export type SortOrder = 'asc' | 'desc';

export interface VideoSort {
  field: VideoSortField;
  order: SortOrder;
}

export interface VideoQuery {
  channelFilter: string;
  search: string;
  tier: string;
  sort: VideoSort;
}

// failed channels are left out; each video gains its channel and derived fields
export function mergeChannelVideos<A extends VideoChannelAccount>(channelAccounts: A[], results: PromiseSettledResult<ChannelVideosResult>[]) {
  const videos: LibraryVideo[] = [];
  const channels: LibraryChannel<A>[] = [];
  results.forEach((result, i) => {
    if (result.status !== 'fulfilled') return;
    const acct = channelAccounts[i];
    const res = result.value;
    const channelTitle = acct.title || 'Unknown channel';
    channels.push({ id: acct.id, title: channelTitle, account: acct });
    for (const video of res.videos) {
      videos.push({
        ...video,
        thumbnail: video.thumbnails?.medium || video.thumbnails?.high || video.thumbnails?.default || '',
        channelTitle,
        channelId: acct.id,
        engagementRate: engagementPercent(video.viewCount, video.likeCount, video.commentCount),
        durationSeconds: parseIsoDuration(video.duration),
      });
    }
  });
  return { videos, channels };
}

export function watchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

// engagement rates are stored as two-decimal strings, so they are compared as numbers: "9.50" is below "12.34"
function compareField(a: LibraryVideo, b: LibraryVideo, field: VideoSortField): number {
  if (field === 'engagementRate') return Number.parseFloat(a.engagementRate) - Number.parseFloat(b.engagementRate);
  if (field === 'publishedAt') return (Date.parse(a.publishedAt) || 0) - (Date.parse(b.publishedAt) || 0);
  const aValue = a[field] ?? 0;
  const bValue = b[field] ?? 0;
  if (typeof aValue === 'string' && typeof bValue === 'string') return aValue.localeCompare(bValue);
  return Number(aValue) - Number(bValue);
}

export function filterAndSortVideos(videos: LibraryVideo[], { channelFilter, search, tier, sort }: VideoQuery): LibraryVideo[] {
  let result = channelFilter === 'all' ? videos : videos.filter(video => video.channelId === channelFilter);
  result = result.filter(video => matchesText([video.title, ...(video.tags || [])], search));
  result = filterByTier(result, VIEW_TIERS, tier, 'viewCount');
  const direction = sort.order === 'asc' ? 1 : -1;
  return [...result].sort((a, b) => compareField(a, b, sort.field) * direction);
}

export function videoStatsOf(videos: Pick<YouTubeVideo, 'viewCount' | 'likeCount' | 'commentCount'>[]) {
  const sum = (key: 'viewCount' | 'likeCount' | 'commentCount') => videos.reduce((total, video) => total + (video[key] || 0), 0);
  const views = sum('viewCount');
  return {
    total: videos.length,
    views,
    likes: sum('likeCount'),
    comments: sum('commentCount'),
    avgViews: videos.length ? Math.round(views / videos.length) : 0,
  };
}

// a new column starts descending; the same column flips direction
export function nextSort(previous: VideoSort, field: VideoSortField): VideoSort {
  if (previous.field !== field) return { field, order: 'desc' };
  return { field, order: previous.order === 'asc' ? 'desc' : 'asc' };
}

export function ariaSortOf(sort: VideoSort, field: VideoSortField): 'ascending' | 'descending' | undefined {
  if (sort.field !== field) return undefined;
  if (sort.order === 'asc') return 'ascending';
  return 'descending';
}

export const VIDEO_SORT_FIELDS: readonly VideoSortField[] = ['title', 'viewCount', 'likeCount', 'commentCount', 'engagementRate', 'durationSeconds', 'publishedAt'];

// the same sorts as the table headers, for the grid, which has no headers to click
export const VIDEO_SORT_OPTIONS: { value: string; label: string }[] = [
  { value: 'viewCount:desc', label: 'Most viewed' },
  { value: 'likeCount:desc', label: 'Most liked' },
  { value: 'commentCount:desc', label: 'Most comments' },
  { value: 'engagementRate:desc', label: 'Best engagement rate' },
  { value: 'publishedAt:desc', label: 'Newest first' },
  { value: 'publishedAt:asc', label: 'Oldest first' },
  { value: 'durationSeconds:desc', label: 'Longest first' },
  { value: 'title:asc', label: 'Title, A to Z' },
];

export function sortKeyOf(sort: VideoSort): string {
  return `${sort.field}:${sort.order}`;
}

// an unknown value from the address falls back to most viewed
export function sortFromKey(key: string): VideoSort {
  const [field, order] = key.split(':');
  const knownField = VIDEO_SORT_FIELDS.find(candidate => candidate === field);
  if (!knownField || (order !== 'asc' && order !== 'desc')) return { field: 'viewCount', order: 'desc' };
  return { field: knownField, order };
}

export function videosDescription(loading: boolean, videoCount: number, channelCount: number): string {
  if (loading) return 'Loading videos from your channels';
  return `${fmtNum(videoCount)} videos across ${channelCount} channel${channelCount === 1 ? '' : 's'}`;
}

// the title measures how much of the views the most viewed videos carry; ten is a page of a typical library
export const TOP_VIDEO_COUNT = 10;

export interface VideoInsights {
  medianViews: number | null;
  // percent of all views that the most viewed videos earn, or null when there is nothing to compare
  topShare: number | null;
  // likes as a percent of views, one decimal
  likeRate: number | null;
  commentsPerThousandViews: number | null;
}

function oneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}

// each figure gets a comparison, so a number is never shown alone; null when the data cannot support one
export function videoInsightsOf(videos: Pick<YouTubeVideo, 'viewCount' | 'likeCount' | 'commentCount'>[]): VideoInsights {
  const views = videos.map(video => video.viewCount || 0).sort((a, b) => b - a);
  const totalViews = views.reduce((total, value) => total + value, 0);
  const middle = Math.floor(views.length / 2);
  const medianViews = views.length === 0 ? null
    : views.length % 2 ? views[middle] : Math.round((views[middle - 1] + views[middle]) / 2);
  const topViews = views.slice(0, TOP_VIDEO_COUNT).reduce((total, value) => total + value, 0);
  const likes = videos.reduce((total, video) => total + (video.likeCount || 0), 0);
  const comments = videos.reduce((total, video) => total + (video.commentCount || 0), 0);
  return {
    medianViews,
    topShare: views.length > TOP_VIDEO_COUNT && totalViews > 0 ? Math.round((topViews / totalViews) * 100) : null,
    likeRate: totalViews > 0 ? oneDecimal((likes / totalViews) * 100) : null,
    commentsPerThousandViews: totalViews > 0 ? oneDecimal((comments / totalViews) * 1000) : null,
  };
}

// the page title states the finding, not the page name
export function videosTitle(videoCount: number, views: number, topShare: number | null): string {
  if (videoCount === 0) return 'No videos match these filters';
  if (topShare === null) return `${fmtNum(videoCount)} video${videoCount === 1 ? '' : 's'} with ${fmtNum(views)} views`;
  return `Your top ${TOP_VIDEO_COUNT} videos bring ${topShare}% of all views`;
}

// a share that rounds to zero while something was counted reads as "<0.1%", never as none
export function shareLabel(rate: number, count: number): string {
  return rate === 0 && count > 0 ? '<0.1%' : `${rate}%`;
}
