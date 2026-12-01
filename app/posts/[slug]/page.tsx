import { DevCards } from '@/components/DevCards';
import { ExternalLink } from '@/components/ExternalLink';
import { OgImage } from '@/components/OgImage';
import { StoryPicture } from '@/components/StorySlide';
import { Notice } from '@/components/Notice';
import { SiteHeader } from '@/components/SiteHeader';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { getPost, getAllPostSlugs, formatDate } from '@/lib/posts';
import { OG_SIZE, SLIDE_SIZE, ogImage } from '@/lib/pictures';
import { alternates } from '@/lib/site';
import { getStory } from '@/lib/story';
import { compile, run } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import remarkGfm from 'remark-gfm';

// Markdown links can't set a target, so external links get one here.
// Readers keep their place in the post when following a reference.
function PostLink(props: React.ComponentProps<'a'>) {
  const external = /^https?:\/\//.test(props.href ?? '');
  return external ? <ExternalLink {...props} /> : <a {...props} />;
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) return {};
  const image = post.image ?? ogImage(post.slug);

  return {
    title: post.title,
    description: post.description,
    // Reposts credit the original so search engines rank it, not this copy
    alternates: {
      ...alternates(`/posts/${post.slug}/`),
      ...(post.canonical && { canonical: post.canonical }),
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      images: image,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: image,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  // Compile MDX to React component
  const code = String(
    await compile(post.content, {
      outputFormat: 'function-body',
      remarkPlugins: [remarkGfm],
    }),
  );
  const { default: MDXContent } = await run(code, runtime);
  // Posts and stories are read with fs, which Turbopack does not see. Loading
  // them all as modules in dev (raw-loader in next.config.ts) makes it watch
  // them, so an edit shows up at once, in the text and the ?cards column.
  // A dynamic import(`../${slug}.mdx`) does not work: it cannot resolve them.
  if (process.env.NODE_ENV === 'development') {
    const files = (require as any).context('..', false, /\.(mdx|story\.md)$/);
    files.keys().forEach(files);
  }
  const slides = getStory(post.slug);

  return (
    <div>
      <SiteHeader />
      <main className="prose mt-8 mb-8">
        {post.canonical && (
          <Notice>
            This is a repost, kept here as an archive. It was originally
            published{post.publisher ? ` on ${post.publisher}` : ''} on{' '}
            {formatDate(post.date)}.{' '}
            <ExternalLink href={post.canonical}>Read the original</ExternalLink>
          </Notice>
        )}
        <h1 className="mb-2">{post.title}</h1>
        <time dateTime={post.date} className="t-meta">
          {formatDate(post.date)}
        </time>
        <MDXContent components={{ a: PostLink }} />
        {post.engage.length > 0 && (
          <p>
            <strong>Engage:</strong>{' '}
            {post.engage.map(({ label, href }, i) => (
              <span key={href}>
                {i > 0 && ' · '}
                <PostLink href={href}>{label}</PostLink>
              </span>
            ))}
          </p>
        )}
      </main>
      {process.env.NODE_ENV === 'development' && (
        <Suspense>
          <DevCards
            pictures={[
              {
                ...OG_SIZE,
                picture: post.image ? (
                  <img src={post.image} alt="" width={OG_SIZE.width} />
                ) : (
                  <OgImage title={post.title} subtitle={post.description} />
                ),
              },
              // One more than the story has slides: the closing slide
              ...(slides ? [...slides, null] : []).map((_, i) => ({
                ...SLIDE_SIZE,
                picture: (
                  <StoryPicture post={post} slides={slides!} page={i + 1} />
                ),
              })),
            ]}
          />
        </Suspense>
      )}
    </div>
  );
}
