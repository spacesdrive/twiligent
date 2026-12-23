import { useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { cn } from '@/lib/cn';
import { Chart, Flash, Plane } from '@/components/icons';
import type { Icon } from '@/components/icons';
import { AutomationScreen, OverviewScreen, PublishingScreen } from './screens';

interface HeroTab {
  id: string;
  label: string;
  icon: Icon;
  picture: string;
  // how long the tab shows before the next one, long enough to read the page it shows
  seconds: number;
  Screen: () => React.JSX.Element;
}

const TABS: HeroTab[] = [
  {
    id: 'analytics',
    label: 'Analytics',
    icon: Chart,
    picture:
      'The Twiligent overview: audience, views, engagement and posts for four accounts, a chart of audience over time and the top content.',
    seconds: 8,
    Screen: OverviewScreen,
  },
  {
    id: 'publishing',
    label: 'Publishing',
    icon: Plane,
    picture: 'Instagram publishing in Twiligent: a week of scheduled posts and the list of what goes out next.',
    seconds: 7,
    Screen: PublishingScreen,
  },
  {
    id: 'automation',
    label: 'Automation',
    icon: Flash,
    picture:
      'Instagram automation in Twiligent: comment rules with their keywords and replies sent, and the latest private reply.',
    seconds: 7,
    Screen: AutomationScreen,
  },
];

// the hero's three tabs over a picture of the app; the active tab's bar fills while it shows, and when it is full the
// next tab opens; the pause control and reduced motion freeze the bar, so the tabs only change when chosen
export function HeroTabs() {
  const [active, setActive] = useState(0);
  const [round, setRound] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const choose = (index: number) => {
    setActive(index);
    setRound(r => r + 1);
  };
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + TABS.length) % TABS.length;
    choose(next);
    buttons.current[next]?.focus();
  };
  const tab = TABS[active];
  const Screen = tab.Screen;

  return (
    <div className="hero-rise" style={{ '--delay': '240ms' } as CSSProperties}>
      <div className="relative">
        <span aria-hidden="true" className="absolute top-0 left-1/2 w-screen -translate-x-1/2 border-t border-line" />
        <div
          role="tablist"
          aria-label="What Twiligent shows"
          onKeyDown={onKey}
          className="grid grid-cols-3 divide-x divide-line md:border-x md:border-line"
        >
          {TABS.map((item, i) => {
            const TabIcon = item.icon;
            const selected = i === active;
            return (
              <div key={item.id} className="p-1.5 md:p-2">
                <button
                  ref={el => {
                    buttons.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`hero-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls="hero-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => choose(i)}
                  className={cn(
                    'relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-lg text-[15px] transition-colors duration-200 md:h-[62px] md:text-lg md:tracking-[-0.02em]',
                    selected ? 'bg-surface-sunken text-ink' : 'text-ink-muted hover:text-ink',
                  )}
                >
                  <TabIcon className="size-4 md:size-[18px]" />
                  {item.label}
                  {selected && (
                    <span
                      key={round}
                      aria-hidden="true"
                      onAnimationEnd={() => choose((i + 1) % TABS.length)}
                      className="loader-fill absolute bottom-0 left-0 h-0.5 w-full bg-line-strong"
                      style={{ '--duration': `${item.seconds}s` } as CSSProperties}
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>
        <span aria-hidden="true" className="absolute bottom-0 left-1/2 w-screen -translate-x-1/2 border-t border-line" />
      </div>
      <div id="hero-panel" role="tabpanel" aria-labelledby={`hero-tab-${tab.id}`} className="px-2 pt-2 md:border-x md:border-line">
        <div
          role="img"
          aria-label={tab.picture}
          className="relative mx-auto h-[440px] overflow-hidden rounded-t-xl border border-b-0 border-line bg-surface-raised shadow-window sm:h-[560px] md:h-[680px]"
        >
          <div key={tab.id} aria-hidden="true" className="swap-in h-full">
            <Screen />
          </div>
          <div aria-hidden="true" className="stage-shade" />
        </div>
      </div>
    </div>
  );
}
