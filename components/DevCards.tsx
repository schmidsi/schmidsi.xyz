'use client';

import { useSearchParams } from 'next/navigation';
import type { ReactNode } from 'react';

// The pictures of a post (OG image, story slides) beside its text, to check
// them against each other: add ?cards to the url of a post.
// Dev only: the post page renders it only when NODE_ENV is development, so the
// static export never ships it (scripts/check-pack.sh guards that).
export function DevCards({ children }: { children: ReactNode }) {
  if (!useSearchParams().has('cards')) return null;
  return (
    <aside
      data-dev-cards
      className="fixed top-0 right-0 bottom-0 flex flex-col gap-4 overflow-y-auto p-8 [&>*]:outline [&>*]:outline-neutral-200"
    >
      {children}
    </aside>
  );
}
