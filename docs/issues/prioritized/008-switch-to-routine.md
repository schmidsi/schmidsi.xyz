# Issue 008: Switch the Site Font to Routine

**Status:** Open, waiting for the font files
**Created:** 2026-11-28

The site font changes from Figtree to Routine (Typografische Systeme, typo-systeme.ch). Decided
on 2026-11-28 after comparing Funktional Grotesk, Routine, Overused Grotesk, Avenir Next,
Instrument Sans and Figtree in the type sidebar.

## The decision

Routine at its own size and spacing, with these weights:

| Used for | Style | Weight |
|---|---|---|
| Body text, meta lines, subtitles | Regular | 400 |
| Links, list titles, slide text, blockquotes | Medium | 500 |
| Bold text, subheadings, kickers | Semibold | 600 |
| All titles and the wordmark | Black | 800 |

As overrides on top of today's styles (this is slot 5 of the type sidebar):

```css
html, body { font-family: Routine; }
.t-site-title, .prose h2, .t-spotlight-title { font-weight: 800; }
.t-og-title, .t-slide-title { font-weight: 800; letter-spacing: 0; }
```

The page title (`.prose h1`) is 800 already. Letter spacing 0 on the big picture titles is
needed: Routine sets r and f close, and any tightening makes them touch.

## Before buying

Ask the foundry (contact on the Routine page):

- Is hosting the web font on IPFS allowed? The site is pinned to IPFS, so the font file is
  permanently and publicly retrievable. If not, the purchase is useless for this site.
- Does the web license cover the generated pictures (OG images, slides), or is a desktop
  license needed? They are rendered on the Mac from the installed font.
- Does the licensed version kern "rf" differently from the trial?

Prices seen on 2026-11-28: CHF 75 per style, CHF 350 for the family (18 styles). The site uses
four styles plus italics, so the family is the better deal.

## When the files are here

1. Load Routine with `next/font/local` in `app/layout.tsx` in place of Figtree (woff2, the
   weights above plus Regular Italic).
2. Move the overrides above into `app/globals.css`.
3. Check the license for where the files may live. If they must not be in a public repo, they
   cannot be in this one.
4. `pnpm pictures`, look at the OG images and slides, commit the OG images.
5. Remove the trial fonts from the font list in `lib/type-styles.ts`, or the whole type sidebar
   if it has done its job.
