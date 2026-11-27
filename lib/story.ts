import fs from 'node:fs';
import path from 'node:path';

// A story is a post retold as a handful of slides, for an Instagram carousel
// or similar: the first slide is the title and the hook, the rest make one
// point each. It lives next to the post as app/posts/<slug>.story.md, slides
// separated by a line with ---, each an optional # heading plus paragraphs.

export interface StorySlide {
  heading?: string;
  text: string[];
}

export function parseStory(source: string): StorySlide[] {
  return source
    .split(/^---$/m)
    .map((slide) => slide.trim())
    .filter(Boolean)
    .map((slide) => {
      const blocks = slide
        .split(/\n\s*\n/)
        .map((block) => block.replace(/\s*\n\s*/g, ' ').trim());
      const heading = blocks.find((block) => block.startsWith('#'));
      return {
        heading: heading?.replace(/^#+\s*/, ''),
        text: blocks.filter((block) => block !== heading),
      };
    });
}

export function getStory(slug: string): StorySlide[] | undefined {
  const file = path.join(process.cwd(), 'app/posts', `${slug}.story.md`);
  if (!fs.existsSync(file)) return undefined;
  return parseStory(fs.readFileSync(file, 'utf8'));
}

// Titles differ a lot in length but the picture has a fixed size. This is
// the starting size of a text, as a factor on the size of its style: text of
// `fits` characters keeps that size, longer text is smaller so it covers
// about the same area (area grows with the square of the size), shorter text
// grows where a layout allows it, up to `max`. Only a starting point:
// components/Canvas.tsx measures and shrinks whatever still overflows.
export function titleZoom(text: string, fits: number, max = 1): number {
  return Math.min(max, Math.sqrt(fits / text.length));
}
