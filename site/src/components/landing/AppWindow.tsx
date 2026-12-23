import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import {
  AltArrowDown,
  Bookmark,
  Calendar,
  Clapperboard,
  CloudUpload,
  Dashboard,
  Flash,
  Magnifer,
  Plane,
  PlaySquare,
  RefreshCircle,
  Scissors,
  Settings,
  Users,
} from '@/components/icons';
import type { Icon } from '@/components/icons';
import { Mark } from '@/components/brand';
import { PlatformMark } from '@/components/landing/PlatformMark';
import { DEMO_ACCOUNTS } from './sample';

export type AppPage =
  | 'Overview'
  | 'Videos'
  | 'Shorts'
  | 'Instagram content'
  | 'Tracked content'
  | 'Instagram publishing'
  | 'YouTube uploads'
  | 'Instagram automation'
  | 'Accounts'
  | 'Settings';

// the app's own sidebar, group for group and page for page (frontend/src/layout/navigation.ts)
const GROUPS: { label: string; items: { label: AppPage; icon: Icon }[] }[] = [
  {
    label: 'Analytics',
    items: [
      { label: 'Overview', icon: Dashboard },
      { label: 'Videos', icon: PlaySquare },
      { label: 'Shorts', icon: Scissors },
      { label: 'Instagram content', icon: Clapperboard },
      { label: 'Tracked content', icon: Bookmark },
    ],
  },
  {
    label: 'Publishing',
    items: [
      { label: 'Instagram publishing', icon: Plane },
      { label: 'YouTube uploads', icon: CloudUpload },
      { label: 'Instagram automation', icon: Flash },
    ],
  },
  {
    label: 'Manage',
    items: [
      { label: 'Accounts', icon: Users },
      { label: 'Settings', icon: Settings },
    ],
  },
];

function Sidebar({ page }: { page: AppPage }) {
  return (
    <div className="hidden w-[200px] shrink-0 flex-col border-r border-line bg-surface-sunken/50 md:flex">
      <div className="flex h-12 items-center gap-2 px-3.5">
        <Mark className="h-4" />
        <span className="ml-auto grid size-6 place-items-center rounded-md text-ink-faint">
          <Magnifer className="size-3.5" />
        </span>
      </div>
      <div className="flex flex-col gap-4 px-2 pt-1">
        {GROUPS.map(group => (
          <div key={group.label}>
            <p className="px-2 pb-1 text-[11px] text-ink-faint">{group.label}</p>
            {group.items.map(item => {
              const ItemIcon = item.icon;
              const active = item.label === page;
              return (
                <p
                  key={item.label}
                  className={cn(
                    'flex h-7 items-center gap-2 rounded-md px-2 text-[12.5px] whitespace-nowrap',
                    active ? 'bg-surface-hover font-medium text-ink' : 'text-ink-muted',
                  )}
                >
                  <ItemIcon className="size-3.5 shrink-0" />
                  {item.label}
                </p>
              );
            })}
          </div>
        ))}
        <div>
          <p className="px-2 pb-1 text-[11px] text-ink-faint">Your accounts</p>
          {DEMO_ACCOUNTS.map(account => (
            <p key={account.name} className="flex h-7 items-center gap-2 px-2 text-[12.5px] whitespace-nowrap text-ink-muted">
              <PlatformMark platform={account.platform} className="size-3.5 shrink-0" />
              <span className="truncate">{account.name}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

// a control in the title bar: a small bordered button with an icon, a label and a caret
export function BarButton({ icon: ItemIcon, children, caret = true }: { icon?: Icon; children: ReactNode; caret?: boolean }) {
  return (
    <span className="flex h-7 shrink-0 items-center gap-1.5 rounded-md border border-line bg-surface-raised px-2 text-[12.5px] whitespace-nowrap text-ink shadow-[0_1px_1px_rgb(0_0_0/0.03)]">
      {ItemIcon && <ItemIcon className="size-3.5 text-ink-muted" />}
      {children}
      {caret && <AltArrowDown className="size-3 text-ink-faint" />}
    </span>
  );
}

export interface AppWindowProps {
  page: AppPage;
  // the controls on the left of the title bar; the account and period pickers when left out
  controls?: ReactNode;
  // the controls on the right of the title bar
  actions?: ReactNode;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}

// the Twiligent dashboard as it looks signed in: the page list, a 48 px title bar, then the page
export function AppWindow({ page, controls, actions, className, bodyClassName, children }: AppWindowProps) {
  return (
    <div className={cn('flex h-full min-h-0 bg-surface-raised text-left', className)}>
      <Sidebar page={page} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-4">
          <p className="mr-2 text-[13px] font-medium whitespace-nowrap text-ink">{page}</p>
          <div className="flex min-w-0 items-center gap-2 overflow-hidden">
            {controls ?? (
              <>
                <BarButton icon={Users}>All accounts</BarButton>
                <BarButton icon={Calendar}>Last 28 days</BarButton>
              </>
            )}
          </div>
          <div className="ml-auto hidden items-center gap-2 sm:flex">
            {actions ?? (
              <BarButton icon={RefreshCircle} caret={false}>
                Refresh
              </BarButton>
            )}
          </div>
        </div>
        <div className={cn('min-h-0 flex-1 overflow-hidden p-5', bodyClassName)}>{children}</div>
      </div>
    </div>
  );
}

// a page's opening: a title that says what the numbers show, and one quiet line under it
export function PageLead({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <p className="text-[16px] leading-6 font-medium tracking-[-0.01em] text-ink">{title}</p>
      <p className="mt-0.5 text-[12.5px] leading-5 text-ink-muted">{text}</p>
    </div>
  );
}
