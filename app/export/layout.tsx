// Pages that show one picture (OG image, story slide) and nothing else, for
// scripts/pictures.ts to save as PNG. The picture sits in the top left
// corner and covers the rest of the page, so a screenshot of a window of its
// size is the picture.
export const metadata = { robots: 'noindex' };

export default function ExportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-white">
      {/* The Next.js dev indicator would end up in the screenshot */}
      <style>{'nextjs-portal { display: none }'}</style>
      {children}
    </div>
  );
}
