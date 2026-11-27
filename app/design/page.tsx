import { ExternalLink } from '@/components/ExternalLink';
import { LinkList, LinkListItem } from '@/components/LinkList';
import { Notice } from '@/components/Notice';
import { SiteHeader, SiteTitle } from '@/components/SiteHeader';
import { SocialLinks } from '@/components/SocialLinks';
import { SpotlightBox } from '@/components/SpotlightBox';
import { TalkMeta } from '@/components/TalkMeta';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';
import { featuredTalks, talkSlug, youtubeRef } from '@/app/speaking/talks';

// Every component and text style of the site on one page, with dummy text.
// Made to judge fonts with the dev sidebar (components/TypeSidebar.tsx), and
// to see at a glance what a style change touches.
export const metadata = {
  title: 'Design',
  robots: 'noindex',
};

const talk = featuredTalks.find(youtubeRef)!;

// Names the component or style below it. Not a text style itself: fixed
// system font, so it stays out of the comparison.
function Label({ children }: { children: string }) {
  return (
    <div
      className="not-prose mt-12 mb-3 border-t border-dashed border-gray-300 pt-1 text-gray-400"
      style={{ font: '11px/1.5 ui-monospace, monospace' }}
    >
      {children}
    </div>
  );
}

export default function DesignPage() {
  return (
    <div>
      <Label>Site title, subpages</Label>
      <SiteHeader />

      <Label>Site title</Label>
      <SiteTitle />

      <Label>Chip</Label>
      <SocialLinks />

      <main className="prose mb-8">
        <Label>Spotlight: eyebrow, title, text</Label>
        <SpotlightBox
          spotlight={{
            kind: 'Post',
            title: 'Sphinx of Black Quartz, Judge My Vow',
            href: '/design/',
            date: '2026-11-27',
            description:
              'A quick brown fox jumps over the lazy dog, and nobody asks why it was in such a hurry.',
          }}
        />

        <Label>Heading (h2) and link list: title, subtitle</Label>
        <h2>Writing</h2>
        <LinkList>
          <LinkListItem href="/design/" title="How Quickly Daft Jumping Zebras Vex">
            November 27, 2026
          </LinkListItem>
          <LinkListItem
            href="/design/"
            title="A Considerably Longer Title That Runs Past the End of the Line to Show How Two Lines Sit Together"
          >
            October 3, 2026 · repost from The Example blog
          </LinkListItem>
          <LinkListItem href="/design/" title={talk.title}>
            <TalkMeta talk={talk} />
          </LinkListItem>
          <LinkListItem href="/design/" title="An entry without a subtitle" />
        </LinkList>

        <Label>Notice</Label>
        <Notice>
          This is a repost, kept here as an archive. It was originally published
          on The Example blog on November 27, 2026.{' '}
          <ExternalLink href="https://example.com">
            Read the original
          </ExternalLink>
        </Notice>

        <Label>Page title (h1), meta line, text</Label>
        <h1 className="mb-2">The Quick Brown Fox Jumps Over the Lazy Dog</h1>
        <p className="t-meta mt-0">
          <TalkMeta talk={talk} />
        </p>
        <p>
          Typography is what language looks like. This paragraph is here to
          show the body text at its usual measure, with{' '}
          <a href="/design/">a link inside the site</a>,{' '}
          <ExternalLink href="https://example.com">a link that leaves it</ExternalLink>
          , some <strong>strong words</strong>, some <em>emphasis</em> and a
          bit of <code>inline_code()</code>.
        </p>
        <p>
          Numbers matter too: 0123456789, 1,024.50 USDC, 2026-11-27, 21:45.
          So do the awkward pairs: Illinois, rn vs m, 0O, 1lI, AVATAR, To Ty
          We, "quotes" and 'apostrophes', a dash - like this, and an ellipsis...
        </p>

        <h2>A Second Level Heading After a Paragraph</h2>
        <p>
          Grumpy wizards make toxic brew for the evil queen and jack. Pack my
          box with five dozen liquor jugs. The five boxing wizards jump
          quickly.
        </p>
        <ul>
          <li>An unordered list item</li>
          <li>
            Another one, long enough to wrap onto a second line so the hanging
            indent and the line height are visible
          </li>
        </ul>
        <ol>
          <li>An ordered list item</li>
          <li>And the next one</li>
        </ol>

        <h3>A Third Level Heading</h3>
        <blockquote>
          A blockquote: simple is better than complex, and complex is better
          than complicated.
        </blockquote>
        <pre>
          <code>{`const answer = 42;\nconsole.log('code block', answer);`}</code>
        </pre>
        <table>
          <thead>
            <tr>
              <th>Font</th>
              <th>License</th>
              <th>Weights</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Funktional Grotesk</td>
              <td>Trial</td>
              <td>6</td>
            </tr>
            <tr>
              <td>Overused Grotesk</td>
              <td>Open source</td>
              <td>9</td>
            </tr>
            <tr>
              <td>Routine</td>
              <td>Trial</td>
              <td>10</td>
            </tr>
          </tbody>
        </table>

        <Label>Video, figure caption, transcript</Label>
        <YouTubeEmbed
          id={youtubeRef(talk)!.id}
          title={talk.title}
          poster={`/images/talks/${talkSlug(talk)}.jpg`}
        />
        <figcaption className="not-prose t-meta mt-1">Slide 1 of 12</figcaption>
        <h2>Transcript</h2>
        <p className="t-meta">
          Auto-generated by YouTube, so names and technical terms may be wrong.
        </p>
        <p>
          <span className="t-meta tabular-nums">[00:00]</span> Hello everyone,
          thanks for coming. Today we are going to look at a lot of letters and
          decide which ones we like best.
        </p>

        <Label>Footer</Label>
      </main>
    </div>
  );
}
