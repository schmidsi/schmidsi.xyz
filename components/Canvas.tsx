import type { ReactNode } from 'react';

export type CanvasTheme = 'light' | 'slate' | 'dark';

// A picture with fixed pixel dimensions (see .canvas in globals.css). `zoom`
// only scales how it is shown on a page, 1 is the size it is saved at.
export function Canvas({
  width,
  height,
  theme = 'light',
  zoom = 1,
  className = '',
  children,
}: {
  width: number;
  height: number;
  theme?: CanvasTheme;
  zoom?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div style={{ zoom }} className="shrink-0">
      <div
        className={`canvas canvas-${theme} ${className}`}
        style={{ width, height }}
      >
        {children}
      </div>
    </div>
  );
}
