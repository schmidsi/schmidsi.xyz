import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const origin = 'https://siemanu.com';
const read = (path: string) => readFileSync('out/' + path, 'utf8');
const urls = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)];
assert.ok(urls.length);
for (const [, url] of urls) {
  assert.equal(new URL(url).origin, origin);
  const html = read(new URL(url).pathname + 'index.html');
  assert.deepEqual(
    [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]),
    [url],
  );
}
assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));
assert.ok(read('rss.xml').includes(origin + '/rss.xml'));
