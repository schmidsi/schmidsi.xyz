// The text styles of the site, like the styles of a word processor: every
// piece of text is one of these. The dev sidebar (components/TypeSidebar.tsx)
// edits them live, /design shows them all. Defaults live in app/globals.css
// and in the typography plugin, an override here is only what was changed.
//
// Order matters: later styles win over earlier ones, as in a stylesheet.

export interface TypeStyle {
  id: string;
  label: string;
  // Where the style applies, a CSS selector
  selector: string;
}

export const typeStyles: TypeStyle[] = [
  // html too: every other size on the site is in rem, so only the root font
  // size scales them. body alone would change nothing visible.
  { id: 'base', label: 'Base (everything)', selector: 'html, body' },
  { id: 'site-title', label: 'Site title', selector: '.t-site-title' },
  {
    id: 'site-title-small',
    label: 'Site title, subpages',
    selector: '.t-site-title-small',
  },
  { id: 'page-title', label: 'Page title (h1)', selector: '.prose h1' },
  { id: 'heading', label: 'Heading (h2)', selector: '.prose h2' },
  { id: 'subheading', label: 'Subheading (h3)', selector: '.prose h3' },
  { id: 'text', label: 'Text', selector: '.prose, .t-text' },
  // Links in running text and in the grey lines. Not the link list titles
  // and the spotlight box, which are links as a whole with their own styles.
  {
    id: 'link',
    label: 'Link',
    selector: '.prose a:not(.not-prose, .t-list-title)',
  },
  { id: 'strong', label: 'Strong', selector: '.prose strong' },
  { id: 'meta', label: 'Meta line', selector: '.t-meta' },
  { id: 'list-title', label: 'Link list: title', selector: '.t-list-title' },
  {
    id: 'list-subtitle',
    label: 'Link list: subtitle',
    selector: '.t-list-subtitle',
  },
  { id: 'eyebrow', label: 'Spotlight: eyebrow', selector: '.t-eyebrow' },
  {
    id: 'spotlight-title',
    label: 'Spotlight: title',
    selector: '.t-spotlight-title',
  },
  { id: 'chip', label: 'Chip', selector: '.t-chip' },
  { id: 'code', label: 'Code', selector: '.prose code' },
  // Pictures: OG images and story slides, see /design/og and /design/slides
  { id: 'og-title', label: 'OG image: title', selector: '.t-og-title' },
  {
    id: 'og-subtitle',
    label: 'OG image: subtitle',
    selector: '.t-og-subtitle',
  },
  { id: 'slide-title', label: 'Slide: title', selector: '.t-slide-title' },
  { id: 'slide-hook', label: 'Slide: hook', selector: '.t-slide-hook' },
  { id: 'slide-kicker', label: 'Slide: kicker', selector: '.t-slide-kicker' },
  { id: 'slide-body', label: 'Slide: text', selector: '.t-slide-body' },
];

interface Option {
  label: string;
  value: string;
}
const options = (...values: string[]): Option[] =>
  values.map((value) => ({ label: value, value }));

// The candidates. The trial and commercial fonts are not in the repo
// (license): they are found by name among the fonts installed on this
// machine, the sidebar marks the ones that are missing.
export const fonts: Option[] = [
  { label: 'Figtree', value: 'var(--font-figtree)' },
  {
    label: 'Funktional Grotesk',
    value: '"Funktional Grotesk TRIAL", sans-serif',
  },
  { label: 'Overused Grotesk', value: '"Overused Grotesk", sans-serif' },
  // The variable font, loaded from components/fonts by the sidebar. Its own
  // name, so it does not mix with the installed static files.
  {
    label: 'Overused Grotesk (variable)',
    value: '"Overused Grotesk VF", sans-serif',
  },
  { label: 'Routine', value: '"Routine TRIAL", sans-serif' },
  { label: 'Avenir Next', value: '"Avenir Next", sans-serif' },
  { label: 'Proxima Nova', value: '"Proxima Nova", sans-serif' },
  // Open source and variable, with real italics. Loaded like Overused.
  { label: 'Instrument Sans', value: '"Instrument Sans VF", sans-serif' },
  { label: 'Roboto Mono', value: 'var(--font-roboto-mono)' },
  { label: 'System', value: 'system-ui, sans-serif' },
];

export interface TypeProp {
  key: string;
  label: string;
  css: string;
  unit?: string;
  // A dropdown, otherwise a number field (with step and range) or free text
  options?: Option[];
  step?: number;
  min?: number;
  max?: number;
}

export const typeProps: TypeProp[] = [
  { key: 'font', label: 'Font', css: 'font-family', options: fonts },
  {
    key: 'size',
    label: 'Size',
    css: 'font-size',
    unit: 'px',
    step: 1,
    min: 6,
    max: 200,
  },
  // Height of a lowercase x as a share of the font size. Fonts differ in it,
  // so the same size looks bigger or smaller. Setting one value for all makes
  // them optically the same size without touching the layout.
  {
    key: 'xHeight',
    label: 'x-height',
    css: 'font-size-adjust',
    step: 0.01,
    min: 0.3,
    max: 0.8,
  },
  // A number, not a list: a variable font takes any weight in between
  {
    key: 'weight',
    label: 'Weight',
    css: 'font-weight',
    step: 50,
    min: 100,
    max: 900,
  },
  {
    key: 'style',
    label: 'Style',
    css: 'font-style',
    options: options('normal', 'italic'),
  },
  {
    key: 'leading',
    label: 'Line height',
    css: 'line-height',
    step: 0.05,
    min: 0.5,
    max: 3,
  },
  {
    key: 'tracking',
    label: 'Letter spacing',
    css: 'letter-spacing',
    unit: 'em',
    step: 0.005,
    min: -0.2,
    max: 1,
  },
  {
    key: 'marginTop',
    label: 'Space above',
    css: 'margin-top',
    unit: 'px',
    step: 2,
    min: -200,
    max: 400,
  },
  {
    key: 'marginBottom',
    label: 'Space below',
    css: 'margin-bottom',
    unit: 'px',
    step: 2,
    min: -200,
    max: 400,
  },
  {
    key: 'transform',
    label: 'Case',
    css: 'text-transform',
    options: options('none', 'uppercase', 'lowercase'),
  },
  { key: 'color', label: 'Color', css: 'color' },
];

// Style id -> prop key -> value, e.g. { heading: { size: '28' } }
export type Overrides = Record<string, Record<string, string>>;

// A number field only counts within its range. A size of 0 or -1, typed on
// the way to another number or by accident, would wreck the page (and the
// sidebar with it), so such a value is ignored until it makes sense.
export function isValid(prop: TypeProp, value: string | undefined): boolean {
  if (!value) return false;
  if (!prop.step) return true;
  const number = Number(value);
  return number >= (prop.min ?? -Infinity) && number <= (prop.max ?? Infinity);
}

// The overrides as a stylesheet. This is what the sidebar injects into the
// page, and what "Copy CSS" hands over to make a decision permanent.
export function toCss(overrides: Overrides): string {
  return typeStyles
    .flatMap(({ id, selector }) => {
      const values = overrides[id] ?? {};
      const lines = typeProps
        .filter((prop) => isValid(prop, values[prop.key]))
        .map((prop) => `  ${prop.css}: ${values[prop.key]}${prop.unit ?? ''};`);
      return lines.length ? [`${selector} {\n${lines.join('\n')}\n}`] : [];
    })
    .join('\n\n');
}
