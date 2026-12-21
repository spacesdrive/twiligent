import { fmtNumFull } from '../../utils/formatters.ts';
import type { AutomationSummary } from './automationData.ts';

export interface AutomationFigureText {
  label: string;
  value: string | null;
  context: string;
  info: string;
}

// a whole percent of a part in a total; null when there is nothing to compare with
export function sharePercent(part: number, total: number): number | null {
  if (total <= 0) return null;
  return Math.round((part / total) * 100);
}

function shareText(part: number, total: number, of: string): string {
  const share = sharePercent(part, total);
  if (share === null) return `no ${of} yet`;
  return `${share === 0 && part > 0 ? '<1' : share}% of ${of}`;
}

// the title states what happened in the chosen period: problems first, then how much the rules answered
export function automationTitle(summary: AutomationSummary | null, periodLabel: string): string {
  if (!summary) return 'Instagram automation';
  const period = periodLabel.toLowerCase();
  if (summary.attention > 0) {
    return `${fmtNumFull(summary.attention)} ${summary.attention === 1 ? 'reply needs' : 'replies need'} your attention in the ${period}`;
  }
  if (summary.received === 0) return `No comments on accounts with an active rule in the ${period}`;
  return `Rules answered ${fmtNumFull(summary.matched)} of ${fmtNumFull(summary.received)} comments in the ${period}`;
}

// five figures, each with a comparison; the seven counts fold into them so the strip fits one row
export function automationFigures(summary: AutomationSummary | null): AutomationFigureText[] {
  const value = (n: number | undefined) => (n === undefined ? null : fmtNumFull(n));
  return [
    {
      label: 'Comments received',
      value: value(summary?.received),
      context: 'on active accounts',
      info: 'Comments on accounts with an active rule.',
    },
    {
      label: 'Keyword matches',
      value: value(summary?.matched),
      context: summary ? shareText(summary.matched, summary.received, 'comments') : '',
      info: 'Comments a rule answered.',
    },
    {
      label: 'Accepted by Instagram',
      value: value(summary?.accepted),
      context: summary ? shareText(summary.accepted, summary.matched, 'matches') : '',
      info: 'Private replies Instagram took. Instagram does not report whether they were read.',
    },
    {
      label: 'Public replies posted',
      value: value(summary?.publicPosted),
      context: summary ? shareText(summary.publicPosted, summary.matched, 'matches') : '',
      info: 'Replies posted under the comments.',
    },
    {
      label: 'Needs attention',
      value: value(summary?.attention),
      context: summary ? `${fmtNumFull(summary.waiting)} waiting, ${fmtNumFull(summary.rateLimited)} rate limited` : '',
      info: 'Private or public replies that failed or need review. Waiting means queued, sending or trying again; rate limited counts requests Instagram slowed down.',
    },
  ];
}
