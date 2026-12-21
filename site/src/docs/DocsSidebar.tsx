import { Link } from 'react-router';
import { cn } from '@/lib/cn';
import type { DocEntry, DocTab } from './nav';

export interface DocsSidebarProps {
  tab: DocTab;
  current: DocEntry | undefined;
  onNavigate?: () => void;
}

// the groups and pages of the open tab, as in the Activepieces docs: a label per group and an icon per page
export function DocsSidebar({ tab, current, onNavigate }: DocsSidebarProps) {
  return (
    <nav aria-label={`${tab.label} pages`} className="flex flex-col gap-4">
      {tab.groups.map(group => (
        <div key={group.label}>
          <p className="flex h-7 items-center px-2.5 text-[13px] leading-[18px] font-medium text-ink-muted">{group.label}</p>
          <ul className="flex flex-col gap-0.5">
            {group.pages.map(page => {
              const Icon = page.icon;
              const active = current?.slug === page.slug;
              return (
                <li key={page.slug}>
                  <Link
                    to={page.slug ? `/docs/${page.slug}` : '/docs'}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'group/row flex min-h-8 items-center gap-2 rounded-control px-2.5 py-1 text-sm font-medium transition-colors duration-150',
                      active
                        ? 'bg-accent-soft text-ink'
                        : 'text-ink hover:bg-surface-sunken',
                    )}
                  >
                    <Icon className={cn('size-[15px] shrink-0 transition-[color,transform] duration-200 group-hover/row:-translate-y-px motion-reduce:group-hover/row:translate-y-0', active ? 'text-ink' : 'text-ink-muted')} />
                    {page.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
