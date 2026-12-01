// Saves the pictures of the site as PNG: the OG image of the home page and of
// every post (public/images/og, committed) and the slides of every story
// (stories/<slug>/, to upload by hand). Each picture is a page under /export/
// of the running dev server, photographed by a headless Chrome.
//
// Local only, not part of the build: CI has no Chrome, and committed files
// keep the build (and thus the IPFS CID) reproducible.
//
// Usage: pnpm pictures [filter]   (with `pnpm dev` running)
//        pnpm pictures surfing    only pictures whose path contains "surfing"

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { getPosts } from '../lib/posts.ts';
import { pictureJobs } from '../lib/pictures.ts';
import { getStory } from '../lib/story.ts';

const base = process.env.BASE_URL ?? 'http://localhost:3000';
// On Linux, the first Chrome or Chromium on the PATH
const chrome =
  process.env.CHROME ??
  (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    : ['google-chrome-stable', 'google-chrome', 'chromium', 'chromium-browser']
        .map((name) =>
          (process.env.PATH ?? '')
            .split(':')
            .map((dir) => path.join(dir, name))
            .find((p) => fs.existsSync(p)),
        )
        .find(Boolean));
const filter = process.argv[2] ?? '';

if (!chrome) {
  console.error('No Chrome or Chromium found. Set CHROME to its binary.');
  process.exit(1);
}

try {
  await fetch(base);
} catch {
  console.error(`No dev server at ${base}. Start it with: pnpm dev`);
  process.exit(1);
}

const jobs = pictureJobs(
  getPosts(),
  (slug) => getStory(slug)?.length ?? 0,
).filter((job) => job.url.includes(filter));

// Its own profile: never touches a running Chrome
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'pictures-'));
try {
  for (const { url, file, width, height } of jobs) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    execFileSync(
      chrome,
      [
        '--headless=new',
        `--user-data-dir=${profile}`,
        `--screenshot=${path.resolve(file)}`,
        `--window-size=${width},${height}`,
        '--force-device-scale-factor=1',
        '--hide-scrollbars',
        // Gives web fonts time to load before the picture is taken
        '--virtual-time-budget=10000',
        base + url,
      ],
      { stdio: 'ignore' },
    );
    console.log(file);
  }
} finally {
  fs.rmSync(profile, { recursive: true, force: true });
}
