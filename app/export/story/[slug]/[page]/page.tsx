import { notFound } from 'next/navigation';
import { StoryPicture } from '@/components/StorySlide';
import { getPost, getPosts } from '@/lib/posts';
import { getStory } from '@/lib/story';

interface Props {
  params: Promise<{ slug: string; page: string }>;
}

export function generateStaticParams() {
  return getPosts().flatMap(({ slug }) =>
    // One more than the story has slides: the closing slide
    Array.from({ length: (getStory(slug)?.length ?? -1) + 1 }, (_, i) => ({
      slug,
      page: String(i + 1),
    })),
  );
}

export default async function StoryExportPage({ params }: Props) {
  const { slug, page } = await params;
  const post = await getPost(slug);
  const slides = getStory(slug);
  if (!post || !slides) notFound();
  return <StoryPicture post={post} slides={slides} page={Number(page)} />;
}
