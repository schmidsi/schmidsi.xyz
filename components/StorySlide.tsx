import { Canvas } from '@/components/Canvas';
import type { CanvasTheme } from '@/components/Canvas';
import { SiteName } from '@/components/SiteHeader';
import { titleZoom } from '@/lib/story';
import type { StorySlide as Slide } from '@/lib/story';

// One slide of a story (lib/story.ts): 1080x1350, the portrait format of an
// Instagram carousel. The first slide is the cover with title and hook, the
// others make one point each. StoryEnd closes with where to read the post.

const size = { width: 1080, height: 1350 };

function Frame({
  page,
  total,
  theme,
  zoom,
  footer,
  children,
}: {
  page: number;
  total: number;
  theme?: CanvasTheme;
  zoom?: number;
  footer?: string;
  children: React.ReactNode;
}) {
  return (
    <Canvas {...size} theme={theme} zoom={zoom} className="p-[88px]">
      <div className="flex items-start justify-between">
        <SiteName />
        <div className="t-canvas-meta tabular-nums">
          {page} / {total}
        </div>
      </div>
      <div className="my-auto">{children}</div>
      <div className="t-canvas-meta text-right">{footer}</div>
    </Canvas>
  );
}

interface Props {
  slide: Slide;
  page: number;
  total: number;
  theme?: CanvasTheme;
  zoom?: number;
}

export function StorySlide({ slide, page, ...frame }: Props) {
  const text = slide.text.join(' ');

  if (page === 1) {
    return (
      <Frame page={page} {...frame} footer="Swipe →">
        <div
          className="t-slide-title"
          style={{ zoom: titleZoom(slide.heading ?? '', 34) }}
        >
          {slide.heading}
        </div>
        {slide.text.map((paragraph) => (
          <div key={paragraph} className="t-slide-hook">
            {paragraph}
          </div>
        ))}
      </Frame>
    );
  }

  return (
    <Frame page={page} {...frame}>
      {slide.heading && (
        <div className="t-slide-kicker">
          {slide.heading}
        </div>
      )}
      <div style={{ zoom: titleZoom(text, 85) }}>
        {slide.text.map((paragraph) => (
          <div key={paragraph} className="t-slide-body">
            {paragraph}
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function StoryEnd({
  title,
  url,
  total,
  theme,
  zoom,
}: {
  title: string;
  // Without https://, as people would type it
  url: string;
  total: number;
  theme?: CanvasTheme;
  zoom?: number;
}) {
  return (
    <Frame page={total} total={total} theme={theme} zoom={zoom}>
      <div className="t-slide-kicker">
        Read the full post
      </div>
      <div className="t-slide-body" style={{ zoom: titleZoom(title, 60) }}>
        {title}
      </div>
      <div className="t-slide-hook break-all">{url}</div>
    </Frame>
  );
}
