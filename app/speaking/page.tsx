import { LinkList, LinkListItem } from '@/components/LinkList';
import { SiteHeader } from '@/components/SiteHeader';
import { TalkMeta } from '@/components/TalkMeta';
import { allViewsSummary, viewsAsOf } from '@/app/speaking/views';
import {
  featuredTalks,
  interviews,
  otherTalks,
  talkSlug,
  talks,
} from '@/app/speaking/talks';
import type { Talk } from '@/app/speaking/talks';
import { formatDate } from '@/lib/posts';
import { alternates } from '@/lib/site';

export const metadata = {
  title: 'Speaking',
  description:
    'Recordings and transcripts of conference talks, workshops, panels, interviews and podcasts by Simon Emanuel',
  alternates: alternates('/speaking/'),
};

function TalkList({ talks }: { talks: Talk[] }) {
  return (
    <LinkList>
      {talks.map((talk) => (
        <LinkListItem
          key={talk.href}
          href={`/speaking/${talkSlug(talk)}/`}
          title={talk.title}
        >
          <TalkMeta talk={talk} />
        </LinkListItem>
      ))}
    </LinkList>
  );
}

export default function SpeakingPage() {
  return (
    <div>
      <SiteHeader />
      <main className="prose mt-8 mb-8">
        <h1>Speaking</h1>
        <p>
          Recordings and transcripts of my conference talks, workshops, panels,
          interviews and podcasts.
        </p>
        <p className="t-meta">
          Views in total: {allViewsSummary(talks)}, as of{' '}
          {formatDate(viewsAsOf)}. Numbers in public, small ones included.
        </p>

        {/* Curated on top: whoever reviews a talk application skims */}
        <h2>Start here</h2>
        <TalkList talks={featuredTalks} />

        <h2>More recordings</h2>
        <TalkList talks={otherTalks} />

        <h2>Interviews and podcasts</h2>
        <TalkList talks={interviews} />
      </main>
    </div>
  );
}
