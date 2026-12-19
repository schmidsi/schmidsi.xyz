# siemanu.com

Personal website and blog for ses.eth - a hackable Next.js playground embracing "Blogosphere 2.0".

## Publishing

Every push to `main` builds the static site, checks each sitemap page against
its canonical link and deploys `out/` to the `siemanu` Worker. GitHub Actions
uses the repository variable `CLOUDFLARE_ACCOUNT_ID` and secret
`CLOUDFLARE_API_TOKEN`. To check locally without publishing, run
`pnpm build && node scripts/check-canonical.ts && cf deploy out --dry-run`.

The same export works on IPFS. Use `pnpm run deploy` to pin it or
`pnpm run publish` to also update ses.eth with a wallet signature.
The manual IPFS workflow requires separate storage credentials and never
updates ENS. Keep the Bluesky verification file on the gateway.

## Quick Start

```bash
pnpm install    # Install dependencies
pnpm dev        # Start dev server at http://localhost:3000
pnpm dev:chrome # Dev server plus a Chrome the agent can drive (CDP on :9222)
pnpm build      # Build for production (generates RSS + builds Next.js)
pnpm start      # Start production server
pnpm post:new "Title" # Scaffold a draft post in app/posts/
```

## 🎯 Philosophy: Low Dependencies, High Hackability

This site is intentionally built with **minimal dependencies** to maximize:
- **Hackability**: Easy to understand, modify, and experiment with
- **Maintainability**: Fewer dependencies = fewer breaking changes
- **Control**: Direct access to Next.js primitives without abstractions
- **Learning**: Perfect playground for testing new ideas

We avoid heavy frameworks and stick to official, well-maintained packages:
- Next.js core features (no extra frameworks)
- Official next-mdx-remote (no static site generators)
- Standard Web3 libraries (wagmi, viem)

## Overview

Next.js 16 + App Router blog with Web3 integration. Features:

- Personal blog posts in MDX
- Dynamic OG images per page (planned)
- Web3 identity (ENS, Bluesky/ATProto)
- Auto-generated RSS feeds
- Ethereum wallet connectivity

## Architecture

### Technology Stack (Minimal by Design)

**Core:**
- Next.js 16 (App Router)
- TypeScript  
- React 18

**Content:**
- next-mdx-remote (official Next.js MDX support)
- gray-matter (frontmatter parsing)

**Styling:**
- Tailwind CSS
- @tailwindcss/typography

**Web3:**
- wagmi + viem (Ethereum)

**State:**
- TanStack React Query

### Project Structure

```
app/                              # Next.js 16 App Router
├── layout.tsx                    # Root layout + providers + metadata
├── page.tsx                      # Homepage
├── posts/
│   ├── hello-world.mdx           # Blog posts colocated with routes
│   ├── nouns.mdx
│   ├── _drafts-start-with-underscore.mdx
│   └── [slug]/
│       └── page.tsx              # Post route with inline MDX compilation
└── api/rss/route.ts             # RSS feed endpoint

components/                       # Reusable components
└── LoadingSpinner.tsx

lib/                             # Utilities
└── posts.ts                     # Post fetching/parsing

public/                          # Static assets
└── .well-known/
    └── atproto-did              # Bluesky verification

docs/issues/                     # Kanban: backlog, prioritized, done, dropped
```

## Content Management

### Writing Blog Posts

Scaffold a draft with `pnpm post:new "Your Post Title"`. It writes `app/posts/_your-post-title.mdx` with today's date and refuses to overwrite an existing post. Or create MDX files in `app/posts/` by hand with frontmatter:

```yaml
---
title: Your Post Title
date: YYYY-MM-DD
description: Brief description for RSS/SEO
tag: comma, separated, tags
author: Your Name
---

Your content here in MDX...
```

### Drafts

Prefix filename with underscore: `_my-draft.mdx` - won't be published or included in RSS. Drop the underscore (`git mv`) to publish.

### Published Posts

1. **hello-world.mdx** (2024-01-15) - Blogosphere 2.0 philosophy
2. **nouns.mdx** (2025-10-24) - Noun #1689 minting story

## Web3 Integration

### Identity Protocols

- **ENS**: ses.eth resolution and display
- **Bluesky/ATProto**: Domain verification via DID
- **Lens Protocol**: Social profile integration
- **Farcaster**: Decentralized social presence

### Wallet Connection

The site uses Wagmi for Ethereum wallet connectivity:
- MetaMask support
- Mainnet RPC via public providers

## Build System

### RSS Feed

RSS is available as an API route at `/api/rss` and updates dynamically:
- Scans `app/posts/` for MDX files
- Excludes drafts (files starting with _)
- Includes post metadata and links
- Cached for 1 hour

### Production Build

```bash
pnpm build
# 1. Generates static pages for all posts
# 2. Creates optimized production bundle
# 3. RSS available at /api/rss
```

## Adding Dependencies

⚠️ **Think twice before adding dependencies!**

Ask yourself:
1. Can I implement this in ~100 lines of code?
2. Is this officially maintained (Next.js, React, Vercel teams)?
3. Does this have minimal sub-dependencies?
4. Will this still work in 2 years?

If unsure, implement it yourself. Code you control > code you don't.

## Configuration Files

- **next.config.ts**: Clean Next.js configuration
- **tailwind.config.js**: Custom theme with Figtree/Roboto Mono fonts
- **tsconfig.json**: TypeScript with path aliases (@/*)
- **.mcp.json**: Model Context Protocol (agentation)
- **AGENTS.md**: Instructions for AI coding assistants

## Development

### Code Style

- **Prettier**: 80 char width, trailing commas, single quotes
- **EditorConfig**: 2-space indents, LF line endings, UTF-8
- **TypeScript**: Relaxed strictness for hackability

### Key Features

**Homepage** - Client component (`app/page.tsx`) featuring:
- ENS identity display (ses.eth)
- Social links across platforms
- Blog post index

**Blog Posts** - Server components with:
- MDX rendering via next-mdx-remote
- Frontmatter metadata extraction
- Dynamic routing ([slug])
- Draft exclusion (underscore prefix)

## Identity & Verification

The site supports multiple decentralized identity standards:

- ENS primary name resolution
- Bluesky DID verification (`.well-known/atproto-did`)
- Ethereum Follow Protocol social graph
- Cross-platform identity linking

## Philosophy

This project embodies:
1. **Blogosphere 2.0**: Own your content, distribute everywhere
2. **Low Dependencies**: Simple > complex, boring > exciting
3. **Hackability**: Easy to fork, modify, experiment
4. **Web3 Native**: Decentralized identity without vendor lock-in

Perfect playground for testing ideas without framework overhead.

## Notes

- Font: https://fonts.google.com/specimen/Figtree
- Ethereum Identity Kit docs: /ethereumidentitykit/docs (Context7)
