import Link from 'next/link';
import { Label, Wide } from '@/app/design/Label';
import type { CanvasTheme } from '@/components/Canvas';
import { StoryEnd, StorySlide } from '@/components/StorySlide';
import { getPosts } from '@/lib/posts';
import { getStory } from '@/lib/story';

// Every story (app/posts/<slug>.story.md) as slides, in each theme
export const metadata = { title: 'Design: story slides', robots: 'noindex' };

// About as large as a slide is on a phone
const zoom = 0.36;
const themes: CanvasTheme[] = ['light', 'dark', 'slate'];

export default function SlidesDesignPage() {
  const stories = getPosts().flatMap((post) => {
    const slides = getStory(post.slug);
    return slides ? [{ post, slides }] : [];
  });

  return (
    <div>
      <p className="t-meta">
        <Link href="/design/" className="underline">
          Design
        </Link>{' '}
        · Story slides, 1080×1350, shown at phone size
      </p>

      {stories.map(({ post, slides }) =>
        themes.map((theme) => {
          const frame = { total: slides.length + 1, theme, zoom };
          return (
            <div key={post.slug + theme}>
              <Label>{`${post.slug}: ${theme}`}</Label>
              <Wide>
                {slides.map((slide, i) => (
                  <StorySlide key={i} slide={slide} page={i + 1} {...frame} />
                ))}
                <StoryEnd
                  title={post.title}
                  url={`ses.eth.limo/posts/${post.slug}`}
                  {...frame}
                />
              </Wide>
            </div>
          );
        }),
      )}
    </div>
  );
}
