import { Canvas } from '@/components/Canvas';
import { SiteName } from '@/components/SiteHeader';
import { titleZoom } from '@/lib/story';

// The link preview picture of a page: 1200x630, what X, LinkedIn, Telegram
// and others show for a shared link. A title and a subtitle, nothing else:
// no date and no domain, the platforms print those next to the picture.
//
// Layouts:
// - stack: wordmark on top, title and subtitle at the bottom
// - type:  no wordmark, the title on top and as big as it gets

export type OgLayout = 'stack' | 'type';

interface Props {
  title: string;
  subtitle?: string;
  layout?: OgLayout;
  zoom?: number;
}

const size = { width: 1200, height: 630 };

export function OgImage({ title, subtitle, layout = 'stack', zoom }: Props) {
  const type = layout === 'type';
  return (
    <Canvas {...size} zoom={zoom} className="p-[72px]">
      {!type && <SiteName />}
      <div className={type ? '' : 'mt-auto'}>
        {/* Long titles shrink to fit, in "type" short ones also grow */}
        <div
          className="t-og-title"
          style={{
            zoom: type ? titleZoom(title, 80, 2) : titleZoom(title, 42),
          }}
        >
          {title}
        </div>
        {subtitle && <div className="t-og-subtitle">{subtitle}</div>}
      </div>
    </Canvas>
  );
}

// The home page has no title: the wordmark is the picture
export function HomeOgImage({
  subtitle,
  zoom,
}: Pick<Props, 'subtitle' | 'zoom'>) {
  return (
    <Canvas {...size} zoom={zoom} className="p-[72px]">
      <div className="mt-auto" style={{ zoom: 7.4 }}>
        <SiteName />
      </div>
      <div className="t-og-subtitle">{subtitle}</div>
    </Canvas>
  );
}
