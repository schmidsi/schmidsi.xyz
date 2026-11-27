import { Canvas } from '@/components/Canvas';
import type { CanvasTheme } from '@/components/Canvas';
import { SiteName } from '@/components/SiteHeader';
import { titleZoom } from '@/lib/story';

// The link preview picture of a page: 1200x630, what X, LinkedIn, Telegram
// and others show for a shared link. Mostly a title and a subtitle.
//
// Layouts:
// - stack: wordmark on top, title and subtitle at the bottom
// - bar:   like the spotlight box of the home page, a bar on the left
// - type:  the title alone, as big as it gets

export type OgLayout = 'stack' | 'bar' | 'type';

interface Props {
  title: string;
  subtitle?: string;
  // Small line above the title, e.g. "New post · November 26, 2026"
  eyebrow?: string;
  layout?: OgLayout;
  theme?: CanvasTheme;
  zoom?: number;
}

const size = { width: 1200, height: 630 };
const domain = 'ses.eth.limo';

export function OgImage({
  title,
  subtitle,
  eyebrow,
  layout = 'stack',
  theme,
  zoom,
}: Props) {
  // Long titles shrink to fit, see titleZoom
  const heading = (fits: number, max?: number) => (
    <div className="t-og-title" style={{ zoom: titleZoom(title, fits, max) }}>
      {title}
    </div>
  );

  if (layout === 'bar') {
    return (
      <Canvas {...size} theme={theme} zoom={zoom} className="flex-row">
        <div className="w-[24px] bg-(--canvas-fg)" />
        <div className="flex flex-1 flex-col justify-center px-[72px]">
          {eyebrow && (
            <div className="t-canvas-meta mb-[20px] tracking-wide uppercase">
              {eyebrow}
            </div>
          )}
          {heading(36)}
          {subtitle && <div className="t-og-subtitle">{subtitle}</div>}
        </div>
        <div className="absolute right-[72px] bottom-[56px]">
          <SiteName />
        </div>
      </Canvas>
    );
  }

  if (layout === 'type') {
    return (
      <Canvas {...size} theme={theme} zoom={zoom} className="p-[72px]">
        {heading(80, 2)}
        <div className="mt-auto flex items-end justify-between gap-[48px]">
          <div className="t-canvas-meta max-w-[760px]">{subtitle}</div>
          <div className="t-canvas-meta">{domain}</div>
        </div>
      </Canvas>
    );
  }

  return (
    <Canvas {...size} theme={theme} zoom={zoom} className="p-[72px]">
      <div className="flex items-start justify-between">
        <SiteName />
        {eyebrow && <div className="t-canvas-meta">{eyebrow}</div>}
      </div>
      <div className="mt-auto">
        {heading(42)}
        {subtitle && <div className="t-og-subtitle">{subtitle}</div>}
      </div>
    </Canvas>
  );
}

// The home page has no title: the wordmark is the picture
export function HomeOgImage({
  subtitle,
  theme,
  zoom,
}: Pick<Props, 'subtitle' | 'theme' | 'zoom'>) {
  return (
    <Canvas {...size} theme={theme} zoom={zoom} className="p-[72px]">
      <div className="mt-auto" style={{ zoom: 5 }}>
        <SiteName />
      </div>
      <div className="t-og-subtitle">{subtitle}</div>
    </Canvas>
  );
}
