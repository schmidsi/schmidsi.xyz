import data from './views.json' with { type: 'json' };
import { talkSlug } from './talks.ts';
import type { Talk } from './talks.ts';

// View counts, a snapshot: build in public, even when the numbers are small.
// `asOf` is the day they were read. Refresh by reading the counts again from
// YouTube, X and SlideShare, and changing the date.
export interface ViewCount {
  source: string;
  count: number;
  // What was counted when it is not a plain recording
  label?: string;
}

export const viewsAsOf: string = data.asOf;

const views = data.talks as Record<string, ViewCount[]>;

export function getViews(talk: Talk): ViewCount[] {
  return views[talkSlug(talk)] ?? [];
}

export function totalViews(talk: Talk): number {
  return getViews(talk).reduce((sum, view) => sum + view.count, 0);
}

export function allViews(talks: Talk[]): number {
  return talks.reduce((sum, talk) => sum + totalViews(talk), 0);
}

export function formatCount(count: number): string {
  return count.toLocaleString('en-US');
}

// "243 views", or "1,342 views on YouTube, 20,158 on X" when it is more than
// one place. Sources are kept apart: an X post's views and a video's are not
// the same thing, but both are public numbers.
export function summarize(counts: ViewCount[]): string {
  const bySource = new Map<string, number>();
  for (const { source, count } of counts) {
    bySource.set(source, (bySource.get(source) ?? 0) + count);
  }
  const parts = [...bySource].map(
    ([source, count]) => [source, count] as const,
  );
  if (parts.length === 0) return '';
  if (parts.length === 1) {
    const [[source, count]] = parts;
    return `${formatCount(count)} views${source === 'YouTube' ? '' : ` on ${source}`}`;
  }
  return parts
    .map(([source, count], i) =>
      i === 0
        ? `${formatCount(count)} views on ${source}`
        : `${formatCount(count)} on ${source}`,
    )
    .join(', ');
}

export function viewsSummary(talk: Talk): string {
  return summarize(getViews(talk));
}

export function allViewsSummary(talks: Talk[]): string {
  return summarize(talks.flatMap(getViews));
}
