import type { CSSProperties } from 'react';
import { Cloud, Database, Gallery, Key, Plug, ServerSquare } from '@/components/icons';
import type { Icon } from '@/components/icons';
import { ClaudeIcon, GitHubIcon, InstagramIcon, YouTubeIcon } from '@/components/marks';
import { TextLink } from '../kit';
import { Reveal } from '../Reveal';

interface Service {
  name: string;
  icon: Icon | typeof GitHubIcon;
  // only the platforms' and Claude's own marks take their own colour; every other service is a generic icon in ink
  tint: string;
}

// the services one instance talks to; generic icons stand in for the companies whose logos the site does not carry
const SERVICES: Service[] = [
  { name: 'Cloudflare Workers', icon: Cloud, tint: 'text-ink' },
  { name: 'Supabase', icon: Database, tint: 'text-ink' },
  { name: 'Google sign-in', icon: Key, tint: 'text-ink' },
  { name: 'YouTube', icon: YouTubeIcon, tint: 'text-youtube' },
  { name: 'Claude', icon: ClaudeIcon, tint: 'text-claude' },
  { name: 'Instagram', icon: InstagramIcon, tint: 'text-instagram' },
  { name: 'GitHub', icon: GitHubIcon, tint: 'text-ink' },
  { name: 'Meta webhooks', icon: Plug, tint: 'text-ink' },
  { name: 'Cloudinary', icon: Gallery, tint: 'text-ink' },
  { name: 'Upstash Redis', icon: ServerSquare, tint: 'text-ink' },
];

// where a tile sits on the arc from tablet width up: spread across the width, lowest at both ends
function arcPlace(index: number): CSSProperties {
  const t = index / (SERVICES.length - 1);
  return { left: `${3 + t * 94}%`, top: `${Math.round(260 * (2 * t - 1) ** 2)}px` };
}

export function Connectors() {
  return (
    <section id="connectors" aria-labelledby="connectors-heading" className="relative scroll-mt-24 overflow-hidden">
      <div className="container-wide relative pt-20 pb-20 md:pt-32 md:pb-28">
        <ul
          aria-label="Services an instance uses"
          className="flex flex-wrap justify-center gap-x-3 gap-y-5 md:absolute md:inset-x-12 md:top-32 lg:-inset-x-4 md:block md:h-[340px]"
        >
          {SERVICES.map((service, i) => {
            const ServiceIcon = service.icon;
            return (
              <li key={service.name} className="w-[88px] md:absolute md:w-[120px] md:-translate-x-1/2" style={arcPlace(i)}>
                <div
                  className="float-y flex flex-col items-center gap-2"
                  style={{ '--delay': `${-i * 600}ms` } as CSSProperties}
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-surface-raised shadow-md">
                    <ServiceIcon className={`size-6 ${service.tint}`} />
                  </span>
                  <span className="text-center text-[13px] leading-4 text-ink-muted">{service.name}</span>
                </div>
              </li>
            );
          })}
        </ul>

        <Reveal className="relative mx-auto mt-14 flex max-w-[560px] flex-col items-center text-center md:mt-0 md:pt-[330px] lg:pt-[190px]">
          <h2
            id="connectors-heading"
            className="display text-[36px] leading-[38px] text-ink md:text-[48px] md:leading-[50.4px]"
          >
            Runs on accounts you own.
          </h2>
          <p className="mt-4 text-base leading-6 text-ink-muted">
            Your instance runs on your own Supabase, Cloudflare, Cloudinary and Upstash accounts. Their free plans cover a
            small team, and the YouTube and Instagram APIs are free.
          </p>
          <TextLink href="/docs/self-host" className="mt-4">
            Read the self-hosting overview
          </TextLink>
        </Reveal>
      </div>
    </section>
  );
}
