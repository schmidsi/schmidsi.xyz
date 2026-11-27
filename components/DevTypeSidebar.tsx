'use client';

import dynamic from 'next/dynamic';

// Sidebar to try fonts and text styles live (components/TypeSidebar.tsx).
// Dev only, like DevAnnotations: NODE_ENV is inlined at build time, so
// production drops the import and the static export never ships it
// (scripts/check-pack.sh guards that).
const TypeSidebar =
  process.env.NODE_ENV === 'development'
    ? dynamic(
        () => import('@/components/TypeSidebar').then((m) => m.TypeSidebar),
        { ssr: false },
      )
    : null;

export function DevTypeSidebar() {
  return TypeSidebar && <TypeSidebar />;
}
