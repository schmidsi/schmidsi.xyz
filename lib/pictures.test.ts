import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ogImage, pictureJobs } from './pictures.ts';

test('ogImage is the path of the picture when the file exists', () => {
  assert.equal(
    ogImage('nouns', (file) => file.endsWith('public/images/og/nouns.png')),
    '/images/og/nouns.png',
  );
  assert.equal(
    ogImage('nouns', () => false),
    undefined,
  );
});

test('pictureJobs lists the OG images and the slides of every story', () => {
  const jobs = pictureJobs(
    [{ slug: 'a' }, { slug: 'b', image: '/images/own.png' }],
    (slug) => (slug === 'a' ? 2 : 0),
  );
  assert.deepEqual(jobs, [
    {
      url: '/export/og/home/',
      file: 'public/images/og/home.png',
      width: 1200,
      height: 630,
    },
    // b brings its own image, so it gets none
    {
      url: '/export/og/a/',
      file: 'public/images/og/a.png',
      width: 1200,
      height: 630,
    },
    // 2 slides plus the closing one
    ...[1, 2, 3].map((page) => ({
      url: `/export/story/a/${page}/`,
      file: `stories/a/0${page}.png`,
      width: 1080,
      height: 1350,
    })),
  ]);
});
