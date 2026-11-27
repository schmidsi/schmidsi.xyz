import Link from 'next/link';
import { Label, Wide } from '@/app/design/Label';
import { HomeOgImage, OgImage } from '@/components/OgImage';
import { getPosts } from '@/lib/posts';

// The OG image of the home page and of every post
export const metadata = { title: 'Design: OG images', robots: 'noindex' };

// Half size: about as large as a link preview is in a feed
const zoom = 0.5;

export default function OgDesignPage() {
  const posts = getPosts();

  return (
    <div>
      <p className="t-meta">
        <Link href="/design/" className="underline">
          Design
        </Link>{' '}
        · OG images, 1200×630, shown at half size
      </p>

      <Label>Home</Label>
      <Wide>
        <HomeOgImage subtitle="Personal website and blog" zoom={zoom} />
      </Wide>

      <Label>Posts</Label>
      <Wide>
        {posts.map((post) => (
          <OgImage
            key={post.slug}
            title={post.title}
            subtitle={post.description}
            zoom={zoom}
          />
        ))}
      </Wide>
    </div>
  );
}
