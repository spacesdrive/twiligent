import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Refresh, Delete } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { AccountAvatar } from '@/components/platform';
import { accountName, accountPath } from '@/lib/accounts';
import { cn } from '@/lib/utils';
import Num from '@/components/Num';
import RelativeTime from '@/components/RelativeTime';
import { accountCardHandle, accountMetrics } from './accountManagerData';
import type { Platform } from '@shared/types/domain.ts';
import type { AppAccount } from '../../utils/formatters';

export interface AccountCardProps {
  acct: AppAccount;
  platform: Platform;
  refreshing: boolean;
  onRefresh: () => void;
  onDelete: () => void;
  // a platform's extra row above the actions, such as YouTube publishing
  extra?: React.ReactNode;
}

export default function AccountCard({ acct, platform, refreshing, onRefresh, onDelete, extra }: AccountCardProps) {
  const metrics = accountMetrics(platform, acct);
  return (
    <article className="flex flex-col gap-4 rounded-card border border-line bg-surface-raised p-4">
      <div className="flex items-center gap-3">
        <AccountAvatar account={acct} size="lg" showPlatform decorative />
        <div className="min-w-0 flex-1">
          <Link to={accountPath(acct)} className="block truncate text-sm font-semibold text-ink hover:underline">{accountName(acct)}</Link>
          <p className="truncate text-caption text-ink-faint">{accountCardHandle(acct)}</p>
        </div>
        <Tooltip>
          <TooltipTrigger render={<Button variant="ghost" size="icon-sm" render={<Link to={accountPath(acct)} aria-label={`Open analytics for ${accountName(acct)}`} />} />}>
            <ArrowUpRight />
          </TooltipTrigger>
          <TooltipContent>Open analytics</TooltipContent>
        </Tooltip>
      </div>

      <dl className="grid grid-cols-3 divide-x divide-divider rounded-control bg-surface-sunken/60 py-2.5">
        {metrics.map(([label, value]) => (
          <div key={label} className="flex flex-col items-center gap-0.5 px-2 text-center">
            <dt className="text-caption text-ink-faint">{label}</dt>
            <dd className="font-heading text-base font-semibold text-ink tabular-nums"><Num value={value} /></dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-ink-faint">
        {acct.lastUpdated && <span>Updated <RelativeTime date={acct.lastUpdated} /></span>}
      </div>

      {extra}

      <div className="mt-auto flex gap-2">
        <Button variant="outline" size="sm" className="flex-1" onClick={onRefresh} disabled={refreshing}>
          <Refresh data-icon="inline-start" className={cn(refreshing && 'animate-spin')} />
          {refreshing ? 'Refreshing' : 'Refresh'}<span className="sr-only"> {accountName(acct)}</span>
        </Button>
        <Tooltip>
          <TooltipTrigger render={<Button variant="ghost" size="icon-sm" onClick={onDelete} aria-label={`Remove ${accountName(acct)}`} className="ml-2 text-ink-muted hover:bg-danger-soft hover:text-danger" />}>
            <Delete />
          </TooltipTrigger>
          <TooltipContent>Remove account</TooltipContent>
        </Tooltip>
      </div>
    </article>
  );
}
