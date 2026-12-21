import { Bars, BookmarkCheck, Calendar, Camera, PlayCircle, Clapperboard, Clock, Film, Fire, Gauge, Hash, Heart, Image, Message, Percent, Scissors, Tag, ThumbsUp, Timer, Award, UserAdd, Users, Video, Eye, type AppIcon } from '@/components/icons';

// one icon per meaning on every page, so the same picture never stands for two different numbers
export const METRIC_ICONS = {
  views: Eye,
  averageViews: Gauge,
  likes: ThumbsUp,
  instagramLikes: Heart,
  comments: Message,
  rate: Percent,
  audience: Users,
  following: UserAdd,
  videos: PlayCircle,
  shorts: Scissors,
  regularVideos: Video,
  instagram: Camera,
  reels: Clapperboard,
  posts: Image,
  tracked: BookmarkCheck,
  category: Tag,
  tags: Hash,
  median: Bars,
  score: Fire,
  consistency: Award,
  quality: Film,
  duration: Timer,
  period: Calendar,
  time: Clock,
} satisfies Record<string, AppIcon>;

// Instagram content types, with the same icons wherever they are counted or filtered
export const IG_TYPE_ICONS = { reel: Clapperboard, post: Image, video: Video } satisfies Record<string, AppIcon>;
