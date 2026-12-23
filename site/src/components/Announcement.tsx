import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Close } from './icons';

// the latest release worth a visit; a new id shows the bar again to people who closed the last one
const NEWS = {
  id: '3.11.0-claude-uploads',
  text: 'Claude can now upload files from your computer to Twiligent',
  href: '/docs/use/claude',
};
const STORAGE_KEY = 'twiligent-announcement';

function readClosed(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === NEWS.id;
  } catch {
    return false;
  }
}

// the reference's black bar above the navbar: a New label, one line of news and a close button
export function Announcement() {
  const [closed, setClosed] = useState(readClosed);
  if (closed) return null;
  const close = () => {
    setClosed(true);
    try {
      localStorage.setItem(STORAGE_KEY, NEWS.id);
    } catch {
      // a private window without storage shows the bar again on the next visit, which is harmless
    }
  };
  return (
    <div className="on-band relative flex h-9 items-center justify-center bg-fold px-12 text-white">
      <Link
        to={NEWS.href}
        className="group flex min-w-0 items-center gap-2.5 text-[13px] leading-5 font-medium sm:text-sm"
      >
        <span className="shrink-0 rounded-[4px] bg-white px-1.5 py-1 text-[12px] leading-none text-dusk">New</span>
        {/* a 20 px line keeps the descenders inside the clipped box that truncate makes */}
        <span className="truncate leading-5">{NEWS.text}</span>
        <ArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
      </Link>
      <button
        type="button"
        onClick={close}
        aria-label="Close the announcement"
        className="absolute top-0 right-1 flex h-9 w-11 items-center justify-center text-white/80 transition-colors hover:text-white"
      >
        <Close className="size-4" />
      </button>
    </div>
  );
}
