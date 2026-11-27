import type { ReactNode } from 'react';
import { Canvas } from '@/components/Canvas';
import { SiteName } from '@/components/SiteHeader';
import { titleZoom } from '@/lib/story';
import type { StorySlide as Slide } from '@/lib/story';

// One slide of a story (lib/story.ts): 1080x1350, the portrait format of an
// Instagram carousel. The cover has the title and the hook, the others make
// one point each, StoryEnd closes with where to read the post. No page
// numbers and no swipe hint: the app shows both itself.

function Frame({ zoom, children }: { zoom?: number; children: ReactNode }) {
  return (
    <Canvas width={1080} height={1350} zoom={zoom} className="p-[88px]">
      <SiteName />
      <div className="my-auto">{children}</div>
    </Canvas>
  );
}

export function StorySlide({
  slide,
  cover,
  zoom,
}: {
  slide: Slide;
  cover?: boolean;
  zoom?: number;
}) {
  if (cover) {
    return (
      <Frame zoom={zoom}>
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
    <Frame zoom={zoom}>
      {slide.heading && <div className="t-slide-kicker">{slide.heading}</div>}
      <div style={{ zoom: titleZoom(slide.text.join(' '), 85) }}>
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
  zoom,
}: {
  title: string;
  // Without https://, as people would type it
  url: string;
  zoom?: number;
}) {
  return (
    <Frame zoom={zoom}>
      <div className="t-slide-kicker">Read the full post</div>
      <div className="t-slide-body" style={{ zoom: titleZoom(title, 60) }}>
        {title}
      </div>
      <div className="t-slide-hook break-all">{url}</div>
    </Frame>
  );
}
