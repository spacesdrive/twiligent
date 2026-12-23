import { Link } from 'react-router';
import { CHANGELOG_URL, GITHUB_URL, LICENSE_URL, PRIVACY_URL } from '@/lib/links';
import { GitHubIcon } from './marks';

interface FooterLink {
  label: string;
  href: string;
}

const COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Analytics', href: '/#measure' },
      { label: 'Publishing', href: '/#publish' },
      { label: 'Comment automation', href: '/#reply' },
      { label: 'Tracked content', href: '/#track' },
      { label: 'Claude', href: '/docs/use/claude' },
    ],
  },
  {
    heading: 'Docs',
    links: [
      { label: 'Using Twiligent', href: '/docs/use/getting-started' },
      { label: 'Run your own', href: '/docs/self-host' },
      { label: 'Reference', href: '/docs/reference/environment' },
      { label: 'FAQ', href: '/docs/reference/faq' },
    ],
  },
  {
    heading: 'Project',
    links: [
      { label: 'GitHub', href: GITHUB_URL },
      { label: 'Changelog', href: CHANGELOG_URL },
      { label: 'MIT licence', href: LICENSE_URL },
      { label: 'Privacy policy', href: PRIVACY_URL },
    ],
  },
];

const LEGAL: FooterLink[] = [
  { label: 'Privacy policy', href: PRIVACY_URL },
  { label: 'MIT licence', href: LICENSE_URL },
];

// white at 60 percent keeps 7:1 contrast on the dark band; every link is 44 px tall for touch
const LINK_CLASS = 'inline-flex min-h-11 items-center text-[14px] leading-5 text-white/60 transition-colors hover:text-white';

function FooterAnchor({ link }: { link: FooterLink }) {
  if (link.href.startsWith('/'))
    return (
      <Link to={link.href} className={LINK_CLASS}>
        {link.label}
      </Link>
    );
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
      {link.label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="on-band relative isolate overflow-hidden border-t border-white/10 bg-fold text-white">
      <div className="container-wide">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-16 md:grid-cols-[1.4fr_repeat(3,1fr)] md:px-6 md:pt-24">
          <div className="col-span-2 flex flex-col items-start gap-4 md:col-span-1">
            {/* the reversed lockup is the kit's file for dark grounds; the Logo component switches by theme instead */}
            <img
              src="/brand/twiligent-lockup-horizontal-reversed.svg"
              alt="Twiligent"
              width={4090}
              height={1000}
              className="h-7 w-auto"
            />
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="-ml-3 flex size-11 items-center justify-center rounded-control text-white/60 transition-colors hover:text-white"
            >
              <GitHubIcon className="size-5" />
              <span className="sr-only">Twiligent on GitHub (opens in a new tab)</span>
            </a>
          </div>
          {COLUMNS.map(column => (
            <nav key={column.heading} aria-label={column.heading} className="flex flex-col">
              <p className="mb-1 text-[14px] leading-5 font-medium text-white">{column.heading}</p>
              <ul className="flex flex-col">
                {column.links.map(link => (
                  <li key={link.label}>
                    <FooterAnchor link={link} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* the white mark as a faint watermark, cut off at the bottom like the reference's outlined name */}
        <div aria-hidden="true" className="relative mt-12 h-[110px] overflow-hidden sm:h-[180px] md:mt-16 md:h-[260px]">
          <img
            src="/brand/twiligent-mark-white.svg"
            alt=""
            width={1921}
            height={1663}
            className="pointer-events-none absolute top-0 left-1/2 h-auto w-full max-w-[1248px] -translate-x-1/2 opacity-[0.04] select-none"
          />
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 md:flex-row md:items-start md:justify-between md:px-6">
          <p className="max-w-[480px] text-[14px] leading-5 text-white/60">
            Twiligent is a self-hosted dashboard for YouTube and Instagram, free and open source under the MIT licence.
          </p>
          <div className="flex flex-col gap-1 md:items-end">
            <p className="text-[14px] leading-5 text-white/60">&copy; {new Date().getFullYear()} Twiligent</p>
            <ul className="-mt-2 flex flex-wrap gap-x-5">
              {LEGAL.map(link => (
                <li key={link.label}>
                  <FooterAnchor link={link} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
