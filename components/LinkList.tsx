import Link from 'next/link';
import type { ReactNode } from 'react';

// The one list for every index on the site (posts, talks, skills): a linked
// title with an optional grey line below it. not-prose: the typography plugin
// would add bullets and its own link style.
export function LinkList({ children }: { children: ReactNode }) {
  return <ul className="not-prose">{children}</ul>;
}

export function LinkListItem({
  href,
  title,
  children,
}: {
  href: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <li>
      <Link href={href} className="t-list-title">
        {title}
      </Link>
      {children && <span className="t-list-subtitle">{children}</span>}
    </li>
  );
}
