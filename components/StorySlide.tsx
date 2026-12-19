import { SITE_URL } from '@/lib/site';
import type { ReactNode } from 'react';
import { Canvas } from '@/components/Canvas';
import { SLIDE_SIZE } from '@/lib/pictures';
import { titleZoom } from '@/lib/story';
import type { StorySlide as Slide } from '@/lib/story';

// One slide of a story (lib/story.ts): 1080x1350, the portrait format of an
// Instagram carousel. The cover has the title and the hook, the others make
// one point each, StoryEnd closes with where to read the post. Text only: no
// wordmark, page numbers or swipe hint, the app shows the account and both.

function Frame({ zoom, children }: { zoom?: number; children: ReactNode }) {
  return (
    <Canvas {...SLIDE_SIZE} zoom={zoom} className="p-[88px]">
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
          data-fit={titleZoom(slide.heading ?? '', 34)}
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
      <div data-fit={titleZoom(slide.text.join(' '), 85)}>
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
      <div className="t-slide-body" data-fit={titleZoom(title, 60)}>
        {title}
      </div>
      <div className="t-slide-hook break-words">{url}</div>
    </Frame>
  );
}

// Picture number `page` of a story, counting from 1: the cover, the slides,
// and after the last one the closing slide
export function StoryPicture({
  post,
  slides,
  page,
  zoom,
}: {
  post: { slug: string; title: string };
  slides: Slide[];
  page: number;
  zoom?: number;
}) {
  const slide = slides[page - 1];
  return slide ? (
    <StorySlide slide={slide} cover={page === 1} zoom={zoom} />
  ) : (
    <StoryEnd
      title={post.title}
      url={`${new URL(SITE_URL).hostname}/posts/${post.slug}`}
      zoom={zoom}
    />
  );
}
