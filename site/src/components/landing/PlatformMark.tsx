import { cn } from '@/lib/cn';
import { InstagramIcon, YouTubeIcon } from '@/components/marks';

export type Platform = 'youtube' | 'instagram';

const PLATFORM_STYLE: Record<Platform, { icon: typeof YouTubeIcon; tint: string }> = {
  youtube: { icon: YouTubeIcon, tint: 'text-youtube' },
  instagram: { icon: InstagramIcon, tint: 'text-instagram' },
};

// a platform's own mark in its own colour, the one place colours outside the palette appear, as each platform asks
export function PlatformMark({ platform, className }: { platform: Platform; className?: string }) {
  const style = PLATFORM_STYLE[platform];
  const Icon = style.icon;
  return <Icon className={cn(style.tint, className)} />;
}
