---
name: syndicate
description: Cross-post a published blog post from app/posts to X, LinkedIn, Substack, Bluesky and Farcaster through the Aside browser, then add the resulting post links as "Engage" links at the bottom of the blog post and republish. Use when the user wants to share, cross-post or syndicate a post.
---

# Syndicate a post

Posting publishes under the user's name. Aside fills in each composer and
stops before the final click, so the user can review and tweak the drafts.
Nothing gets posted until the user says go.

## 0. Preconditions

- The post is live on https://ses.eth.limo/posts/<slug>/ (run
  `pnpm run publish` first). Every platform version links there, and link
  cards need the live preview image.
- Read `aside guide` once per session. Drive each platform with
  `aside exec` and watch the session, reporting every minute or so.
- Run `aside settings save-sessions true` first. Unsaved sessions can't be
  resumed ("Session not found"), and a fresh session doesn't find the
  reviewed composer tabs, so the user's edits get lost.
- Ask the user to log in to Farcaster in Aside before drafting. It is often
  logged out, and login needs the phone (QR code in the Farcaster app). If
  the user skips it, syndicate without Farcaster and leave it out of the
  engage links.

## 1. Write one version per platform

Source: `app/posts/<slug>.mdx`. Write each version, plus the image as
`image.png`, to `~/.aside/u/0/syndicate/<slug>/` and show all of them to the
user. Aside sessions run in their own working folder and their default
permission policy blocks reads outside `~/.aside`, so always give them
absolute paths into that folder. For uploads they copy the file into their
session folder first, which is fine.

| Platform  | Text | Links | Handles |
|-----------|------|-------|---------|
| X         | Full text if the account can post long text (check the composer's limit), otherwise a thread of posts up to 280 characters each | None, not even the blog URL: X reaches fewer people with posts that link off the platform | Keep the @handles |
| LinkedIn  | Full text | None, not even as a first comment: LinkedIn reportedly shows posts with outside links to fewer people, and a link comment adds nothing (Simon's call). With a story, attach its slides: as a PDF they show as a swipeable document, but document posts can't be boosted. Several images can. Ask which | Drop the X handles ("Greg (@gregskril)" becomes "Greg"), then tag each person or company as a LinkedIn mention in the composer. Only tag confident matches, report the rest |
| Substack  | Full post, with title, subtitle (frontmatter description) and the image on top. Send it to subscribers by email | Keep the inline links, handles link to X | Keep them as links to x.com |
| Bluesky   | The frontmatter description as the teaser (or one the user wrote, never write your own), plus the blog URL. Posts are capped at 300 characters, and a thread of the full text reads worse than the link card | Only the blog URL | Drop them, X handles don't exist there |
| Farcaster | Full text in one cast if the account allows long casts (Pro), otherwise a thread of casts up to 1024 bytes each | Only the blog URL, at the end as "Full post with links: <url>". The engage links live on the blog | Drop them |
| Instagram | Only for posts with a story: the slides (`stories/<slug>/01.png` …, from `pnpm pictures`) as one carousel. Caption: the frontmatter description, then "Full post: ses.eth.limo (link in bio)" | None, links in captions don't work | Drop them |

**Instagram: choose 4:5 in the crop step** (crop icon, bottom left, before
"Next"). Instagram's default is a square, which cuts the slides at top and
bottom, and the profile grid (3:4 tiles) then cuts the text at the sides.
Remind Simon every time, and have him check the grid tile right after
posting.

For every platform, turn markdown links into their plain link text, except
on Substack. Attach the frontmatter `image` (in `public/`) where the
composer allows it. Leave it off Bluesky and Farcaster, where the blog link
card shows it.

## 2. Draft and stop

Run one `aside exec` per platform in parallel. Each one opens the composer,
pastes the text, attaches the image and **stops before posting**. The
prompt must say that explicitly. If a platform isn't logged in, ask the
user to log in in Aside, then resume the session with
`aside session resume <id> "..."` (ids from `aside session list`). Each
session reports when it's done, so run them in the background and read
their output.


The user reviews and edits in the open composers. Wait for their go.

## 3. Post and collect links

The user usually posts from the reviewed composers themselves and sends the
links. Otherwise resume each session with "post it and return the URL of the
published post". Store canonical URLs without tracking parameters: resolve
short links (lnkd.in), and for Substack take `canonical_url` from
`https://<pub>.substack.com/api/v1/archive?sort=new&limit=3` instead of a
note link.

## 4. Engage links on the blog

Add the links to the post's frontmatter, in this order:

```yaml
engage:
  X: https://x.com/...
  LinkedIn: https://www.linkedin.com/...
  Substack: https://....substack.com/p/...
  Bluesky: https://bsky.app/profile/.../post/...
  Farcaster: https://farcaster.xyz/...
  Instagram: https://www.instagram.com/p/...   # posts with a story: the slides as a 4:5 carousel
```

The post page renders them as an "Engage" line at the bottom. Commit, run
`pnpm test`, push, and run `pnpm run publish`. The user signs the ENS
transaction in the browser.
