import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { cn } from '@/lib/cn';
import { Add } from '@/components/icons';
import { Band, TextLink } from '../kit';
import { Reveal } from '../Reveal';

const INLINE_LINK = 'font-medium text-ink underline underline-offset-4 hover:text-ink-muted';

// the answers follow the docs FAQ, so the site and the docs agree; the YouTube answer covers YouTube publishing
const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: 'What does running an instance cost?',
    a: 'For a small team, nothing. Supabase, Cloudflare, Cloudinary and Upstash free plans cover typical use, and the YouTube and Instagram APIs are free.',
  },
  {
    q: 'How fresh is the data?',
    a: 'Data is fetched when you open a page or choose Refresh, and cached for a short time when Redis is set up. Instagram tokens are renewed nightly.',
  },
  {
    q: 'Does Twiligent publish to YouTube?',
    a: (
      <>
        Yes. Connect a channel with Google on the Accounts page, then queue videos and Shorts on the YouTube uploads page
        with a title, description, tags, visibility or a publish time. An instance owner turns it on once; see{' '}
        <Link to="/docs/self-host/youtube-publishing" className={INLINE_LINK}>
          YouTube publishing
        </Link>
        .
      </>
    ),
  },
  {
    q: 'Do I need my own Supabase project?',
    a: "Only if you run your own instance. Members of someone else's instance use theirs.",
  },
  {
    q: "Why can't I connect my Instagram account?",
    a: (
      <>
        It must be a Business or Creator account, and while the instance's Meta app is in development mode it must be
        added as a tester. See{' '}
        <Link to="/docs/use/connect-accounts" className={INLINE_LINK}>
          Connect your accounts
        </Link>
        .
      </>
    ),
  },
  {
    q: 'Do I need GitHub to schedule posts?',
    a: 'No. Members never do. Administrators only need the deployed Worker; the GitHub workflow is an optional backup.',
  },
];

function Question({ q, a, open, onToggle }: { q: string; a: ReactNode; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li className="border-b border-line">
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex min-h-[70px] w-full items-center justify-between gap-6 py-4 text-left text-base leading-[22.4px] font-medium text-ink"
        >
          {q}
          <Add
            className={cn(
              'size-4 shrink-0 text-ink-muted transition-transform duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none',
              open ? 'rotate-45' : 'rotate-0',
            )}
          />
        </button>
      </h3>
      {/* the panel stays in the page so its height can animate; inert keeps a closed answer out of reach */}
      <div
        id={`${id}-panel`}
        inert={!open}
        className={cn(
          'grid transition-[grid-template-rows] duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <p className="pb-6 text-base leading-6 text-ink-muted">{a}</p>
        </div>
      </div>
    </li>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Band id="faq" labelledBy="faq-heading">
      <div className="grid gap-8 px-5 pt-20 pb-20 md:px-6 md:pt-28 md:pb-28 lg:grid-cols-[1fr_592px] lg:gap-10">
        <Reveal>
          <h2
            id="faq-heading"
            className="display text-[36px] leading-[38px] text-ink md:text-[48px] md:leading-[50.4px]"
          >
            Frequently
            <br />
            asked questions
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="border-t border-line">
            {QUESTIONS.map((item, i) => (
              <Question
                key={item.q}
                q={item.q}
                a={item.a}
                open={open === i}
                onToggle={() => setOpen(current => (current === i ? -1 : i))}
              />
            ))}
          </ul>
          <TextLink href="/docs/reference/faq" className="mt-6">
            Read the full FAQ
          </TextLink>
        </Reveal>
      </div>
    </Band>
  );
}
