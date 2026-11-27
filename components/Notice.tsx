import type { ReactNode } from 'react';

// A boxed remark above the content, e.g. "this is a repost"
export function Notice({ children }: { children: ReactNode }) {
  return (
    <aside className="mb-6 border-l-4 border-gray-300 bg-slate-100 p-3 text-sm">
      {children}
    </aside>
  );
}
