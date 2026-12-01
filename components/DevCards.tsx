'use client';

import { useSearchParams } from 'next/navigation';
import { useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

type Picture = { width: number; height: number; picture: ReactNode };

// The pictures of a post (OG image, story slides) beside its text, to check
// them against each other: add ?cards to the url of a post.
// Dev only: the post page renders it only when NODE_ENV is development, so the
// static export never ships it (scripts/check-pack.sh guards that).
export function DevCards({
  pictures,
}: {
  // Each picture at full size (zoom 1) and its size in px
  pictures: Picture[];
}) {
  const show = useSearchParams().has('cards');
  return show && <Column pictures={pictures} />;
}

// The space right of the text column (max-w-2xl in app/layout.tsx). Every
// picture shrinks to its width, but never grows past its real size.
function Column({ pictures }: { pictures: Picture[] }) {
  const ref = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(0);
  const [hovered, setHovered] = useState<Picture | null>(null);

  // Before the first paint, then whenever the window changes size
  useLayoutEffect(() => {
    const column = ref.current!;
    const measure = () => {
      const style = getComputedStyle(column);
      setWidth(
        column.clientWidth -
          parseFloat(style.paddingLeft) -
          parseFloat(style.paddingRight),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(column);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <aside
        ref={ref}
        className="fixed top-0 right-0 bottom-0 left-[42rem] flex flex-col items-start gap-4 overflow-y-auto p-8"
      >
        {width > 0 &&
          pictures.map((picture, i) => (
            <div
              key={i}
              className="outline outline-neutral-200"
              style={{ zoom: Math.min(1, width / picture.width) }}
              onMouseEnter={() => setHovered(picture)}
              onMouseLeave={() => setHovered(null)}
            >
              {picture.picture}
            </div>
          ))}
      </aside>
      {hovered && <Floating picture={hovered} />}
    </>
  );
}

// The hovered picture at its real size, or as large as fits the window, over
// the page. Lets the mouse through, so it stays on the card below and the
// picture does not flicker.
function Floating({ picture }: { picture: Picture }) {
  const margin = 32;
  const zoom = Math.min(
    1,
    (window.innerWidth - 2 * margin) / picture.width,
    (window.innerHeight - 2 * margin) / picture.height,
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
      <div className="shadow-2xl outline outline-neutral-200" style={{ zoom }}>
        {picture.picture}
      </div>
    </div>
  );
}
