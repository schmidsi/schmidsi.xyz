import Link from 'next/link';
import { SiteName } from '@/components/SiteHeader';
import { alternates } from '@/lib/site';
import { Notebook } from './Notebook';

export const metadata = {
  title: 'Brand manual · Simon Emanuel',
  description: 'A working guide to my writing, photography, film and sound.',
  alternates: alternates('/design/brand/'),
};

const overview = [
  [
    'Who',
    'I’m Simon Emanuel. I studied computer science, design and management. I worked on onchain asset management at Melonport and now lead developer relations at ENS Labs.',
  ],
  [
    'Why',
    'I want to understand what we can own, verify and delegate as money moves into software and AI starts acting on our behalf.',
  ],
  [
    'How',
    'Ask the people who build these systems. Test their claims in code. Draw the parts that are hard to explain. Architecture shapes the frame. My years producing electronic music and DJing shape the timing.',
  ],
  [
    'What',
    'Essays, conversations and short films about programmable finance. My starting question for tokenized assets is simple. What do I own if the issuer disappears?',
  ],
];

const references = [
  [
    'Seascapes',
    'Hiroshi Sugimoto',
    'https://www.sugimotohiroshi.com/seascapes-1',
    'Compare the Caribbean Sea with the Baltic Sea. The horizon stays still while the whole mood shifts.',
  ],
  [
    'test pattern',
    'Ryoji Ikeda',
    'https://www.ryojiikeda.com/project/testpattern/',
    'Look at the size of a person against a room full of data. Use a figure to give an abstract system scale.',
  ],
  [
    'Says',
    'Nils Frahm',
    'https://www.erasedtapes.com/releases/eratp055-nils-frahm-spaces',
    'Listen for how much can change around one repeating phrase. Allow a guest the same time to develop an idea.',
  ],
  [
    'Order From Chaos',
    'Max Cooper',
    'https://www.maxcooper.net/order-from-chaos',
    'Watch individual events turn into a rhythm. Could a film make a payment network legible one transfer at a time?',
  ],
];

export default function Brand() {
  return (
    <main>
      <Link href="/" aria-label="Simon Emanuel home">
        <SiteName />
      </Link>
      <nav className="t-meta mt-10 flex flex-wrap gap-x-4 gap-y-2 underline">
        {['Overview', 'Direction', 'Inspiration'].map((t) => (
          <a key={t} href={'#' + t.toLowerCase()}>
            {t}
          </a>
        ))}
      </nav>
      <article className="prose">
        <h1 id="overview" data-note="Overview" className="mt-8!">
          Brand manual
        </h1>
        <figure data-note="Passage">
          <a href="/brand/cover.png">
            <img
              className="my-0!"
              src="/brand/cover.png"
              width="1774"
              height="887"
              alt="A lone figure crossing the shadow of a concrete cantilever"
            />
          </a>
          <figcaption>Passage · AI image study</figcaption>
        </figure>
        {overview.map(([k, v]) => (
          <p key={k} data-note={k}>
            <strong>{k}.</strong> {v}
          </p>
        ))}
        <h2 id="direction">Creative direction</h2>
        <section data-note="Voice">
          <h3>Start with a question</h3>
          <p>
            Let the tension come from the subject. Ask an issuer, “You said
            settlement was instant. When can I spend the money?” Follow the
            answer through one real transaction.
          </p>
        </section>
        <section data-note="Typography">
          <h3>Let the words carry the identity</h3>
          <p>
            Stack Simon above Emanuel. Use Figtree for the voice and Roboto Mono
            for code. Keep the page neutral so colour belongs to the subject.
            The same question should read well as an essay title, a link preview
            and a slide.
          </p>
          <div className="not-prose flex border border-neutral-200 font-mono text-xs">
            {['#171717', '#737373', '#FFFFFF'].map((c, i) => (
              <span
                key={c}
                className="flex-1 pt-14 pb-2 text-center"
                style={{
                  backgroundColor: c,
                  color: i === 2 ? '#171717' : 'white',
                }}
              >
                {c}
              </span>
            ))}
          </div>
          <p className="t-meta">
            Compare <Link href="/design/">text styles</Link>,{' '}
            <Link href="/design/og/">link previews</Link> and{' '}
            <Link href="/design/slides/">story slides</Link>.
          </p>
        </section>
        <section data-note="Framing">
          <h3>Give scale a human reference</h3>
          <p>
            Open wide on the exchange. Cut to the guest’s hands as they explain
            a trade. Hold on their face when they hesitate. Leave a little room
            sound around the answer.
          </p>
          <figure>
            <a href="/brand/trio.png">
              <img
                className="my-0!"
                src="/brand/trio.png"
                loading="lazy"
                alt="Black wool, a sunlit concrete room with a vermilion curtain and aluminium synthesizer controls"
              />
            </a>
            <figcaption>Cloth, space, instrument · AI image study</figcaption>
          </figure>
        </section>
        <h2 id="inspiration">Inspiration</h2>
        <p>
          These studies explore a single idea across photography, sound and
          moving image. Keep one element steady and listen for what changes
          around it.
        </p>
        <div className="not-prose grid grid-cols-3 gap-2">
          {['cover', 'trio', 'phase'].map((n, i) => (
            <a
              key={n}
              data-note={['Scale', 'Light', 'Rhythm'][i]}
              href={'/brand/' + n + (i === 2 ? '.jpg' : '.png')}
            >
              <img
                className="aspect-[3/4] w-full object-cover"
                style={{ objectPosition: i === 0 ? '78%' : '50%' }}
                src={'/brand/' + n + (i === 2 ? '.jpg' : '.png')}
                alt={['Scale', 'Light', 'Rhythm'][i]}
              />
            </a>
          ))}
          <a className="col-span-2" data-note="Texture" href="/brand/trio.png">
            <img
              className="aspect-[2/1] w-full object-cover object-left"
              src="/brand/trio.png"
              alt="Fabric and architecture"
            />
          </a>
          <a data-note="Shadow" href="/brand/shadow.jpg">
            <img
              className="h-full w-full object-cover"
              src="/brand/shadow.jpg"
              alt="Parallel cast shadows"
            />
          </a>
        </div>
        <section data-note="Room tone">
          <h3>Room tone</h3>
          <p className="t-meta">Audio · 16 seconds · AI-assisted synthesis</p>
          <audio
            controls
            preload="none"
            className="w-full"
            src="/brand/room.mp3"
          />
          <p>
            A low pulse at 96 BPM, a delayed chord and a trace of noise. Listen
            once before playing Phase.
          </p>
        </section>
        {['shadow', 'phase'].map((id, i) => (
          <section key={id} data-note={i ? 'Phase' : 'Moving light'}>
            <h3>{i ? 'Phase' : 'Moving light'}</h3>
            <p className="t-meta">
              {i ? 'Image and sound' : 'Silent film'} · 16 seconds · AI-assisted
              animation
            </p>
            <video
              className="w-full"
              aria-label={
                i
                  ? 'Lines moving to the pulse of Room tone'
                  : 'Shadows shifting across a fixed plane'
              }
              controls
              playsInline
              preload="none"
              muted={!i}
              poster={'/brand/' + id + '.jpg'}
              src={'/brand/' + id + '.mp4'}
            />
            <p>
              {i
                ? 'The lines contract on the pulse of Room tone. Does seeing the beat change what you hear?'
                : 'A locked frame and a travelling shadow. Try this as a pause between two interviews.'}
            </p>
          </section>
        ))}
        <h3>Reference works</h3>
        {references.map(([title, artist, url, why]) => (
          <p key={title} data-note={title}>
            <a href={url}>{title}</a> · {artist}
            <br />
            {why}
          </p>
        ))}
      </article>
      <Notebook />
    </main>
  );
}
