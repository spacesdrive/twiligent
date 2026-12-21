import React, { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSmoothTheme } from '@/hooks/use-smooth-theme';
import {
  Search, Tag, Settings, LogOut, Sun, Moon, Monitor, ChevronsUpDown, BookOpen, ChevronDown, ChevronUp, ChevronRight, PanelLeftClose,
} from 'lucide-react';
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from '@/components/ui/sidebar';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Logo } from '@/components/brand/Logo';
import { AccountAvatar } from '@/components/platform';
import { cn } from '@/lib/utils';
import { accountName, accountPath } from '@/lib/accounts';
import { NAV_GROUPS, currentNavPath } from './navigation';
import type { NavGroup } from './navigation';
import { shortcutLabel } from './shortcuts';
import { useAppContext } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { docsUrl } from '@/lib/docs';

// long account or category lists would push Settings far down, so each shows this many until expanded
const LIST_CAP = 6;

export interface AppSidebarProps {
  categories: string[];
  onOpenPalette: () => void;
  onSignOut: () => void;
}

interface DynamicLink {
  key: string;
  path: string;
  label: string;
  icon: ReactNode;
}

type RenderNavLink = (path: string, label: string, children: ReactNode) => ReactNode;

function categoryPath(category: string): string {
  return `/tracked-content/category/${encodeURIComponent(category)}`;
}

export default function AppSidebar({ categories, onOpenPalette, onSignOut }: AppSidebarProps) {
  const location = useLocation();
  const { accounts } = useAppContext();
  const { setOpenMobile, toggleSidebar, isMobile } = useSidebar();

  const accountLinks: DynamicLink[] = accounts.map(account => ({
    key: account.id,
    path: accountPath(account),
    label: accountName(account),
    icon: <AccountAvatar account={account} size="xs" decorative />,
  }));
  const categoryLinks: DynamicLink[] = categories.map(category => ({
    key: category,
    path: categoryPath(category),
    label: category,
    icon: <Tag />,
  }));
  const activePath = currentNavPath([...accountLinks, ...categoryLinks].map(link => link.path), location.pathname);

  const nav: RenderNavLink = (path, label, children) => (
    <SidebarMenuButton
      isActive={path === activePath}
      aria-current={path === activePath ? 'page' : undefined}
      render={<Link to={path} onClick={() => setOpenMobile(false)} />}
    >
      {children}
    </SidebarMenuButton>
  );

  const staticGroup = (group: NavGroup, first = false) => (
    <FoldGroup key={group.label} label={group.label} first={first}>
      {group.items.map(item => {
        const Icon = item.icon;
        return (
          <SidebarMenuItem key={item.path}>
            {nav(item.path, item.label, <><Icon /><span>{item.label}</span></>)}
          </SidebarMenuItem>
        );
      })}
    </FoldGroup>
  );

  // Manage (Accounts, Settings) closes the list, after the lists that grow with the person's data
  const manageGroup = NAV_GROUPS[NAV_GROUPS.length - 1];
  const mainGroups = NAV_GROUPS.slice(0, -1);
  const searchLabel = `Search (${shortcutLabel('K')})`;
  const hideLabel = isMobile ? 'Close the page list' : `Hide the page list (${shortcutLabel('B')})`;

  return (
    <Sidebar collapsible="offcanvas" className="border-r border-line">
      <SidebarHeader className="h-(--topbar-h) shrink-0 flex-row items-center gap-1 border-b border-line px-3 py-0">
        <Link to="/" aria-label="Twiligent overview" className="mr-auto flex h-8 items-center gap-2 rounded-row px-1">
          <Logo variant="mark" className="h-[22px]" />
          <Logo variant="wordmark" className="h-3.5" />
        </Link>
        <HeaderButton label={searchLabel} onClick={onOpenPalette}><Search /></HeaderButton>
        <HeaderButton label={hideLabel} onClick={toggleSidebar}><PanelLeftClose /></HeaderButton>
      </SidebarHeader>

      <SidebarContent className="gap-0 px-3 pt-3 pb-8 mask-b-from-[calc(100%-2rem)] mask-b-to-100%">
        <nav aria-label="Main" className="flex flex-col">
          {mainGroups.map((group, index) => staticGroup(group, index === 0))}
          <CappedGroup label="Your accounts" noun="accounts" links={accountLinks} activePath={activePath} renderLink={nav} />
          <CappedGroup label="Categories" noun="categories" links={categoryLinks} activePath={activePath} renderLink={nav} />
          {staticGroup(manageGroup)}
        </nav>
      </SidebarContent>

      <SidebarFooter className="border-t border-line p-2">
        <UserMenu onSignOut={onSignOut} />
      </SidebarFooter>
    </Sidebar>
  );
}

function HeaderButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" size="icon" onClick={onClick} aria-label={label} className="pointer-coarse:size-11" />}>
        {children}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

interface FoldGroupProps {
  label: string;
  first?: boolean;
  children: ReactNode;
}

// a group folds by its name; the arrow turns in 200 ms while the rows close in 250 ms
function FoldGroup({ label, first = false, children }: FoldGroupProps) {
  const [open, setOpen] = useState(true);
  const rowsId = useId();
  return (
    <SidebarGroup className={cn('p-0', !first && 'mt-4')}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={rowsId}
        onClick={() => setOpen(value => !value)}
        className="flex h-7 w-full items-center gap-1 rounded-row px-2 text-left text-small font-medium text-ink-faint transition-colors duration-(--duration-fast) hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring max-md:h-11"
      >
        {label}
        <ChevronRight
          className={cn('size-3 stroke-2 transition-transform duration-(--duration-fold) ease-(--ease-out)', open && 'rotate-90')}
          aria-hidden="true"
        />
      </button>
      <div
        id={rowsId}
        className={cn(
          'grid transition-[grid-template-rows] duration-(--duration-expand) ease-(--ease-out)',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="min-h-0 overflow-hidden" inert={!open}>
          <SidebarMenu className="gap-0.5 pt-0.5">{children}</SidebarMenu>
        </div>
      </div>
    </SidebarGroup>
  );
}

interface CappedGroupProps {
  label: string;
  noun: string;
  links: DynamicLink[];
  activePath: string | null;
  renderLink: RenderNavLink;
}

// the current page stays visible even when it sits past the cap
function CappedGroup({ label, noun, links, activePath, renderLink }: CappedGroupProps) {
  const [expanded, setExpanded] = useState(false);
  if (links.length === 0) return null;
  const overCap = links.length > LIST_CAP;
  const shown = !overCap || expanded
    ? links
    : links.filter((link, index) => index < LIST_CAP || link.path === activePath);
  const toggleLabel = expanded ? `Show fewer ${noun}` : `Show all ${links.length} ${noun}`;

  return (
    <FoldGroup label={label}>
      {shown.map(link => (
        <SidebarMenuItem key={link.key}>
          {renderLink(link.path, link.label, <>{link.icon}<span>{link.label}</span></>)}
        </SidebarMenuItem>
      ))}
      {overCap && (
        <SidebarMenuItem>
          <SidebarMenuButton aria-expanded={expanded} onClick={() => setExpanded(value => !value)} className="text-ink-muted">
            {expanded ? <ChevronUp /> : <ChevronDown />}
            <span>{toggleLabel}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      )}
    </FoldGroup>
  );
}

function UserMenu({ onSignOut }: { onSignOut: () => void }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { theme, setTheme } = useSmoothTheme();
  const email = user?.email ?? '';
  const initial = email[0]?.toUpperCase() ?? 'T';

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<SidebarMenuButton size="lg" className="h-11 data-popup-open:bg-surface-selected" />}
          >
            <Avatar className="size-7" aria-hidden="true">
              <AvatarFallback className="bg-surface-selected text-caption font-semibold text-ink">{initial}</AvatarFallback>
            </Avatar>
            <span className="flex min-w-0 flex-1 flex-col text-left">
              <span className="truncate text-sm font-medium text-ink">{email.split('@')[0] || 'Account'}</span>
              <span className="truncate text-small text-ink-faint">{email}</span>
            </span>
            <ChevronsUpDown className="size-[15px]! text-ink-faint" />
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-(--anchor-width) min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Theme</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
                <DropdownMenuRadioItem value="light"><Sun />Light</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="dark"><Moon />Dark</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="system"><Monitor />Match system</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate('/settings')}><Settings />Settings</DropdownMenuItem>
            <DropdownMenuItem onClick={() => window.open(docsUrl(), '_blank', 'noopener')}>
              <BookOpen />Documentation<span className="sr-only"> (opens in a new tab)</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onSignOut}><LogOut />Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
