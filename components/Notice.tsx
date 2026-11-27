import type { ReactNode } from 'react';

// A boxed remark above the content, e.g. "this is a repost"
export function Notice({ children }: { children: ReactNode }) {
  return (
    <aside className="mb-6 bg-neutral-100 p-3 text-sm">
      {children}
    </aside>
  );
}
