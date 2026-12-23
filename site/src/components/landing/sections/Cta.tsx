import { CheckCircle } from '@/components/icons';
import { Pill } from '@/components/Pill';
import { SIGN_UP_URL } from '@/lib/links';
import { Reveal } from '../Reveal';
import { OverviewScreen } from '../screens';

const TICKS = ['Open source', 'Your own data', 'Mostly free plans'];

export function Cta() {
  return (
    <section id="start" aria-labelledby="start-heading" className="on-band relative scroll-mt-24 overflow-hidden bg-fold text-white">
      <div className="container-wide">
        <div className="grid gap-12 py-20 md:border-x md:border-white/10 md:px-6 md:py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-10 lg:py-28">
          <Reveal className="flex flex-col">
            <h2
              id="start-heading"
              className="display max-w-[14ch] text-[36px] leading-[38px] md:text-[48px] md:leading-[50.4px]"
            >
              Bring every channel into view.
            </h2>
            <p className="mt-4 max-w-[420px] text-base leading-6 text-white/70">
              Start on our instance today, or run your own on accounts you own with the self-hosting guide.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Pill href={SIGN_UP_URL} variant="white" size="lg">
                Create an account
              </Pill>
              <Pill href="/docs/self-host" variant="dusk" size="lg">
                Read the self-hosting guide
              </Pill>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-[14px] leading-5 text-white/80 lg:mt-auto lg:pt-16">
              {TICKS.map(tick => (
                <li key={tick} className="flex items-center gap-1.5">
                  <CheckCircle className="size-4 text-white/60" />
                  {tick}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12} className="relative -mr-5 md:-mr-6">
            <div
              role="img"
              aria-label="The Twiligent overview page in the dark theme: audience, views, engagement and posts for four accounts, with a chart of audience over time."
              className="scheme-dark relative h-[360px] overflow-hidden rounded-l-xl border border-r-0 border-white/10 shadow-window md:h-[460px]"
            >
              <div aria-hidden="true" className="h-[560px] w-[880px]">
                <OverviewScreen />
              </div>
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-dusk" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
