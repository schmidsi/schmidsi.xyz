'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

// A picture with fixed pixel dimensions (see .canvas in globals.css). `zoom`
// only scales how it is shown on a page, 1 is the size it is saved at.
//
// Text must not leave the picture, whatever the title and the font. Elements
// marked `data-fit` (value: the zoom the layout asks for, see titleZoom)
// shrink until everything fits. Measured in the browser: a guess from the
// number of characters is wrong as soon as the font gets wider.
export function Canvas({
  width,
  height,
  zoom = 1,
  className = '',
  children,
}: {
  width: number;
  height: number;
  zoom?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const fitted = canvas.querySelectorAll<HTMLElement>('[data-fit]');
    const overflows = () =>
      canvas.scrollHeight > canvas.clientHeight ||
      canvas.scrollWidth > canvas.clientWidth;
    const fit = () => {
      let scale = 1;
      const apply = () =>
        fitted.forEach((element) => {
          element.style.zoom = String(Number(element.dataset.fit) * scale);
        });
      apply();
      while (overflows() && scale > 0.3) {
        scale *= 0.97;
        apply();
      }
    };
    fit();
    // Again when the text changes size: a web font arriving, or another font
    // picked in the type sidebar
    const observer = new ResizeObserver(fit);
    for (const child of canvas.querySelectorAll('*')) observer.observe(child);
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ zoom }} className="shrink-0">
      <div
        ref={ref}
        className={`canvas ${className}`}
        style={{ width, height }}
      >
        {children}
      </div>
    </div>
  );
}
