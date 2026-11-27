import { Canvas } from '@/components/Canvas';
import { SiteName } from '@/components/SiteHeader';
import { titleZoom } from '@/lib/story';

// The link preview picture of a page: 1200x630, what X, LinkedIn, Telegram
// and others show for a shared link. The title as big as it gets and a
// subtitle, nothing else: no wordmark, date or domain, the platforms print
// those next to the picture.

const size = { width: 1200, height: 630 };

export function OgImage({
  title,
  subtitle,
  zoom,
}: {
  title: string;
  subtitle?: string;
  zoom?: number;
}) {
  return (
    <Canvas {...size} zoom={zoom} className="p-[72px]">
      {/* Long titles shrink to fit, short ones grow, see titleZoom */}
      <div className="t-og-title" style={{ zoom: titleZoom(title, 80, 2) }}>
        {title}
      </div>
      {subtitle && <div className="t-og-subtitle">{subtitle}</div>}
    </Canvas>
  );
}

// The home page has no title: the wordmark is the picture
export function HomeOgImage({
  subtitle,
  zoom,
}: {
  subtitle: string;
  zoom?: number;
}) {
  return (
    <Canvas {...size} zoom={zoom} className="p-[72px]">
      <div className="mt-auto" style={{ zoom: 7.4 }}>
        <SiteName />
      </div>
      <div className="t-og-subtitle">{subtitle}</div>
    </Canvas>
  );
}
