import { Fragment } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink } from '@/components/ExternalLink';
import { SiteHeader } from '@/components/SiteHeader';
import { TalkMeta } from '@/components/TalkMeta';
import { formatCount, getViews, viewsAsOf } from '@/app/speaking/views';
import { formatDate } from '@/lib/posts';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';
import {
  getTalk,
  sourceLabel,
  talkContext,
  talks,
  talkSlug,
  youtubeRef,
} from '@/app/speaking/talks';
import { getTranscript } from '@/app/speaking/transcript';
import {
  getSlides,
  parseNotes,
  slideImagePath,
  splitUrls,
} from '@/app/speaking/slides';
import { alternates, SITE_URL } from '@/lib/site';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return talks.map((talk) => ({ slug: talkSlug(talk) }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const talk = getTalk(slug);
  if (!talk) return {};
  const description = `${talkContext(talk)}. Recording and transcript.`;
  return {
    title: talk.title,
    description,
    alternates: alternates(`/speaking/${slug}/`),
    openGraph: {
      title: talk.title,
      description,
      type: 'video.other',
      images: youtubeRef(talk) ? [posterPath(slug)] : undefined,
    },
  };
}

// Preview image, a local copy of the YouTube thumbnail (see YouTubeEmbed)
const posterPath = (slug: string) => `/images/talks/${slug}.jpg`;

// "PT1H16M47S", the format schema.org wants for durations
function isoDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}${s || !(h || m) ? `${s}S` : ''}`;
}

// Speaker notes mostly point to sources, so urls become links
function NoteText({ text }: { text: string }) {
  return splitUrls(text).map((part, i) =>
    part.url ? (
      <ExternalLink key={i} href={part.text}>
        {part.text}
      </ExternalLink>
    ) : (
      <Fragment key={i}>{part.text}</Fragment>
    ),
  );
}

export default async function TalkPage({ params }: Props) {
  const { slug } = await params;
  const talk = getTalk(slug);
  if (!talk) notFound();

  const video = youtubeRef(talk);
  const transcript = getTranscript(slug);
  const slides = getSlides(slug);

  // Lets search engines index the video and its transcript text
  const jsonLd = video &&
    transcript && {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: talk.title,
      description: `${talkContext(talk)}.`,
      uploadDate: transcript.uploaded,
      duration: isoDuration(transcript.durationSeconds),
      embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
      thumbnailUrl: `${SITE_URL}${posterPath(slug)}`,
      inLanguage: 'en',
      url: `${SITE_URL}/speaking/${slug}/`,
    };

  return (
    <div>
      <SiteHeader />
      <main className="prose mt-8 mb-8">
        <h1 className="mb-2">{talk.title}</h1>
        <p className="t-meta mt-0">
          <TalkMeta talk={talk} />
        </p>

        {video && (
          <YouTubeEmbed
            id={video.id}
            start={video.start}
            title={talk.title}
            poster={posterPath(slug)}
          />
        )}
        {talk.description && <p>{talk.description}</p>}
        <p>
          <ExternalLink href={talk.href}>{sourceLabel(talk)}</ExternalLink>
        </p>
        {talk.alsoWatch && (
          <p>
            Also:{' '}
            {talk.alsoWatch.map((link, i) => (
              <Fragment key={link.href}>
                {i > 0 && ' · '}
                <ExternalLink href={link.href}>{link.label}</ExternalLink>
              </Fragment>
            ))}
          </p>
        )}

        {getViews(talk).length > 0 && (
          <>
            <h2>Views</h2>
            <ul>
              {getViews(talk).map((view) => (
                <li key={`${view.source}-${view.label}`}>
                  {formatCount(view.count)} on {view.source}
                  {view.label && `, ${view.label}`}
                </li>
              ))}
            </ul>
            <p className="t-meta">As of {formatDate(viewsAsOf)}.</p>
          </>
        )}

        {slides && (
          <>
            <h2>Slides</h2>
            {slides.map((slide, i) => (
              <figure key={i} className="mb-10">
                {/* Plain img: static export without image optimization */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slideImagePath(slug, i)}
                  alt={slide.alt || `Slide ${i + 1}`}
                  width={1257}
                  height={707}
                  loading="lazy"
                  className="not-prose w-full border border-neutral-200"
                />
                <figcaption className="not-prose t-meta mt-1">
                  Slide {i + 1} of {slides.length}
                </figcaption>
                {slide.notes && (
                  <div className="mt-2">
                    {parseNotes(slide.notes).map((block, j) =>
                      block.kind === 'list' ? (
                        <ul key={j}>
                          {block.items.map((item, k) => (
                            <li key={k}>
                              <NoteText text={item} />
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p key={j} className="whitespace-pre-line">
                          <NoteText text={block.text} />
                        </p>
                      ),
                    )}
                  </div>
                )}
              </figure>
            ))}
          </>
        )}

        {transcript && (
          <>
            <h2>Transcript</h2>
            <p className="t-meta">
              Auto-generated by YouTube, so names and technical terms may be
              wrong. It also contains what the other people in the recording
              said.
              {(transcript.from || transcript.to) &&
                ' The video covers more than my part, the transcript only covers my part.'}
            </p>
            {transcript.paragraphs.map((paragraph) => (
              <p key={paragraph.time}>
                <span className="t-meta tabular-nums">[{paragraph.time}]</span>{' '}
                {paragraph.text}
              </p>
            ))}
          </>
        )}

        <p>
          <Link href="/speaking/">All talks</Link>
        </p>
        {jsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        )}
      </main>
    </div>
  );
}
