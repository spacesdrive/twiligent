import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

interface StepDef {
  label: string;
  // the sections the step covers, first to last
  ids: string[];
}

const STEPS: StepDef[] = [
  { label: 'Measure', ids: ['measure'] },
  { label: 'Compare', ids: ['compare', 'track'] },
  { label: 'Publish', ids: ['publish'] },
  { label: 'Reply', ids: ['reply'] },
];

// the line on screen a section must cross to count as being read, as a share of the window's height
const READ_LINE = 0.6;

// the reference's step bar: four pills stuck to the bottom of the window while the feature sections scroll by, each
// filling as its sections pass the reading line; it is a sticky last child, so it shows only beside those sections
export function StepNav() {
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState(-1);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * READ_LINE;
      let current = -1;
      STEPS.forEach((step, i) => {
        const first = document.getElementById(step.ids[0]);
        const last = document.getElementById(step.ids[step.ids.length - 1]);
        if (!first || !last) return;
        const top = first.getBoundingClientRect().top;
        const bottom = last.getBoundingClientRect().bottom;
        const progress = Math.min(1, Math.max(0, (line - top) / (bottom - top)));
        const fill = fills.current[i];
        if (fill) fill.style.transform = `scaleX(${progress})`;
        if (top < line) current = i;
      });
      const firstTop = document.getElementById(STEPS[0].ids[0])?.getBoundingClientRect().top ?? Infinity;
      const lastIds = STEPS[STEPS.length - 1].ids;
      const lastBottom = document.getElementById(lastIds[lastIds.length - 1])?.getBoundingClientRect().bottom ?? 0;
      setShown(firstTop < window.innerHeight * 0.9 && lastBottom > line);
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav
      aria-label="Sections"
      className={cn(
        'pointer-events-none sticky bottom-3 z-30 transition-[opacity,translate] duration-300 ease-(--ease-panel) motion-reduce:transition-none md:bottom-5',
        shown ? 'opacity-100' : 'translate-y-2 opacity-0',
      )}
    >
      <div className="container-wide">
        <ol className="grid grid-cols-4 gap-1.5 md:gap-2 md:px-2">
          {STEPS.map((step, i) => (
            <li key={step.label}>
              <a
                href={`#${step.ids[0]}`}
                aria-current={i === active ? 'step' : undefined}
                tabIndex={shown ? 0 : -1}
                className={cn(
                  'relative flex h-11 items-center gap-1.5 overflow-hidden rounded-lg bg-surface-sunken/90 px-2.5 text-[13px] backdrop-blur-md md:h-8 md:gap-2 md:px-3 md:text-[14px]',
                  shown && 'pointer-events-auto',
                  i === active ? 'text-ink' : 'text-ink-muted',
                )}
              >
                <span
                  ref={el => {
                    fills.current[i] = el;
                  }}
                  aria-hidden="true"
                  className="absolute inset-0 origin-left bg-surface-hover"
                  style={{ transform: 'scaleX(0)' }}
                />
                <span className="relative text-ink-faint tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span className="relative truncate">{step.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
