import FigureStrip from '@/components/FigureStrip';
import type { AutomationSummary } from './automationData.ts';
import { automationFigures } from './automationInsights.ts';

interface AutomationMetricsProps {
  summary: AutomationSummary | null;
  loading: boolean;
}

// counts for the chosen period, account and rule; accepted means Instagram took the reply, not that it was read
export default function AutomationMetrics({ summary, loading }: AutomationMetricsProps) {
  const figures = automationFigures(summary).map(({ label, value, context, info }) => ({ label, value, context: context || undefined, info }));
  return <FigureStrip figures={figures} loading={loading} />;
}
