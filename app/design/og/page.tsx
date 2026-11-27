import Link from 'next/link';
import { Label, Wide } from '@/app/design/Label';
import { HomeOgImage, OgImage } from '@/components/OgImage';
import { formatDate, getPosts } from '@/lib/posts';

// The OG image layouts, with real posts: the newest one, the one with the
// longest title and the one with the shortest, since the title length is
// what a layout has to survive.
export const metadata = { title: 'Design: OG images', robots: 'noindex' };

// Half size: about as large as a link preview is in a feed
const zoom = 0.5;

export default function OgDesignPage() {
  const posts = getPosts();
  const byLength = [...posts].sort((a, b) => a.title.length - b.title.length);
  const samples = [...new Set([posts[0], byLength.at(-1)!, byLength[0]])];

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
        <HomeOgImage
          subtitle="Personal website and blog"
          theme="dark"
          zoom={zoom}
        />
      </Wide>

      {samples.map((post) => {
        const props = {
          title: post.title,
          subtitle: post.description,
          eyebrow: formatDate(post.date),
          zoom,
        };
        return (
          <div key={post.slug}>
            <Label>{`${post.slug}: stack, stack dark, bar, type, type dark`}</Label>
            <Wide>
              <OgImage {...props} layout="stack" />
              <OgImage {...props} layout="stack" theme="dark" />
              <OgImage {...props} layout="bar" theme="slate" />
              <OgImage {...props} layout="type" />
              <OgImage {...props} layout="type" theme="dark" />
            </Wide>
          </div>
        );
      })}
    </div>
  );
}
