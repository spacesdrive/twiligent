import { CheckCircle, Database } from '@/components/icons';
import { CHANGELOG_URL } from '@/lib/links';
import { Band, Chip, Hairline } from '../kit';
import { Reveal } from '../Reveal';
import { HeadRow } from './HeadRow';

interface Release {
  version: string;
  iso: string;
  date: string;
  title: string;
  summary: string;
  // whether an instance owner must apply migrations before deploying, as each changelog entry says
  migrate: boolean;
}

// six recent minor releases, summarised from CHANGELOG.md
const RELEASES: Release[] = [
  {
    version: '3.13.0',
    iso: '2026-12-22',
    date: 'Dec 22, 2026',
    title: 'One layout on every page',
    summary:
      'Every page of the app opens with a title that says what its numbers show, then one strip of figures with a comparison for each.',
    migrate: false,
  },
  {
    version: '3.12.0',
    iso: '2026-12-22',
    date: 'Dec 22, 2026',
    title: 'A calmer look',
    summary:
      'The app and this site moved to a neutral palette, the Geist typeface and one icon set, on a measured layout with a page list that stays put.',
    migrate: false,
  },
  {
    version: '3.11.0',
    iso: '2026-11-20',
    date: 'Nov 20, 2026',
    title: 'Uploads from Claude',
    summary:
      'Claude can upload images and videos from your computer to your media, where before it could only import files from a public address.',
    migrate: false,
  },
  {
    version: '3.10.0',
    iso: '2026-11-20',
    date: 'Nov 20, 2026',
    title: 'Language on YouTube uploads',
    summary:
      'A YouTube upload can say which language the video is in, so YouTube can match the title, description and audio to the right viewers.',
    migrate: true,
  },
  {
    version: '3.8.0',
    iso: '2026-11-19',
    date: 'Nov 19, 2026',
    title: 'Follow first, then the link',
    summary:
      'New comment rules ask people to follow and type YES before the link goes out, and Claude can now list and change rules.',
    migrate: false,
  },
  {
    version: '3.7.0',
    iso: '2026-11-19',
    date: 'Nov 19, 2026',
    title: 'Fewer blocked replies',
    summary:
      'A rule can rotate up to five wordings of its first message, or send the link only after the person replies.',
    migrate: true,
  },
];

const ROWS = [RELEASES.slice(0, 3), RELEASES.slice(3, 6)];

function ReleaseCell({ release }: { release: Release }) {
  return (
    <li className="flex flex-col px-5 pt-8 pb-8 md:px-6 md:pb-10">
      <p className="flex items-center gap-2.5 text-[14px] leading-5 text-ink-muted">
        <Chip tone="violet">v{release.version}</Chip>
        <time dateTime={release.iso}>{release.date}</time>
      </p>
      <h3 className="mt-6 text-base leading-[22.4px] font-medium text-ink">{release.title}</h3>
      <p className="mt-1.5 text-base leading-6 text-ink-muted">{release.summary}</p>
      <p className="mt-auto flex items-center gap-2 pt-8 text-[14px] leading-5 text-ink-muted">
        {release.migrate ? (
          <>
            <Database className="size-4 shrink-0 text-afterglow-text" />
            Owners apply migrations, then deploy
          </>
        ) : (
          <>
            <CheckCircle className="size-4 shrink-0 text-success" />
            Owners deploy as usual
          </>
        )}
      </p>
    </li>
  );
}

export function Releases() {
  return (
    <Band id="releases" labelledBy="releases-heading">
      <Reveal>
        <HeadRow
          id="releases-heading"
          title="Shipped recently."
          text="Twiligent ships in small, numbered releases. Each one says what changed and what an instance owner must do."
          href={CHANGELOG_URL}
          link="Read the changelog"
        />
      </Reveal>
      {ROWS.map((row, i) => (
        <div key={row.map(release => release.version).join()}>
          <Hairline />
          <Reveal delay={i * 0.08}>
            <ul className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
              {row.map(release => (
                <ReleaseCell key={release.version} release={release} />
              ))}
            </ul>
          </Reveal>
        </div>
      ))}
      <Hairline />
    </Band>
  );
}
