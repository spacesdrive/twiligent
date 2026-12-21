import { lazy, Suspense } from 'react';
import { usePageMeta } from '@/lib/seo';
import { SIGN_UP_URL } from '@/lib/links';
import { AltArrowRight } from '@/components/icons';
import { FoldBand } from '@/components/brand';
import { Pill } from '@/components/Pill';
import { OverviewWindow } from '@/components/mockups/OverviewWindow';
import { PlatformMark } from '@/components/mockups/kit';
import { platformLabel } from '@/components/mockups/platforms';
import type { Platform } from '@/components/mockups/platforms';

// everything below the hero loads after it, so the first screen paints from the smallest bundle
const HomeBelow = lazy(() => import('./HomeBelow'));

const PLATFORMS: Platform[] = ['youtube', 'instagram'];

function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden pt-28 pb-12 md:pt-36">
      <div className="container-page flex flex-col items-center text-center">
        <p className="eyebrow fold-in text-accent-text">Analytics, publishing and comment replies</p>
        <h1
          id="hero-heading"
          className="display fold-in mt-4 max-w-[17ch] text-[40px] leading-[44px] tracking-[-0.03em] text-ink sm:text-[52px] sm:leading-[56px] lg:text-[64px] lg:leading-[68px]"
        >
          YouTube and Instagram analytics in one dashboard.
        </h1>
        <p className="fold-in mt-5 max-w-[40rem] text-base leading-6 text-balance text-ink-muted">
          Twiligent puts your YouTube and Instagram numbers side by side, publishes and schedules your Instagram posts,
          answers Instagram comments with a private reply, and runs on accounts you own.
        </p>
        <div className="fold-in mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Pill href={SIGN_UP_URL} size="lg" className="w-full sm:w-auto">
            Create an account
            <AltArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Pill>
          <Pill href="/docs/self-host" variant="soft" size="lg" className="w-full sm:w-auto">
            Read the self-hosting guide
          </Pill>
        </div>
        <p className="mt-4 text-sm text-ink-muted">Free and open source under the MIT licence.</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          <span className="eyebrow text-ink-muted">Works with</span>
          {PLATFORMS.map(platform => (
            <span key={platform} className="flex items-center gap-2 text-sm font-medium text-ink">
              <PlatformMark platform={platform} className="size-5" />
              {platformLabel(platform)}
            </span>
          ))}
        </div>
      </div>

      <div className="container-page mt-14 md:mt-16">
        <FoldBand
          placement="top-right"
          className="h-[24rem] rounded-t-panel px-3 pt-6 [mask-image:linear-gradient(to_bottom,black_78%,transparent)] sm:px-8 sm:pt-10 md:h-[34rem] lg:px-14 lg:pt-14"
        >
          <OverviewWindow className="mx-auto max-w-[68rem]" />
        </FoldBand>
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta({
    title: 'YouTube and Instagram analytics in one dashboard',
    description:
      'Twiligent puts your YouTube and Instagram numbers side by side, publishes and schedules your Instagram posts, answers Instagram comments with a private reply, and runs on accounts you own.',
    path: '/',
  });
  return (
    <>
      <Hero />
      <Suspense fallback={<div className="min-h-[100svh]" />}>
        <HomeBelow />
      </Suspense>
    </>
  );
}
