import { Logo } from '@/components/brand/Logo';
import PageHeader from '@/components/PageHeader';
import FigureStrip from '@/components/FigureStrip';
import type { Figure } from '@/components/FigureStrip';
import SurfaceBox from '@/components/SurfaceBox';
import ListRow, { RankNumber } from '@/components/ListRow';
import MetricAreaChart from '@/components/MetricAreaChart';
import { PlatformIcon } from '@/components/platform';
import { NAV_GROUPS } from '@/layout/navigation';
import { cn } from '@/lib/utils';

// sample figures for a picture of the Overview; nothing here is read from an account
const FIGURES: Figure[] = [
  { label: 'Audience', value: '151,265', change: 3.1 },
  { label: 'Views', value: '1.9M', change: 12.6 },
  { label: 'Likes', value: '84.7K', change: 5.4 },
  { label: 'Comments', value: '6,213', change: 2.2 },
];
const ACCOUNTS = [
  { platform: 'youtube', name: 'Northwind Kitchen', value: '84,213' },
  { platform: 'instagram', name: '@northwind.kitchen', value: '31,702' },
  { platform: 'youtube', name: 'Northwind Shorts', value: '22,940' },
  { platform: 'instagram', name: '@northwind.bakes', value: '12,410' },
];
const WEEKS = [128, 130, 131, 134, 137, 138, 141, 144, 145, 148, 150, 151].map((value, i) => ({
  name: `W${i + 1}`,
  value: value * 1000,
}));

// the dashboard behind the sign-in card, built from the app's own components with sample figures, the way
// Activepieces shows its app behind its sign-in; hidden from assistive technology and the pointer, loaded after the card
export default function LoginBackdrop() {
  return (
    <div
      aria-hidden="true"
      inert
      className="pointer-events-none fixed inset-0 flex animate-in overflow-hidden duration-500 select-none fade-in"
    >
      <aside className="hidden w-(--sidebar-w) shrink-0 flex-col gap-4 border-r border-sidebar-border bg-sidebar px-3 pb-4 md:flex">
        <div className="-mx-3 flex h-(--topbar-h) items-center border-b border-line px-4"><Logo className="h-[22px]" /></div>
        {NAV_GROUPS.map(group => (
          <div key={group.label} className="flex flex-col gap-0.5">
            <p className="flex h-7 items-center px-2 text-small font-medium text-ink-faint">{group.label}</p>
            {group.items.map((item, i) => {
              const Icon = item.icon;
              const active = group === NAV_GROUPS[0] && i === 0;
              return (
                <span
                  key={item.path}
                  className={cn(
                    'flex h-7 items-center gap-2 rounded-row px-2 text-sm',
                    active ? 'bg-surface-selected font-medium text-ink' : 'font-medium text-ink',
                  )}
                >
                  <Icon size={15} className={active ? 'text-ink' : 'text-ink-faint'} />
                  {item.label}
                </span>
              );
            })}
          </div>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col bg-surface">
        <div className="flex h-(--topbar-h) shrink-0 items-center border-b border-line px-5 text-sm font-medium text-ink">
          Overview
        </div>
        <div className="flex flex-col gap-6 p-5">
          <PageHeader
            title="Good morning, Asha"
            description="4 accounts across YouTube and Instagram"
          />
          <FigureStrip figures={FIGURES} />
          <div className="grid gap-4 lg:grid-cols-[1fr_22rem]">
            <SurfaceBox title="Audience" subheader="Last 12 weeks">
              <MetricAreaChart data={WEEKS} dataKey="value" label="Audience" height={260} />
            </SurfaceBox>
            <SurfaceBox title="Top accounts" subheader="By audience" className="hidden lg:flex">
              {ACCOUNTS.map((account, i) => (
                <ListRow
                  key={account.name}
                  leading={<RankNumber rank={i + 1} />}
                  title={
                    <span className="flex items-center gap-2">
                      <PlatformIcon platform={account.platform} />
                      {account.name}
                    </span>
                  }
                  trailing={<span className="font-mono text-small text-ink-muted">{account.value}</span>}
                />
              ))}
            </SurfaceBox>
          </div>
        </div>
      </div>
    </div>
  );
}
