// Names the component or style below it on the design pages. Not a text
// style itself: fixed system font, so it stays out of the comparison.
export function Label({ children }: { children: string }) {
  return (
    <div
      className="not-prose mt-12 mb-3 border-t border-dashed border-neutral-300 pt-1 text-neutral-400"
      style={{ font: '11px/1.5 ui-monospace, monospace' }}
    >
      {children}
    </div>
  );
}

// The pictures are wider than the text column of the site: this row breaks
// out of it to the full window width and wraps. The outline shows where a
// white picture ends, it is not part of the picture.
export function Wide({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex flex-wrap gap-4 [&>*]:outline [&>*]:outline-neutral-200"
      style={{ width: 'calc(100vw - 4rem)' }}
    >
      {children}
    </div>
  );
}
