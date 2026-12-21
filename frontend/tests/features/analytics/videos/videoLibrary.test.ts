import { test } from 'node:test';
import assert from 'node:assert/strict';
import { watchUrl, filterAndSortVideos, videoStatsOf, nextSort, ariaSortOf, videosDescription, mergeChannelVideos, sortFromKey, sortKeyOf, videoInsightsOf, videosTitle, shareLabel } from '../../../../src/features/analytics/videos/videoLibrary.ts';
import type { ChannelVideosResult, LibraryVideo, VideoChannelAccount, VideoQuery } from '../../../../src/features/analytics/videos/videoLibrary.ts';

const videos = [
  { videoId: 'a', title: 'Banana bread', channelId: 'c1', viewCount: 500, likeCount: 10, commentCount: 1, tags: ['baking'] },
  { videoId: 'b', title: 'Apple pie', channelId: 'c2', viewCount: 50000, likeCount: 900, commentCount: 40 },
  { videoId: 'c', title: 'Cherry tart', channelId: 'c1', viewCount: 2000000 },
] as LibraryVideo[];
const allFilters: VideoQuery = { channelFilter: 'all', search: '', tier: 'all', sort: { field: 'viewCount', order: 'desc' } };
const ids = (list: { videoId: string }[]) => list.map(video => video.videoId);

test('videos sort by number in either direction', () => {
  assert.deepEqual(ids(filterAndSortVideos(videos, allFilters)), ['c', 'b', 'a']);
  assert.deepEqual(ids(filterAndSortVideos(videos, { ...allFilters, sort: { field: 'viewCount', order: 'asc' } })), ['a', 'b', 'c']);
  assert.deepEqual(ids(filterAndSortVideos(videos, { ...allFilters, sort: { field: 'likeCount', order: 'desc' } })), ['b', 'a', 'c']);
});

test('titles sort alphabetically', () => {
  assert.deepEqual(ids(filterAndSortVideos(videos, { ...allFilters, sort: { field: 'title', order: 'asc' } })), ['b', 'a', 'c']);
});

test('channel, search and view range narrow the list', () => {
  assert.deepEqual(ids(filterAndSortVideos(videos, { ...allFilters, channelFilter: 'c1' })), ['c', 'a']);
  assert.deepEqual(ids(filterAndSortVideos(videos, { ...allFilters, search: 'BAKING' })), ['a']);
  assert.deepEqual(ids(filterAndSortVideos(videos, { ...allFilters, tier: 'viral' })), ['c']);
  assert.equal(videos[0].videoId, 'a');
});

test('stats total the filtered videos', () => {
  assert.deepEqual(videoStatsOf(videos), { total: 3, views: 2050500, likes: 910, comments: 41, avgViews: 683500 });
  assert.deepEqual(videoStatsOf([]), { total: 0, views: 0, likes: 0, comments: 0, avgViews: 0 });
});

test('sorting a new column starts descending and the same column flips', () => {
  assert.deepEqual(nextSort({ field: 'viewCount', order: 'desc' }, 'title'), { field: 'title', order: 'desc' });
  assert.deepEqual(nextSort({ field: 'title', order: 'desc' }, 'title'), { field: 'title', order: 'asc' });
  assert.deepEqual(nextSort({ field: 'title', order: 'asc' }, 'title'), { field: 'title', order: 'desc' });
});

test('aria sort is set only on the active column', () => {
  assert.equal(ariaSortOf({ field: 'title', order: 'asc' }, 'title'), 'ascending');
  assert.equal(ariaSortOf({ field: 'title', order: 'desc' }, 'title'), 'descending');
  assert.equal(ariaSortOf({ field: 'title', order: 'desc' }, 'viewCount'), undefined);
});

test('description and watch links', () => {
  assert.equal(videosDescription(true, 10, 2), 'Loading videos from your channels');
  assert.equal(videosDescription(false, 1500, 1), '1.5K videos across 1 channel');
  assert.equal(videosDescription(false, 3, 2), '3 videos across 2 channels');
  assert.equal(watchUrl('xyz'), 'https://www.youtube.com/watch?v=xyz');
});

test('channel videos merge with their channel and skip failed channels', () => {
  const channelAccounts: VideoChannelAccount[] = [{ id: 'c1', title: 'Alpha' }, { id: 'c2', title: 'Beta' }, { id: 'c3' }];
  const results = [
    { status: 'fulfilled', value: { videos: [{ videoId: 'a', viewCount: 200, likeCount: 10, commentCount: 0, duration: 'PT1M5S', thumbnails: { high: 'h.jpg' } }] } },
    { status: 'rejected', reason: new Error('quota') },
    { status: 'fulfilled', value: { videos: [{ videoId: 'b', duration: 'PT30S', thumbnails: { default: 't.jpg' } }] } },
  ] as PromiseSettledResult<ChannelVideosResult>[];
  const merged = mergeChannelVideos(channelAccounts, results);
  assert.deepEqual(merged.channels.map(channel => [channel.id, channel.title]), [['c1', 'Alpha'], ['c3', 'Unknown channel']]);
  assert.equal(merged.channels[0].account, channelAccounts[0]);
  assert.deepEqual(merged.videos[0], {
    videoId: 'a', viewCount: 200, likeCount: 10, commentCount: 0, duration: 'PT1M5S', thumbnails: { high: 'h.jpg' },
    thumbnail: 'h.jpg', channelTitle: 'Alpha', channelId: 'c1', engagementRate: '5.00', durationSeconds: 65,
  });
  assert.equal(merged.videos[1].thumbnail, 't.jpg');
  assert.equal(merged.videos[1].durationSeconds, 30);
  assert.equal(merged.videos[1].engagementRate, '0.00');
});

test('engagement sorts as a number, so 12.34 ranks above 9.50', () => {
  const videos = [
    { videoId: 'low', engagementRate: '9.50', channelId: 'c1', viewCount: 1 },
    { videoId: 'high', engagementRate: '12.34', channelId: 'c1', viewCount: 1 },
    { videoId: 'mid', engagementRate: '10.00', channelId: 'c1', viewCount: 1 },
  ] as LibraryVideo[];
  const sorted = filterAndSortVideos(videos, { channelFilter: 'all', search: '', tier: 'all', sort: { field: 'engagementRate', order: 'desc' } });
  assert.deepEqual(sorted.map(video => video.videoId), ['high', 'mid', 'low']);
});

test('a sort round-trips through the address and an unknown one falls back to most viewed', () => {
  assert.deepEqual(sortFromKey(sortKeyOf({ field: 'publishedAt', order: 'asc' })), { field: 'publishedAt', order: 'asc' });
  assert.deepEqual(sortFromKey('password:asc'), { field: 'viewCount', order: 'desc' });
  assert.deepEqual(sortFromKey('viewCount:sideways'), { field: 'viewCount', order: 'desc' });
});

test('insights compare each figure: median views, like rate and comments per thousand views', () => {
  assert.deepEqual(videoInsightsOf(videos), { medianViews: 50000, topShare: null, likeRate: 0, commentsPerThousandViews: 0 });
  const even = [{ viewCount: 100, likeCount: 5, commentCount: 1 }, { viewCount: 300, likeCount: 15, commentCount: 3 }];
  assert.deepEqual(videoInsightsOf(even), { medianViews: 200, topShare: null, likeRate: 5, commentsPerThousandViews: 10 });
});

test('insights show nothing rather than zero when there are no videos or no views', () => {
  assert.deepEqual(videoInsightsOf([]), { medianViews: null, topShare: null, likeRate: null, commentsPerThousandViews: null });
  assert.equal(videoInsightsOf([{ viewCount: 0, likeCount: 0, commentCount: 0 }]).likeRate, null);
});

test('the top ten share is measured only when there are more than ten videos', () => {
  const library = Array.from({ length: 20 }, (_, i) => ({ viewCount: i < 10 ? 90 : 10, likeCount: 0, commentCount: 0 }));
  assert.equal(videoInsightsOf(library).topShare, 90);
});

test('the title states the finding, with the plain total for a small library', () => {
  assert.equal(videosTitle(40, 120000, 72), 'Your top 10 videos bring 72% of all views');
  assert.equal(videosTitle(3, 2050500, null), '3 videos with 2.1M views');
  assert.equal(videosTitle(1, 500, null), '1 video with 500 views');
  assert.equal(videosTitle(0, 0, null), 'No videos match these filters');
});

test('a share that rounds to zero is shown as under a tenth of a percent when something was counted', () => {
  assert.equal(shareLabel(0, 910), '<0.1%');
  assert.equal(shareLabel(0, 0), '0%');
  assert.equal(shareLabel(4.2, 10), '4.2%');
});
