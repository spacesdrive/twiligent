import { lazy, Suspense } from 'react';
import type { CSSProperties } from 'react';
import { usePageMeta } from '@/lib/seo';
import { SIGN_UP_URL } from '@/lib/links';
import { Book } from '@/components/icons';
import { Mark } from '@/components/brand';
import { Pill } from '@/components/Pill';
import { HeroTabs } from '@/components/landing/HeroTabs';

// everything below the hero loads after it, so the first screen paints from the smallest bundle
const HomeBelow = lazy(() => import('./HomeBelow'));

function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative">
      <div className="container-wide">
        <div className="flex flex-col items-center px-2 pt-10 pb-14 text-center md:pt-4 md:pb-16">
          <h1
            id="hero-heading"
            className="display hero-in text-[40px] leading-[40px] text-ink sm:text-[52px] sm:leading-[50px] md:text-[64px] md:leading-[57.6px] md:tracking-[-1.92px]"
          >
            YouTube and Instagram,
            <br />
            in one{' '}
            <span className="inline-flex translate-y-[0.06em] align-baseline">
              <Mark className="h-[0.78em]" />
            </span>{' '}
            dashboard.
          </h1>
          <p
            className="hero-in mt-5 max-w-[34rem] text-base leading-[22.4px] text-pretty text-ink-muted md:mt-6"
            style={{ '--delay': '80ms' } as CSSProperties}
          >
            Twiligent puts your YouTube and Instagram numbers side by side, publishes to both on your schedule, and
            answers Instagram comments with a private reply. It runs on accounts you own.
          </p>
          <div
            className="hero-in mt-8 flex w-full flex-col-reverse items-center justify-center gap-2.5 sm:w-auto sm:flex-row"
            style={{ '--delay': '160ms' } as CSSProperties}
          >
            <Pill href="/docs" variant="soft" size="lg" className="w-full sm:w-auto">
              <Book className="size-4 text-ink-muted" />
              Read the docs
            </Pill>
            <Pill href={SIGN_UP_URL} size="lg" className="w-full sm:w-auto">
              Create an account
            </Pill>
          </div>
        </div>
        <HeroTabs />
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta({
    title: 'YouTube and Instagram analytics in one dashboard',
    description:
      'Twiligent puts your YouTube and Instagram numbers side by side, publishes to both on your schedule, answers Instagram comments with a private reply, and runs on accounts you own.',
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
