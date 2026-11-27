import type { ReactNode } from 'react';

// A picture with fixed pixel dimensions (see .canvas in globals.css). `zoom`
// only scales how it is shown on a page, 1 is the size it is saved at.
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
  return (
    <div style={{ zoom }} className="shrink-0">
      <div
        className={`canvas ${className}`}
        style={{ width, height }}
      >
        {children}
      </div>
    </div>
  );
}
