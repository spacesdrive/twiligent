import type { ReactNode } from 'react';
import { TextLink } from '../kit';

export interface HeadRowProps {
  id: string;
  title: ReactNode;
  text: string;
  href: string;
  link: string;
}

// the intro row of a block that ends in a link instead of a bold lead: the heading on the left, a quiet line and the
// link on the right, at the same padding as the kit's Intro so the blocks line up
export function HeadRow({ id, title, text, href, link }: HeadRowProps) {
  return (
    <div className="grid gap-5 px-5 pt-20 pb-10 md:px-6 md:pt-28 md:pb-11 lg:grid-cols-[1fr_384px] lg:gap-10">
      <h2
        id={id}
        className="display max-w-[16ch] text-[36px] leading-[38px] text-ink md:text-[48px] md:leading-[50.4px]"
      >
        {title}
      </h2>
      <div className="max-w-[384px] lg:pr-6">
        <p className="text-base leading-6 text-ink-muted">{text}</p>
        <TextLink href={href} className="mt-4">
          {link}
        </TextLink>
      </div>
    </div>
  );
}
