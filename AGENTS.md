# AGENTS.md

This file provides guidance to agentic coding agents working in this repository.

## Philosophy: Low Dependencies, High Hackability

⚠️ **CRITICAL**: This project intentionally minimizes dependencies.

Before suggesting ANY new dependency:
1. Check if it can be implemented in <100 lines of code → implement it yourself
2. Verify it's officially maintained (Next.js team, React team, Vercel, etc.)
3. Confirm it has minimal transitive dependencies
4. Consider maintenance burden over next 2+ years

**We prefer:**
- Writing code ourselves over adding packages
- Official packages over community packages  
- Boring, stable tech over exciting, new tech
- Understanding > abstraction

## Commands

- `pnpm dev` - Start development server at http://localhost:3000, plus the Agentation annotation server on :4747
- `pnpm dev:chrome` - `pnpm dev` plus `pnpm chrome` once the server answers, in one command
- `pnpm chrome [url]` - Open a separate-profile Chrome with remote debugging on :9222, where the global chrome-devtools MCP connects, so the agent can see and drive the dev server
- `pnpm build` - Build for production (static generation + RSS)
- `pnpm start` - Start production server
- `pnpm post:new "Title"` - Scaffold a draft post at `app/posts/_<slug>.mdx` with today's date. Drop the underscore to publish
- `pnpm pictures [filter]` - With `pnpm dev` running: save the OG images (`public/images/og/`, commit them) and the story slides (`stories/<slug>/`, gitignored, upload by hand) as PNG. Run it after adding a post or a story, or changing a title, a description or the picture styles
- `pnpm test` - Run script tests (`node --test`, no test framework)
- Scripts in `scripts/` are TypeScript run directly by Node (type stripping, no build step). Use erasable syntax only (no `enum`) and import with the `.ts` extension
- `pnpm run deploy` - Build, check, and pin to IPFS via Filebase (uploads first) and Filecoin, prints the Root CID. Succeeds if at least one provider worked. Keys come from 1Password through a service account that can read only `Agents - Privileged`, token in `OP_SERVICE_ACCOUNT_TOKEN` or the system keyring (`scripts/op.sh`). `PROVIDERS=Filebase pnpm run deploy` overrides the list
- `pnpm run publish [CID]` - Deploy, then point ses.eth at the CID (signed in the browser via browser-rpc, or with `ENS_SIGNER_KEY`). With a CID it only updates ENS. Always use `run`: bare `pnpm publish` and `pnpm deploy` are built-in pnpm commands
- `pnpm run site <label> [CID]` - Pin `sites/<label>` as is (no build) and point `<label>.ses.eth` at it, live at `https://<label>.ses.eth.limo`. One wallet signature, also for a new subdomain: no subname registration, the record for the full name lives on the ses.eth resolver (wildcard resolution)
- `pnpm run storage [topup [amount]]` - Filecoin storage runway (USDFC in Filecoin Pay, days left, provider health). `topup` deposits wallet USDFC (default: all of it). omnipin never tops up after the first deploy, so this drains unless topped up. `publish` warns below 60 days or when the provider is down

## Naming

- The author is named only "Simon Emanuel" (titles, metadata, frontmatter, feeds). Never add "Schmid". Handles, URLs and email addresses stay as they are

## Code Style

- **Formatting**: Prettier enforced - single quotes, semicolons, trailing commas, 80 char width
- **Indentation**: 2 spaces (EditorConfig enforced)
- **TypeScript**: Enabled with `strictNullChecks` but not full strict mode (hackability > strictness)
- **Imports**: Use `@/*` path aliases, type imports with `import type`
- **Components**: Named exports for components, default exports for pages
- **Naming**: camelCase for variables/functions, PascalCase for components
- **Error Handling**: Try-catch with console.error for async operations
- **React**: Functional components with hooks, Server Components by default, 'use client' when needed
- **Styling**: Tailwind CSS with custom font variables (Figtree, Roboto Mono)

## Architecture Notes

- **Static export for IPFS** - `output: 'export'`, no server at runtime; interactivity is client-side JS only
- **Next.js 16 App Router** - Server Components run at build time and prerender to static HTML
- **MDX via @mdx-js/mdx** - Compiled inline in post page (no separate abstraction)
- **Content colocated with routes** - MDX files in `app/posts/` alongside route handlers
- **Redirects in `redirects.json`** - `{ "/old/path/": "/new/path/" }`. No server means no HTTP redirects, so after `next build` `scripts/redirects.ts` writes a meta-refresh `index.html` for each old path into `out/`. Add an entry whenever a page moves. The build fails if a redirect would overwrite a real page
- **RSS at build time** - `scripts/generate-rss.ts` writes `public/rss.xml` before `next build`
- **`public/.well-known/atproto-did` is load-bearing** - Bluesky verifies the `ses.eth.limo` handle with it. Omnipin is patched (`patches/`) to keep dot-paths, and `scripts/check-pack.sh` fails the deploy if it goes missing
- **Agentation toolbar in dev only** - `components/DevAnnotations.tsx` renders the Agentation feedback toolbar under `pnpm dev`. Annotations go to `agentation-mcp` on :4747, which `scripts/dev.sh` starts and stops with the dev server. The `agentation` server in `.mcp.json` runs `--mcp-only` and proxies to it, so the agent reads them over MCP. A session must not own the port: it dies with the session and no other session takes over. If the MCP call fails, the annotations are still in the page's `localStorage` under `feedback-annotations-<path>`. Production drops it, `scripts/check-pack.sh` fails the deploy if it leaks into `out/`
- **Minimal: can we remove it?** - the design question for every element, on the site and in pictures. If removing it loses nothing, it stays out. No decoration (bars, borders, icons, badges), no information the context already gives (a date or domain in an OG image, page numbers on a slide). Propose less, not more
- **White background, always** - the site and every picture made for it (OG images, slides) are dark text on white. No dark mode, no dark or colored variants, do not propose them. Light grey boxes (`bg-neutral-100`) inside a page are fine
- **Two text colors, all neutral** - `ink` for all text, headings and body alike, and `secondary` for lines that step back (`text-ink`, `text-secondary`, defined in `app/globals.css`). Boxes and lines use Tailwind's `neutral` scale. Never `gray`, `slate` or pure black: the first two are tinted blue
- **Text styles** - every piece of text is a named style, like in a word processor: a `.t-*` class from `app/globals.css` (`t-meta`, `t-list-title`, ...) or a prose element (`h1`, `h2`, body text). Do not style text with ad hoc `text-sm text-gray-500` combinations, use a style, and add a new one to `lib/type-styles.ts` only when no existing one fits. Lists of links are always `components/LinkList.tsx`. `/design` shows every component and style with dummy text (shipped, but `noindex` and not in the sitemap): add new components there
- **Pictures are pages** - OG images (1200x630, `components/OgImage.tsx`) and story slides (1080x1350, `components/StorySlide.tsx`) are HTML in a `components/Canvas.tsx`, to be saved as screenshots. They share the fonts and text styles of the site, so the type sidebar works on them. Everything inside a canvas is sized in px, never rem. `/design/og/` and `/design/slides/` show them all. In dev, `?cards` on a post url shows its OG image and slides in a column to the right of the text, shrunk to fit it, full size on hover (`components/DevCards.tsx`). A story is a post retold in slides, `app/posts/<slug>.story.md`: slides separated by `---`, each an optional `#` heading plus paragraphs, the first slide is title and hook (`lib/story.ts`). `pnpm pictures` (`scripts/pictures.ts`) photographs the single-picture pages under `/export/` with a headless Chrome. Local only, CI has no Chrome. A post without `image` in its frontmatter uses `public/images/og/<slug>.png` as its link preview, every other page falls back to `home.png` (`lib/pictures.ts`)
- **Type sidebar in dev only** - the "Aa" button top right (key `f`) opens `components/TypeSidebar.tsx`: font, size, weight and spacing per text style, five slots to compare (keys `1` to `5`, `1` is the site as it is), stored in `localStorage` under `type-sidebar`. It only injects a stylesheet, "Copy CSS" exports it, and a decision becomes permanent by moving that CSS into `app/globals.css`. The candidates (Funktional Grotesk, Routine, Avenir Next) are trial or commercial fonts, found by name among the fonts installed on the machine, never commit their files. `scripts/check-pack.sh` fails the deploy if the sidebar leaks into `out/`. To make a new font comparable to the others (same weight and width, same line breaks), see `scripts/type-calibration/`
- **Archive pages for external appearances** - every entry in `app/speaking/talks.ts` gets `/speaking/<slug>/` with a click-to-play YouTube embed (`components/YouTubeEmbed.tsx`, nothing loads from YouTube before the click) and the transcript from `app/speaking/transcripts/<slug>.md` (YouTube auto captions, paragraphs start with `[mm:ss]`). A new YouTube talk needs its transcript file, a test fails without it
- **Reposts** - external posts live in `app/posts/` like any post, with `canonical: <original url>` and `publisher` in the frontmatter. The page shows a repost notice and sets `<link rel="canonical">` to the original. Reposts stay out of the RSS feed. Images are copied to `public/images/`
- **Search engines and AI crawlers** - every page sets its canonical url on `ses.eth.limo` via `alternates()` from `lib/site.ts` (the same CID is served on many gateways). `lib/sitemap.ts` lists talks, posts and skills with `lastmod` from git, reposts stay out. `/llms.txt` comes from `lib/llms.ts`. `pnpm run publish` pings IndexNow with new and changed pages (key file in `public/`, see `scripts/indexnow.ts`). Google has no ping, it reads the sitemap via Search Console
- **Client components only when needed** - 'use client' islands (e.g. Mermaid diagrams)
- **Low dependency count** - Intentionally minimal for hackability and maintainability

## File Organization

- `app/` - Routes, pages, and MDX content (App Router)
  - `app/posts/*.mdx` - Blog posts colocated with routes (underscore prefix = draft)
  - `app/posts/[slug]/page.tsx` - Post route handler with inline MDX compilation
  - `app/skills/<name>/SKILL.md` - Agent skills (plain directories, copyable as-is), listed on the home page, rendered at `/skills/<name>/` and served raw at `/skills/<name>/SKILL.md`. Keep them generic: no assumptions about this app. Published and last-edit dates come from `git log --follow` on `SKILL.md` (no date frontmatter), so move existing content in with a pure `git mv` commit before editing it. Images live in the skill's `assets/`; append `#phone` to a phone screenshot's url (`![...](assets/x.png#phone)`) to cap it at 300px on the page
  - `app/speaking/talks.ts` - Recorded talks as plain data, newest first, rendered at `/speaking/`. `featured` talks lead the page and are listed on the home page
- `sites/<label>/` - Standalone static sites, each with an `index.html`, separate from the Next.js app. Published with `pnpm run site <label>`
- `components/` - Reusable React components
- `lib/` - Utility functions (posts)
- `public/` - Static assets
- `docs/issues/` - Issues as a kanban board, one folder per column: `backlog/`, `prioritized/`, `done/`, `dropped/`. Move a file with `git mv` to change its status. Numbers are global and never reused.

## Context & Resources

- Ethereum Identity Kit library on Context7: `/ethereumidentitykit/docs`

## When Making Changes

- Errors and warnings in the dev console or `.next/dev/logs/next-development.log` are bugs to fix, even when they are unrelated to the task. Fix them, or name them in the reply if the fix is out of scope. Never skip past them silently

- Never ask for confirmation before changing files - just do it. We have git.
- Commit autonomously and often. Use `git -c user.email="simon+agent@schmid.io" -c user.name="Simon Agent" -c commit.gpgsign=false commit` to bypass 1Password/GPG signing.
- If git fails with "1Password: Could not connect to socket":
  1. Check if 1Password running: `ps aux | grep -i "1password" | grep -v grep | grep -v browser-helper`
  2. If not running: `open -a "1Password"`
  3. Wait a few seconds, then retry
- Simple is better than complex
- Keep it hackable - complexity is the enemy
- Write obvious code - clever code breaks
- Document WHY not WHAT - code shows what, comments show why
