# Issue 009: Point ses.eth at the Pinned Update of the Hiring Post

**Status:** Done, 2026-12-01. Shared on X, LinkedIn, Substack, Bluesky, Farcaster and Instagram. The engage links are in `bafybeiethui6hji52gvtlyjeulgo7juqllff46xpc5rlo7gjmgoepvq5vm`, Simon sets the contenthash by hand. Filecoin: issue 011
**Created:** 2026-12-01

Hand-over note. The edits to "Do Not Outsource Hiring To AI" and its story
(commit b0264ce) are built and pinned, but ses.eth still serves the previous
version: the ENS transaction needs Simon's browser wallet, which was not at
hand on this machine.

## Done

- ses.eth points at `bafybeidywibzo5hxdi7azktrmyruzefr7nrq5c6wqp3jr5hl3i6wazqedu`
  (set by hand on explorer.ens.domains, 2026-12-01). ses.eth.limo serves the
  new post text and the updated omarchy-on-a-mac skill.
- Slides and per-platform texts are in `stories/do-not-outsource-hiring-to-ai/`
  (gitignored): `01.png`–`07.png`, `x.txt`, `linkedin.txt`,
  `linkedin-first-comment.txt`, `substack.md`, `bluesky.txt`,
  `farcaster.txt`, `instagram-caption.txt`. Rules per platform: the
  syndicate skill.

## Left

1. Simon posts by hand (not through Aside, to avoid bot detection), then
   sends the links. Add them as `engage:` in the post's frontmatter (order
   and canonical urls: syndicate skill, step 4), commit, `pnpm test`, push,
   `pnpm run deploy`, and Simon sets the contenthash by hand again.
2. Filecoin has no copy of this CID: it refused the upload twice (`fetch
   failed`, `NGHTTP2_REFUSED_STREAM`) while `pnpm run storage` reports the
   provider up. The next deploy retries anyway.
3. IndexNow answered 403 to a manual ping of the two changed pages, although
   the key file is served (200). Maybe eth.limo blocks its verifier. Check
   on the next publish, whose ping goes through the same path.

Then move this file to `done/`.
