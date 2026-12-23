import type { Platform } from '@/components/landing/PlatformMark';

// the made-up creator every picture on the landing page shows, so accounts and numbers agree from one picture to the
// next; none of it is a real account

export interface DemoAccount {
  platform: Platform;
  name: string;
  audience: number;
  change: string;
  views: string;
  engagement: string;
  share: number;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  { platform: 'youtube', name: 'Northwind Kitchen', audience: 84_213, change: '+5.4%', views: '1.32M', engagement: '5.1%', share: 52 },
  { platform: 'instagram', name: '@northwind.kitchen', audience: 31_702, change: '+8.9%', views: '612K', engagement: '4.4%', share: 26 },
  { platform: 'youtube', name: 'Northwind Shorts', audience: 22_940, change: '+11.2%', views: '402K', engagement: '3.9%', share: 15 },
  { platform: 'instagram', name: '@northwind.bakes', audience: 12_410, change: '-0.8%', views: '86K', engagement: '4.0%', share: 7 },
];

// weekly audience across every account, and the same weeks a year before, for the dashed comparison
export const AUDIENCE_WEEKS = [118, 121, 123, 122, 126, 129, 131, 134, 133, 138, 142, 145, 147, 151];
export const AUDIENCE_LAST_YEAR = [92, 93, 95, 96, 95, 98, 99, 101, 100, 103, 104, 106, 108, 109];
export const WEEK_LABELS = ['Sep 29', 'Oct 13', 'Oct 27', 'Nov 10', 'Nov 24', 'Dec 8', 'Dec 22'];

export interface DemoVideo {
  title: string;
  account: string;
  platform: Platform;
  kind: 'Video' | 'Short' | 'Reel' | 'Carousel';
  views: string;
  change: string;
}

export const DEMO_VIDEOS: DemoVideo[] = [
  { title: 'Sourdough from a cold start, day by day', account: 'Northwind Kitchen', platform: 'youtube', kind: 'Video', views: '214K', change: '+38%' },
  { title: 'The 3 knife cuts every recipe asks for', account: 'Northwind Shorts', platform: 'youtube', kind: 'Short', views: '188K', change: '+52%' },
  { title: 'Weeknight ramen in 20 minutes', account: '@northwind.kitchen', platform: 'instagram', kind: 'Reel', views: '141K', change: '+21%' },
  { title: 'Cast iron care, without the myths', account: 'Northwind Kitchen', platform: 'youtube', kind: 'Video', views: '97K', change: '+9%' },
  { title: 'Five breads, one dough', account: '@northwind.bakes', platform: 'instagram', kind: 'Carousel', views: '64K', change: '-4%' },
  { title: 'Why your rice is gummy', account: 'Northwind Shorts', platform: 'youtube', kind: 'Short', views: '59K', change: '+14%' },
  { title: 'Stock from scraps', account: '@northwind.kitchen', platform: 'instagram', kind: 'Reel', views: '41K', change: '+6%' },
];

// daily views of the top video against the channel's median video, for the libraries chart
export const VIEWS_TOP = [8, 14, 22, 27, 31, 36, 40, 43, 47, 52, 55, 61, 64, 70, 73, 78, 80, 84, 88, 91];
export const VIEWS_MEDIAN = [5, 8, 11, 14, 16, 18, 20, 21, 23, 24, 26, 27, 28, 30, 31, 32, 33, 34, 35, 36];

export interface DemoPost {
  time: string;
  day: string;
  caption: string;
  account: string;
  platform: Platform;
  kind: 'Reel' | 'Carousel' | 'Image' | 'Short' | 'Video';
  status: 'Scheduled' | 'Publishing' | 'Published' | 'Draft';
}

export const DEMO_POSTS: DemoPost[] = [
  { time: '6:30 PM', day: 'Today', caption: 'Weeknight ramen in 20 minutes. Comment RAMEN for the recipe card.', account: '@northwind.kitchen', platform: 'instagram', kind: 'Reel', status: 'Publishing' },
  { time: '8:00 PM', day: 'Today', caption: 'The 3 knife cuts every recipe asks for', account: 'Northwind Shorts', platform: 'youtube', kind: 'Short', status: 'Scheduled' },
  { time: '9:15 PM', day: 'Today', caption: 'Five breads, one dough. Swipe for the shaping.', account: '@northwind.bakes', platform: 'instagram', kind: 'Carousel', status: 'Scheduled' },
  { time: '12:00 PM', day: 'Thu', caption: 'Sourdough from a cold start, day by day', account: 'Northwind Kitchen', platform: 'youtube', kind: 'Video', status: 'Scheduled' },
  { time: '7:00 PM', day: 'Fri', caption: 'Stock from scraps. Comment GUIDE for the list.', account: '@northwind.kitchen', platform: 'instagram', kind: 'Reel', status: 'Scheduled' },
  { time: '10:00 AM', day: 'Sat', caption: 'Market haul, what we cook this week', account: '@northwind.kitchen', platform: 'instagram', kind: 'Image', status: 'Draft' },
];

export interface DemoRule {
  name: string;
  keywords: string[];
  post: string;
  sent: number;
  on: boolean;
}

export const DEMO_RULES: DemoRule[] = [
  { name: 'Ramen recipe card', keywords: ['RAMEN', 'recipe'], post: 'Weeknight ramen in 20 minutes', sent: 184, on: true },
  { name: 'Stock guide', keywords: ['GUIDE'], post: 'Every post', sent: 121, on: true },
  { name: 'Bread shaping PDF', keywords: ['BREAD', 'shape'], post: 'Five breads, one dough', sent: 74, on: true },
  { name: 'Knife cuts list', keywords: ['KNIFE'], post: 'The 3 knife cuts', sent: 33, on: false },
];

// private replies sent each day for four weeks, and the days a rule was turned on, for the automation chart
export const REPLIES_DAYS = [12, 14, 11, 18, 22, 19, 25, 41, 48, 44, 52, 49, 55, 58, 61, 57, 64, 92, 104, 98, 111, 106, 118, 121, 117, 126, 131, 128];
export const RULE_MARKERS = [
  { day: 7, label: 'Stock guide turned on', count: 1 },
  { day: 17, label: '2 rules turned on', count: 2 },
];

// what the accounts published in the last 28 days by kind; the 38 posts the overview counts
export const CONTENT_SPLIT: { label: string; count: number }[] = [
  { label: 'Videos', count: 6 },
  { label: 'Shorts', count: 13 },
  { label: 'Reels', count: 13 },
  { label: 'Carousels', count: 6 },
];

// how well posts did by hour, 0 for the quietest and 4 for the busiest, for the best posting hours grid
export const POSTING_HOURS = ['9 AM', '12 PM', '3 PM', '6 PM', '9 PM'];
export const POSTING_HEAT: { day: string; cells: number[] }[] = [
  { day: 'Weekdays', cells: [1, 2, 1, 4, 3] },
  { day: 'Saturday', cells: [2, 3, 2, 3, 1] },
  { day: 'Sunday', cells: [3, 2, 1, 2, 1] },
];

// the tracked categories the overview lists under the accounts
export interface DemoCategory {
  name: string;
  items: number;
  views: string;
  engagement: string;
  change: string;
}

export const DEMO_CATEGORIES: DemoCategory[] = [
  { name: 'Holiday baking', items: 9, views: '762K', engagement: '4.9%', change: '+24%' },
  { name: 'Kitchen basics', items: 8, views: '598K', engagement: '5.6%', change: '+7%' },
  { name: 'Other channels', items: 7, views: '501K', engagement: '3.8%', change: '-2%' },
];

// engagement rate of each library video, by title, since the libraries sort by it
export const VIDEO_ENGAGEMENT: Record<string, string> = {
  'Sourdough from a cold start, day by day': '5.8%',
  'The 3 knife cuts every recipe asks for': '7.1%',
  'Weeknight ramen in 20 minutes': '4.6%',
  'Cast iron care, without the myths': '4.2%',
  'Five breads, one dough': '3.9%',
  'Why your rice is gummy': '6.3%',
  'Stock from scraps': '4.4%',
};

// YouTube videos and Shorts followed by their link, the creator's own and other channels'
export interface DemoTracked {
  title: string;
  channel: string;
  kind: 'Video' | 'Short';
  category: string;
  views: string;
  likes: string;
  comments: string;
  // views as a share of the most viewed tracked video, for the row's bar
  share: number;
}

export const DEMO_TRACKED: DemoTracked[] = [
  { title: 'Sourdough from a cold start, day by day', channel: 'Northwind Kitchen', kind: 'Video', category: 'Holiday baking', views: '214K', likes: '9.8K', comments: '612', share: 100 },
  { title: 'The 3 knife cuts every recipe asks for', channel: 'Northwind Shorts', kind: 'Short', category: 'Kitchen basics', views: '188K', likes: '12.4K', comments: '296', share: 88 },
  { title: 'Gingerbread that holds its shape', channel: 'Northwind Kitchen', kind: 'Video', category: 'Holiday baking', views: '176K', likes: '7.1K', comments: '388', share: 82 },
  { title: 'Sharpening on a budget', channel: 'Harbor Street Cooks', kind: 'Video', category: 'Other channels', views: '132K', likes: '5.2K', comments: '241', share: 62 },
  { title: 'Panettone, a three day bake', channel: 'Harbor Street Cooks', kind: 'Video', category: 'Other channels', views: '98K', likes: '3.9K', comments: '174', share: 46 },
  { title: 'Why your rice is gummy', channel: 'Northwind Shorts', kind: 'Short', category: 'Kitchen basics', views: '59K', likes: '4.1K', comments: '88', share: 28 },
];
