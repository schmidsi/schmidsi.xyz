import Link from 'next/link';
import { Label, Wide } from '@/app/design/Label';
import { StoryPicture } from '@/components/StorySlide';
import { getPosts } from '@/lib/posts';
import { getStory } from '@/lib/story';

// Every story (app/posts/<slug>.story.md) as slides
export const metadata = { title: 'Design: story slides', robots: 'noindex' };

// About as large as a slide is on a phone
const zoom = 0.36;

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

      {stories.map(({ post, slides }) => (
          <div key={post.slug}>
            <Label>{post.slug}</Label>
            <Wide>
              {[...slides, null].map((_, i) => (
                <StoryPicture
                  key={i}
                  post={post}
                  slides={slides}
                  page={i + 1}
                  zoom={zoom}
                />
              ))}
            </Wide>
          </div>
      ))}
    </div>
  );
}
