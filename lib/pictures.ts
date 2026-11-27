import fs from 'node:fs';
import path from 'node:path';

// Pictures (OG images, story slides) are pages under /export/, saved as PNG
// by scripts/pictures.ts. OG images are committed in public/images/og, the
// slides of a story land in stories/<slug>/ to be uploaded by hand.

export const OG_SIZE = { width: 1200, height: 630 };
export const SLIDE_SIZE = { width: 1080, height: 1350 };

// The OG image of a page (`home` or a post slug), once it has been made
export function ogImage(
  name: string,
  exists: (file: string) => boolean = fs.existsSync,
): string | undefined {
  const image = `/images/og/${name}.png`;
  return exists(path.join(process.cwd(), 'public', image)) ? image : undefined;
}

export interface PictureJob {
  // Page that shows the picture, and nothing else, in the top left corner
  url: string;
  file: string;
  width: number;
  height: number;
}

export function pictureJobs(
  posts: { slug: string; image?: string }[],
  // Number of slides in the story of a post, 0 without a story
  storyLength: (slug: string) => number,
): PictureJob[] {
  const og = (name: string) => ({
    url: `/export/og/${name}/`,
    file: `public/images/og/${name}.png`,
    ...OG_SIZE,
  });
  return [
    og('home'),
    // A post with an image of its own keeps it
    ...posts.filter((post) => !post.image).map((post) => og(post.slug)),
    ...posts.flatMap(({ slug }) => {
      const slides = storyLength(slug);
      // The closing slide comes on top of the ones in the story
      return Array.from({ length: slides && slides + 1 }, (_, i) => ({
        url: `/export/story/${slug}/${i + 1}/`,
        file: `stories/${slug}/${String(i + 1).padStart(2, '0')}.png`,
        ...SLIDE_SIZE,
      }));
    }),
  ];
}
