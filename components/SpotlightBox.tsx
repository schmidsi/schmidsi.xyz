import Link from 'next/link';
import { formatDate } from '@/lib/posts';
import type { Spotlight } from '@/lib/spotlight';

// The box on the home page for the one piece currently shared on social media
export function SpotlightBox({ spotlight }: { spotlight: Spotlight }) {
  return (
    <Link
      href={spotlight.href}
      className="not-prose block bg-neutral-100 p-5 hover:bg-neutral-200"
    >
      <span className="t-eyebrow">
        New {spotlight.kind.toLowerCase()} · {formatDate(spotlight.date)}
      </span>
      <span className="t-spotlight-title">{spotlight.title}</span>
      <span className="t-text mt-2 block">
        {spotlight.description}{' '}
        <span className="font-semibold text-ink underline decoration-neutral-300">
          {spotlight.kind === 'Post' ? 'Read' : 'Get the skill'}
        </span>
      </span>
    </Link>
  );
}
