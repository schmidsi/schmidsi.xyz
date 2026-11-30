import { test } from 'node:test';
import assert from 'node:assert/strict';
import data from './views.json' with { type: 'json' };
import { talks, talkSlug } from './talks.ts';
import { summarize } from './views.ts';

test('every view count belongs to an existing talk', () => {
  const slugs = new Set(talks.map(talkSlug));
  for (const slug of Object.keys(data.talks)) {
    assert.ok(slugs.has(slug), `no talk for views of ${slug}`);
  }
});

test('summarize keeps sources apart', () => {
  assert.equal(summarize([]), '');
  assert.equal(summarize([{ source: 'YouTube', count: 1770 }]), '1,770 views');
  assert.equal(
    summarize([{ source: 'SlideShare', count: 361 }]),
    '361 views on SlideShare',
  );
  assert.equal(
    summarize([
      { source: 'YouTube', count: 1342 },
      { source: 'X', count: 20 },
      { source: 'X', count: 5 },
    ]),
    '1,342 views on YouTube, 25 on X',
  );
});
