import { useRef } from 'react';
import type { CSSProperties } from 'react';
import { useInView } from 'motion/react';
import { cn } from '@/lib/cn';
import { Chart, CheckCircle, CloseCircle, List, Plug } from '@/components/icons';
import { ClaudeIcon } from '@/components/marks';
import type { Icon } from '@/components/icons';
import { Band } from '../kit';
import { Reveal } from '../Reveal';

interface Step {
  icon: Icon;
  text: string;
  detail?: string;
  struck?: boolean;
  thinking?: boolean;
}

// what Claude does with the Twiligent tools to answer one question, step by step, as the reference streams an agent
const STEPS: Step[] = [
  { icon: Plug, text: 'Used Twiligent', detail: 'list_accounts' },
  { icon: Chart, text: 'Read 28 days of YouTube analytics', detail: '2 channels' },
  { icon: List, text: 'Compared 46 Shorts' },
  { icon: CloseCircle, text: 'Left out Why your rice is gummy', detail: 'Posted 2 days ago, too early to compare', struck: true },
  { icon: CheckCircle, text: 'Writing the answer', thinking: true },
];

// a faint dashed grid behind the conversation that fades out toward the statement
function DashedGrid() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 size-full [mask-image:linear-gradient(to_bottom,black_40%,transparent_75%)]"
    >
      <defs>
        <pattern id="mission-grid" width="90" height="90" patternUnits="userSpaceOnUse">
          <path d="M90 0V90M0 90H90" fill="none" stroke="var(--line)" strokeDasharray="4 4" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#mission-grid)" />
    </svg>
  );
}

export function Mission() {
  const chat = useRef<HTMLDivElement>(null);
  const seen = useInView(chat, { once: true, amount: 0.6 });
  return (
    <Band id="mission" labelledBy="mission-heading" innerClassName="overflow-hidden">
      <DashedGrid />
      <div className="relative flex flex-col items-center px-5 pt-12 pb-28 md:pt-14 md:pb-40">
        <div
          ref={chat}
          role="img"
          aria-label="Claude answers which Shorts brought in the most subscribers this month: it uses Twiligent to list the accounts, reads 28 days of YouTube analytics, compares 46 Shorts and leaves out one posted two days ago."
          className="w-full max-w-[31rem]"
        >
          <div aria-hidden="true">
            <p
              className={cn(
                'ml-auto w-fit rounded-full bg-surface-hover px-3.5 py-2 text-[15px] leading-5 text-ink-muted',
                seen ? 'step-in' : 'opacity-0',
              )}
            >
              Which Shorts brought in the most subscribers this month?
            </p>
            <div className="mt-6 flex gap-3">
              <span className={cn('mt-0.5 shrink-0 text-claude', seen ? 'step-in' : 'opacity-0')}>
                <ClaudeIcon className="size-[18px]" />
              </span>
              <ol className="relative flex flex-col gap-3.5">
                <span aria-hidden="true" className="absolute top-3 bottom-3 left-[7px] border-l border-line" />
                {STEPS.map((step, i) => {
                  const StepIcon = step.icon;
                  return (
                    <li
                      key={step.text}
                      className={cn('relative flex items-center gap-2.5 text-[14px] leading-5', seen ? 'step-in' : 'opacity-0')}
                      style={{ '--delay': `${400 + i * 550}ms` } as CSSProperties}
                    >
                      <span className="relative bg-surface text-ink-faint">
                        <StepIcon className="size-[15px]" />
                      </span>
                      <span
                        className={cn(
                          'whitespace-nowrap',
                          step.struck ? 'text-ink-muted line-through' : 'text-ink-muted',
                          step.thinking && 'text-shimmer',
                        )}
                      >
                        {step.text}
                      </span>
                      {step.detail && <span className="truncate text-ink-faint">{step.detail}</span>}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
        <Reveal className="mt-28 md:mt-40">
          <h2
            id="mission-heading"
            className="display max-w-[40rem] text-center text-[22px] leading-[26px] tracking-[-0.02em] md:text-[24px] md:leading-[28.8px]"
          >
            <span className="text-ink">Every channel you run, in one place you own.</span>
            <br />
            <span className="text-ink-muted">So you, your team and Claude read the same numbers.</span>
          </h2>
        </Reveal>
      </div>
    </Band>
  );
}
