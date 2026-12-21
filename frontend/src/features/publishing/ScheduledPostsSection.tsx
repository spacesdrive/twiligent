import { AlertCircle, Calendar, Refresh, Delete } from '@/components/icons';

import { Alert, AlertAction, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Section from '@/components/Section';
import SurfaceBox from '@/components/SurfaceBox';
import FilterChips from '@/components/FilterChips';
import { EmptyState } from '@/components/StateViews';
import LiveStatus from '@/components/LiveStatus';
import { cn } from '@/lib/utils';
import OverdueAlert from './OverdueAlert';
import ScheduledPostRow from './ScheduledPostRow';
import { filterScheduledPosts, overduePostsOf, scheduledStatusChips } from './scheduleHelpers.ts';
import type { AppAccount } from '../../utils/formatters';
import type { ScheduledPostRemoval } from './useScheduledPostDelete';
import type { ScheduledPostEditor } from './useScheduledPostEdit';
import type { ScheduledPostsState } from './useScheduledPosts';

interface ScheduledPostsSectionProps {
  schedule: ScheduledPostsState;
  editor: ScheduledPostEditor;
  removal: ScheduledPostRemoval;
  igAccounts: AppAccount[];
}

function ScheduledPostsHeader() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead className="w-10 text-right">#</TableHead>
        <TableHead>Account</TableHead>
        <TableHead>Type</TableHead>
        <TableHead className="min-w-48">Caption</TableHead>
        <TableHead className="min-w-40">Scheduled for</TableHead>
        <TableHead className="min-w-40">Published</TableHead>
        <TableHead>Status</TableHead>
        <TableHead className="min-w-40">Error</TableHead>
        <TableHead className="text-right"><span className="sr-only">Actions</span></TableHead>
      </TableRow>
    </TableHeader>
  );
}

export default function ScheduledPostsSection({ schedule, editor, removal, igAccounts }: ScheduledPostsSectionProps) {
  const { scheduledPosts, statusFilter } = schedule;
  const filteredScheduled = filterScheduledPosts(scheduledPosts, statusFilter);
  const overdueCount = overduePostsOf(scheduledPosts).length;
  return (
    <Section
      title="Scheduled posts"
      description="Posts waiting to go out, and the history of ones that already did."
      actions={
        <>
          <Button size="sm" variant="outline" onClick={schedule.loadScheduledPosts} disabled={schedule.loading}>
            <Refresh data-icon="inline-start" className={cn(schedule.loading && 'animate-spin')} />
            {schedule.loading ? 'Refreshing' : 'Refresh'}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => removal.setConfirmDeleteAll(true)} className="hover:bg-danger-soft hover:text-danger"><Delete data-icon="inline-start" />Delete all</Button>
        </>
      }
      tabs={<FilterChips label="Status" options={scheduledStatusChips(scheduledPosts)} value={statusFilter} onChange={schedule.setStatusFilter} />}
    >
      <div className="flex flex-col gap-3">
      {schedule.loadError && (
        <Alert variant="destructive" role="alert">
          <AlertCircle />
          <AlertDescription><span className="sr-only">Error: </span>{schedule.loadError}</AlertDescription>
          <AlertAction><Button size="sm" variant="outline" onClick={schedule.loadScheduledPosts}>Try again</Button></AlertAction>
        </Alert>
      )}
      <LiveStatus message={`${filteredScheduled.length} ${filteredScheduled.length === 1 ? 'post' : 'posts'} shown`} />
      {overdueCount > 0 && <OverdueAlert count={overdueCount} />}
      <SurfaceBox content={false}>
        <Table>
          <ScheduledPostsHeader />
          <TableBody>
            {filteredScheduled.map((post, index) => (
              <ScheduledPostRow
                key={post.id}
                post={post}
                position={index + 1}
                account={igAccounts.find(account => account.id === post.accountId)}
                editor={editor}
                onDelete={removal.deleteScheduled}
              />
            ))}
            {filteredScheduled.length === 0 && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={9}>
                  <EmptyState
                    compact
                    icon={<Calendar />}
                    title={`No ${statusFilter} posts`}
                    description="Choose another status to see other posts."
                    action={<Button size="sm" variant="outline" onClick={() => schedule.setStatusFilter('all')}>Show all posts</Button>}
                  />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </SurfaceBox>
      </div>
    </Section>
  );
}
