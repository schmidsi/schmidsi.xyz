import { Fragment } from 'react';
import { ExternalLink } from '@/components/ExternalLink';
import { talkContext } from '@/app/speaking/talks';
import { viewsSummary } from '@/app/speaking/views';
import type { Talk } from '@/app/speaking/talks';

// "Workshop · Devcon SEA, Bangkok · 2024 · 243 views · with Rob, Abena": the grey line of
// a talk, in the list and on its own page.
export function TalkMeta({ talk }: { talk: Talk }) {
  return (
    <>
      {talkContext(talk)}
      {viewsSummary(talk) && ` · ${viewsSummary(talk)}`}
      {talk.with && (
        <>
          {' · with '}
          {talk.with.map((person, i) => (
            <Fragment key={person.href}>
              {/* nowrap keeps the comma next to the icon */}
              <span className="whitespace-nowrap">
                <ExternalLink href={person.href}>{person.name}</ExternalLink>
                {i < talk.with!.length - 1 && ','}
              </span>
              {i < talk.with!.length - 1 && ' '}
            </Fragment>
          ))}
        </>
      )}
    </>
  );
}
