import { useId } from 'react';
import { cn } from '@/lib/cn';
import { Flash } from '@/components/icons';

export interface LineSeries {
  values: number[];
  // a chart token such as var(--chart-1)
  color: string;
  dashed?: boolean;
  fill?: boolean;
}

export interface LineChartProps {
  series: LineSeries[];
  // labels down the left edge, top first
  ticks?: string[];
  // labels along the bottom
  labels?: string[];
  // indexes to mark with a pin above the line, such as the day a rule was turned on
  markers?: { index: number; count: number }[];
  className?: string;
  // starts the line drawing in from the left
  play?: boolean;
}

const W = 600;
const H = 200;

function pointsFor(values: number[], min: number, max: number): [number, number][] {
  const span = max - min || 1;
  return values.map((v, i) => [(i / (values.length - 1)) * W, H - ((v - min) / span) * (H - 16) - 8]);
}

// a smooth line through the points: each bend uses the neighbours' slope, so the curve never overshoots a point
function smoothPath(points: [number, number][]): string {
  return points
    .map(([x, y], i) => {
      if (i === 0) return `M${x},${y}`;
      const [px, py] = points[i - 1];
      const cx = (px + x) / 2;
      return `C${cx},${py} ${cx},${y} ${x},${y}`;
    })
    .join(' ');
}

// the pictures' line chart: hairline grid, soft lines in the chart colours, a dashed line for the comparison
export function LineChart({ series, ticks, labels, markers, className, play = true }: LineChartProps) {
  const all = series.flatMap(s => s.values);
  const min = Math.min(...all) * 0.96;
  const max = Math.max(...all) * 1.02;
  const first = series[0];
  // useId's characters are not valid in an SVG url() reference, so only its letters and digits are kept
  const fillId = `fill${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <div className={cn('flex h-full min-h-0 flex-col', className)}>
      <div className="relative flex min-h-0 flex-1 gap-3">
        {ticks && (
          <div className="flex shrink-0 flex-col justify-between py-1 text-[11px] text-ink-faint tabular-nums">
            {ticks.map(t => (
              <span key={t}>{t}</span>
            ))}
          </div>
        )}
        <div className="relative min-w-0 flex-1">
          <div className="absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3].map(i => (
              <span key={i} className="block border-t border-dashed border-line" />
            ))}
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className={cn('absolute inset-0 size-full overflow-visible', play && 'lines-draw')}
          >
            <defs>
              <linearGradient id={fillId} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor={first.color} stopOpacity="0.14" />
                <stop offset="100%" stopColor={first.color} stopOpacity="0" />
              </linearGradient>
            </defs>
            {series.map((s, i) => {
              const path = smoothPath(pointsFor(s.values, min, max));
              return (
                <g key={i}>
                  {s.fill && <path d={`${path} L${W},${H} L0,${H} Z`} fill={`url(#${fillId})`} />}
                  <path
                    d={path}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={1.75}
                    strokeDasharray={s.dashed ? '4 4' : undefined}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              );
            })}
          </svg>
          {markers?.map(m => {
            const [x, y] = pointsFor(first.values, min, max)[m.index];
            return (
              <span
                key={m.index}
                className="absolute flex -translate-x-1/2 -translate-y-full flex-col items-center"
                style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
              >
                <span className="flex h-6 items-center gap-1 rounded-[5px] border border-line bg-surface-raised px-1.5 text-[12px] text-ink shadow-sm">
                  <Flash className="size-3.5 text-afterglow-text" />
                  {m.count}
                </span>
                <span className="h-3 border-l border-dashed border-line-strong" />
              </span>
            );
          })}
        </div>
      </div>
      {labels && (
        <div className={cn('mt-2 flex justify-between text-[11px] text-ink-faint', ticks && 'pl-9')}>
          {labels.map(l => (
            <span key={l}>{l}</span>
          ))}
        </div>
      )}
    </div>
  );
}
