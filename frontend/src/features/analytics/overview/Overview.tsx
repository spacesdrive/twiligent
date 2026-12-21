import { Alert, AlertAction, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import FilterBar from '@/components/FilterBar';
import FigureStrip from '@/components/FigureStrip';
import type { Figure } from '@/components/FigureStrip';
import Num from '@/components/Num';
import RefreshButton from '@/components/RefreshButton';
import Section from '@/components/Section';
import { useUrlChoice } from '@/hooks/use-url-state';
import { useAppContext } from '../../../context/AppContext';
import { useAuth } from '../../../context/AuthContext';
import { metricTabsOf } from './overviewLabels.ts';
import { oldestFetchedAt } from './overviewStats.ts';
import type { AccountCache } from './overviewStats.ts';
import { useOverviewData } from './useOverviewData';
import { useOverviewStats } from './useOverviewStats';
import OverviewHeader from './OverviewHeader';
import QuickActions from './QuickActions';
import GettingStarted from './GettingStarted';
import AudienceTab from './AudienceTab';
import ViewsTab from './ViewsTab';
import ContentTab from './ContentTab';
import AccountsTab from './AccountsTab';
import CommentsTab from './CommentsTab';
import LikesTab from './LikesTab';

const OVERVIEW_TABS = ['audience', 'views', 'content', 'accounts', 'comments', 'likes'] as const;

type OverviewTab = typeof OVERVIEW_TABS[number];

// the account count already sits in the description, so the strip keeps the five measures
const FIGURE_TABS = new Set(['audience', 'views', 'content', 'comments', 'likes']);

export default function Overview() {
  const { accounts, loading: refreshingAll, refreshAll } = useAppContext();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useUrlChoice<OverviewTab>('tab', OVERVIEW_TABS, 'audience');
  const { overviewData, overviewLoading, loaded, error, retry, isSyncing } = useOverviewData(accounts);
  const stats = useOverviewStats(accounts, overviewData);
  const fetchedAt = oldestFetchedAt(overviewData.analyticsCache as AccountCache);
  const tabs = metricTabsOf(accounts, stats, isSyncing);
  const figures: Figure[] = tabs
    .filter(tab => FIGURE_TABS.has(tab.value))
    .map(tab => ({ label: tab.label, value: <Num value={tab.figure} />, context: tab.detail }));
  const firstLoad = overviewLoading && !loaded;

  return (
    <>
      <FilterBar
        actions={<RefreshButton refreshing={refreshingAll} onRefresh={refreshAll} disabled={accounts.length === 0} target="all accounts" />}
      >
        <QuickActions />
      </FilterBar>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <OverviewHeader accounts={accounts} email={user?.email} isSyncing={isSyncing} fetchedAt={fetchedAt} />

          {error && (
            <Alert variant="destructive" role="alert">
              <AlertDescription>
                {error} {loaded ? 'The figures below are from the last successful load.' : 'Figures from cached analytics are missing below until it loads.'}
              </AlertDescription>
              <AlertAction><Button size="xs" variant="outline" onClick={retry}>Try again</Button></AlertAction>
            </Alert>
          )}

          {accounts.length > 0 && (
            <FigureStrip
              loading={firstLoad}
              figures={firstLoad ? figures.map(figure => ({ label: figure.label, value: null })) : figures}
              aria-busy={overviewLoading}
            />
          )}
        </div>

        {accounts.length === 0 ? (
          <GettingStarted />
        ) : (
          <Tabs value={activeTab} onValueChange={value => setActiveTab(value as OverviewTab)} className="gap-0">
            <Section
              title="Details"
              description="Each measure by platform, account and category"
              tabs={
                <TabsList aria-label="Overview metrics" className="w-full overflow-x-auto">
                  {tabs.map(tab => <TabsTrigger key={tab.value} value={tab.value}>{tab.label}</TabsTrigger>)}
                </TabsList>
              }
            >
              <div aria-busy={overviewLoading}>
                <TabsContent value="audience" className="flex flex-col gap-4"><AudienceTab stats={stats} /></TabsContent>
                <TabsContent value="views" className="flex flex-col gap-4"><ViewsTab stats={stats} isSyncing={isSyncing} /></TabsContent>
                <TabsContent value="content" className="flex flex-col gap-4"><ContentTab stats={stats} /></TabsContent>
                <TabsContent value="accounts" className="flex flex-col gap-4"><AccountsTab accounts={stats.byAudience} /></TabsContent>
                <TabsContent value="comments" className="flex flex-col gap-4"><CommentsTab stats={stats} /></TabsContent>
                <TabsContent value="likes" className="flex flex-col gap-4"><LikesTab stats={stats} /></TabsContent>
              </div>
            </Section>
          </Tabs>
        )}
      </div>
    </>
  );
}
