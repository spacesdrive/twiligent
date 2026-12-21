import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { pageRangeLabel } from '@/lib/library';
import { cn } from '@/lib/utils';

export interface PagerProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  total: number;
  shown: number;
  pageSize?: number;
  noun?: string;
  // the element that holds the results; a page change moves focus there so the new page is read from the top
  resultsId?: string;
  className?: string;
}

export default function Pager({ page, pageCount, onPageChange, total, shown, pageSize, noun = 'items', resultsId, className }: PagerProps) {
  const label = pageRangeLabel({ page, pageCount, total, shown, pageSize, noun });

  const goTo = (next: number) => {
    onPageChange(next);
    if (!resultsId) return;
    requestAnimationFrame(() => {
      const results = document.getElementById(resultsId);
      if (!results) return;
      // scroll only the content area: scrollIntoView would also move the frames around it
      const main = document.getElementById('main-content');
      if (main) main.scrollTo({ top: results.getBoundingClientRect().top - main.getBoundingClientRect().top + main.scrollTop - 16 });
      else results.scrollIntoView({ block: 'start' });
      results.focus({ preventScroll: true });
    });
  };

  if (pageCount <= 1) {
    return (
      <p role="status" aria-live="polite" className={cn('text-small text-ink-faint', className)}>
        {total > 0 ? label : ''}
      </p>
    );
  }
  return (
    <nav aria-label="Pagination" className={cn('flex flex-1 flex-wrap items-center justify-between gap-3', className)}>
      <p role="status" aria-live="polite" className="text-small text-ink-faint">{label}</p>
      <div className="flex items-center gap-1">
        <Button variant="outline" size="icon-sm" onClick={() => goTo(1)} disabled={page <= 1} aria-label="First page">
          <ChevronsLeft />
        </Button>
        <Button variant="outline" size="icon-sm" onClick={() => goTo(page - 1)} disabled={page <= 1} aria-label="Previous page">
          <ChevronLeft />
        </Button>
        <span className="min-w-20 text-center text-small text-ink-muted tabular-nums">
          Page {page} of {pageCount}
        </span>
        <Button variant="outline" size="icon-sm" onClick={() => goTo(page + 1)} disabled={page >= pageCount} aria-label="Next page">
          <ChevronRight />
        </Button>
        <Button variant="outline" size="icon-sm" onClick={() => goTo(pageCount)} disabled={page >= pageCount} aria-label="Last page">
          <ChevronsRight />
        </Button>
      </div>
    </nav>
  );
}
