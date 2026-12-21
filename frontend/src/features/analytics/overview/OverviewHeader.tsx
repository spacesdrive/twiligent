import PageHeader from '@/components/PageHeader';
import DataFreshness from '@/components/DataFreshness';
import LiveStatus from '@/components/LiveStatus';
import { greetingTitle } from './greeting.ts';
import { overviewDescription, overviewTitle } from './overviewLabels.ts';
import type { OverviewAccountFields } from './overviewStats.ts';

export interface OverviewHeaderProps {
  accounts: OverviewAccountFields[];
  email: string | null | undefined;
  isSyncing: boolean;
  fetchedAt: string | null;
}

// the title states the finding; the greeting stays as the small line above it
export default function OverviewHeader({ accounts, email, isSyncing, fetchedAt }: OverviewHeaderProps) {
  return (
    <PageHeader
      eyebrow={greetingTitle(email)}
      title={overviewTitle(accounts)}
      description={
        <span className="flex flex-col gap-1">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{overviewDescription(accounts)}</span>
            {fetchedAt && <DataFreshness fetchedAt={fetchedAt} qualifier="oldest account" />}
          </span>
          <LiveStatus message={isSyncing ? 'Loading analytics for new accounts' : ''} visible={isSyncing} className="text-small text-ink-muted" />
        </span>
      }
    />
  );
}
