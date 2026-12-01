# Issue 009: Point ses.eth at the Pinned Update of the Hiring Post

**Status:** Open, waiting for Simon's wallet
**Created:** 2026-12-01

Hand-over note. The edits to "Do Not Outsource Hiring To AI" and its story
(commit b0264ce) are built and pinned, but ses.eth still serves the previous
version: the ENS transaction needs Simon's browser wallet, which was not at
hand on this machine.

## State

- Pinned on Filebase only, check-pack passed:
  `bafybeidywibzo5hxdi7azktrmyruzefr7nrq5c6wqp3jr5hl3i6wazqedu`
  (https://bafybeidywibzo5hxdi7azktrmyruzefr7nrq5c6wqp3jr5hl3i6wazqedu.ipfs.dweb.link)
- Built from 0ced455 (also has the updated omarchy-on-a-mac skill), so this CID
  is the site as it is on main at the time of writing.
- Filecoin refused the upload twice (`fetch failed`, `NGHTTP2_REFUSED_STREAM`),
  although `pnpm run storage` reports the provider up. Retry with
  `PROVIDERS=Filecoin pnpm run deploy`: the build is reproducible, so it pins
  the same CID. Until then Filebase is the only copy.
- `setContenthash` was never signed. The publish run was stopped while it
  waited for approval, so IndexNow was not pinged either.

## To finish

1. With the wallet at hand (or by hand on explorer.ens.domains: ses.eth, content hash `ipfs://<CID>`, then the IndexNow ping is still missing):
   - Nothing changed on the site since 0ced455: `pnpm run publish bafybeidywibzo5hxdi7azktrmyruzefr7nrq5c6wqp3jr5hl3i6wazqedu`
     (ENS only, no rebuild).
   - Otherwise: `pnpm run publish` (rebuilds and pins a new CID).
2. Approve `setContenthash` at the `http://localhost:8545/tx/...` url the
   script prints. On Linux no tab opens by itself, open it by hand.
3. Check https://ses.eth.limo/posts/do-not-outsource-hiring-to-ai/ shows the
   new text ("They'll perform better in another team").
4. The story changed, so the Instagram slides are outdated:
   `pnpm pictures do-not-outsource` (with `pnpm dev` running), then upload
   `stories/do-not-outsource-hiring-to-ai/` by hand. The OG image is still
   right (title and description did not change).

Then move this file to `done/`.

## Also new in this session (for context)

- The site is now also worked on from Linux (Omarchy). `pnpm chrome` and
  `pnpm pictures` find Chrome or Chromium there.
- Deploy keys come from the 1Password service account "Simarchy" (read-only
  on `Agents - Privileged`). Its token is in the system keyring, loaded by
  `scripts/op.sh`, so deploys need no 1Password prompt.
- In dev, `?cards` on a post url shows its OG image and slides beside the
  text, and edits to a post's `.mdx` or `.story.md` show up without a reload.
