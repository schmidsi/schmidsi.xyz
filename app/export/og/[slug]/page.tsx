import { notFound } from 'next/navigation';
import { HomeOgImage, OgImage } from '@/components/OgImage';
import { getPost, getPosts } from '@/lib/posts';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [{ slug: 'home' }, ...getPosts().map(({ slug }) => ({ slug }))];
}

export default async function OgExportPage({ params }: Props) {
  const { slug } = await params;
  if (slug === 'home') return <HomeOgImage />;
  const post = await getPost(slug);
  if (!post) notFound();
  return <OgImage title={post.title} subtitle={post.description} />;
}
