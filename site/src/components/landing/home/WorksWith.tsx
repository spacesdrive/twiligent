import type { ComponentType } from 'react';
import { cn } from '@/lib/cn';
import { Cloud, Database, Gallery, Key, Plug, ServerSquare } from '@/components/icons';
import { ClaudeIcon, GitHubIcon, InstagramIcon, YouTubeIcon } from '@/components/marks';
import { Band, Hairline, TextLink } from '../kit';
import { Reveal } from '../Reveal';

// the services an instance talks to, named in words beside a plain icon; the reference shows customer logos here,
// and Twiligent shows what it runs on instead
const SERVICES: { name: string; icon: ComponentType<{ className?: string }> }[] = [
  { name: 'YouTube', icon: YouTubeIcon },
  { name: 'Instagram', icon: InstagramIcon },
  { name: 'Supabase', icon: Database },
  { name: 'Cloudflare Workers', icon: Cloud },
  { name: 'Cloudinary', icon: Gallery },
  { name: 'Upstash Redis', icon: ServerSquare },
  { name: 'GitHub Actions', icon: GitHubIcon },
  { name: 'Google sign-in', icon: Key },
  { name: 'Claude', icon: ClaudeIcon },
  { name: 'Meta webhooks', icon: Plug },
];

export function WorksWith() {
  return (
    <Band labelledBy="works-with-heading">
      <Reveal className="grid lg:grid-cols-[384px_1fr]">
        <div className="flex flex-col px-5 pt-10 pb-8 md:px-6 lg:border-r lg:border-line lg:py-10">
          <h2 id="works-with-heading" className="text-base leading-[22.4px] font-medium text-ink">
            Built on services with free plans
          </h2>
          <p className="mt-1.5 max-w-[22rem] text-base leading-6 text-ink-muted">
            Twiligent runs on your own Supabase, Cloudflare, Cloudinary and Upstash accounts, and reads YouTube and
            Instagram through their official APIs.
          </p>
          <TextLink href="/docs/self-host" className="mt-3">
            Self-hosting guide
          </TextLink>
        </div>
        <ul className="grid grid-cols-2 border-t border-line sm:grid-cols-5 lg:border-t-0">
          {SERVICES.map((service, i) => {
            const ServiceIcon = service.icon;
            return (
              // the grid draws only its inner lines: two columns on a phone, five from tablet width
              <li
                key={service.name}
                className={cn(
                  'flex h-[92px] flex-col items-center justify-center gap-2 border-line text-ink-muted',
                  i % 2 === 0 && 'border-r',
                  i < 8 && 'border-b',
                  i % 5 === 4 ? 'sm:border-r-0' : 'sm:border-r',
                  i >= 5 ? 'sm:border-b-0' : 'sm:border-b',
                )}
              >
                <ServiceIcon className="size-5" />
                <span className="text-[13px] leading-4">{service.name}</span>
              </li>
            );
          })}
        </ul>
      </Reveal>
      <Hairline />
    </Band>
  );
}
