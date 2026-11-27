'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  fonts,
  isValid,
  toCss,
  typeProps,
  typeStyles,
} from '@/lib/type-styles';
import type { Overrides, TypeProp } from '@/lib/type-styles';

// Dev-only sidebar to try fonts: every text style of the site (see
// lib/type-styles.ts) gets font, size, weight and spacing controls. The
// changes are a stylesheet injected into the page, nothing is written to
// disk: "Copy CSS" hands the result over.
//
// Slot 1 is the site as it is, the others are variants to flip between.

const STORAGE_KEY = 'type-sidebar';

// Open source (OFL, license next to the file), so unlike the trial fonts it
// is in the repo. Referenced from here only: the sidebar is not part of the
// production build, so neither is the file. Upstream ships it as .woff2, but
// it is an uncompressed TTF: compress it before using it for real.
const overusedVF = new URL(
  './fonts/OverusedGrotesk-VF.ttf',
  import.meta.url,
).toString();
// Also OFL. Weight 400 to 700 plus a width axis, and a real italic.
const instrument = new URL(
  './fonts/InstrumentSans-VF.ttf',
  import.meta.url,
).toString();
const instrumentItalic = new URL(
  './fonts/InstrumentSans-Italic-VF.ttf',
  import.meta.url,
).toString();
const fontFaces = `@font-face {
  font-family: "Overused Grotesk VF";
  src: url("${overusedVF}");
  font-weight: 200 900;
}
@font-face {
  font-family: "Instrument Sans VF";
  src: url("${instrument}");
  font-weight: 400 700;
}
@font-face {
  font-family: "Instrument Sans VF";
  src: url("${instrumentItalic}");
  font-weight: 400 700;
  font-style: italic;
}`;

// Fonts that are picked up by name but not installed here: text in them
// falls back, and is then as wide as in the fallback alone.
function missingFonts(): Set<string> {
  const context = document.createElement('canvas').getContext('2d')!;
  const width = (font: string) => {
    context.font = `72px ${font}`;
    return context.measureText('Hamburgefonstiv').width;
  };
  return new Set(
    fonts
      .filter(({ value }) => {
        const family = value.match(/^"([^"]+)"/)?.[1];
        // The VF families are loaded from the repo, not installed
        if (!family || family.endsWith(' VF')) return false;
        return width(`"${family}", monospace`) === width('monospace');
      })
      .map(({ value }) => value),
  );
}
const SLOTS = ['1', '2', '3', '4', '5', '6', '7'];

interface State {
  open: boolean;
  slot: number;
  slots: Overrides[];
}

function load(): State {
  const state = { open: false, slot: 1, slots: [] as Overrides[] };
  try {
    Object.assign(state, JSON.parse(localStorage.getItem(STORAGE_KEY)!));
  } catch {
    // Nothing saved yet
  }
  // Saved by a version with fewer slots: the new ones start empty
  return { ...state, slots: SLOTS.map((_, i) => state.slots[i] ?? {}) };
}

const round = (n: number) => String(Math.round(n * 1000) / 1000);

// What the page shows right now, in the unit of the field. Shown where
// nothing is overridden, so the starting point of a change is visible.
function current(selector: string, prop: TypeProp): string {
  const element = document.querySelector(selector);
  if (!element) return '';
  const style = getComputedStyle(element);
  const value = style.getPropertyValue(prop.css);
  const px = parseFloat(value);
  if (prop.key === 'font') return value.split(',')[0].replaceAll('"', '');
  if (prop.key === 'tracking') {
    return value === 'normal' ? '0' : round(px / parseFloat(style.fontSize));
  }
  if (prop.key === 'leading') {
    return value === 'normal' ? value : round(px / parseFloat(style.fontSize));
  }
  return prop.unit === 'px' ? round(px) : value;
}

const field =
  'w-full rounded-md border border-neutral-700 bg-neutral-800 px-1.5 py-1 placeholder:text-neutral-500 disabled:opacity-50';
const button =
  'rounded-md border border-neutral-700 px-2 py-1 hover:bg-neutral-800 disabled:opacity-40';

export function TypeSidebar() {
  const pathname = usePathname();
  const [state, setState] = useState(load);
  const [hovered, setHovered] = useState<string>();
  const [copied, setCopied] = useState(false);
  const [, refresh] = useState(0);
  const [missing] = useState(missingFonts);
  const overrides = state.slots[state.slot];
  const original = state.slot === 0;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  // Every open tab shows the same slot and settings: another tab saving its
  // state fires a storage event here. Saving it back unchanged fires none, so
  // the tabs do not ping-pong.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setState(load());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // The current values are read from the page while rendering, so they lag
  // one render behind a change or a navigation. Render once more.
  useEffect(() => refresh((n) => n + 1), [state, pathname]);

  // f toggles the sidebar, the number keys switch the slot: comparing works
  // best with the eyes on the text, not on the sidebar.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = (event.target as Element).closest?.(
        'input, select, textarea, [contenteditable]',
      );
      if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === 'f') setState((s) => ({ ...s, open: !s.open }));
      if (+event.key >= 1 && +event.key <= SLOTS.length) {
        setState((s) => ({ ...s, slot: +event.key - 1 }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const setSlot = (slot: number, value: Overrides) =>
    setState((s) => ({
      ...s,
      slots: s.slots.map((o, i) => (i === slot ? value : o)),
    }));
  const set = (id: string, key: string, value: string) =>
    setSlot(state.slot, {
      ...overrides,
      [id]: { ...overrides[id], [key]: value },
    });

  const css = toCss(overrides);
  const highlight = typeStyles.find((style) => style.id === hovered);

  return (
    <>
      <style>
        {fontFaces}
        {css}
        {highlight &&
          `${highlight.selector} { outline: 1px dashed #f0f; outline-offset: 2px; }`}
      </style>
      {!state.open && (
        <button
          type="button"
          title="Type styles (f)"
          onClick={() => setState({ ...state, open: true })}
          className="fixed top-4 right-4 z-[1000] h-11 w-11 cursor-pointer rounded-full bg-neutral-900 text-white shadow-lg"
          style={{ font: '600 15px system-ui' }}
        >
          Aa
        </button>
      )}
      {state.open && (
        <aside
          className="fixed top-4 right-4 bottom-20 z-[1000] flex w-72 flex-col gap-2 rounded-2xl bg-neutral-900 p-3 text-neutral-100 shadow-xl"
          // bottom-20 leaves room for the Agentation button. The inline font
          // keeps the sidebar out of reach of the styles it edits, and the
          // zoom undoes a changed base size: the sidebar is sized in rem too
          style={{
            zoom: 16 / parseFloat(getComputedStyle(document.documentElement).fontSize),
            font: '0.75rem/1.5 system-ui, sans-serif',
            letterSpacing: 'normal',
            fontSizeAdjust: 'none',
            textTransform: 'none',
          }}
        >
          <div className="flex items-center justify-between">
            <strong>Type styles</strong>
            <button
              type="button"
              title="Close (f)"
              className={button}
              onClick={() => setState({ ...state, open: false })}
            >
              Close
            </button>
          </div>

          <div className="flex gap-1">
            {SLOTS.map((label, slot) => (
              <button
                key={label}
                type="button"
                title={`Key ${label}`}
                onClick={() => setState({ ...state, slot })}
                className={`${button} flex-1 ${slot === state.slot ? 'bg-white text-neutral-900 hover:bg-white' : ''}`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="text-neutral-400">
            {original
              ? 'Original: the site as it is'
              : (fonts.find((font) => font.value === overrides.base?.font)
                  ?.label ?? 'No base font set')}
          </div>

          <div className="-mx-1 flex-1 space-y-1 overflow-y-auto px-1">
            {typeStyles.map(({ id, label, selector }) => {
              const values = overrides[id] ?? {};
              const changed = typeProps.filter((prop) =>
                isValid(prop, values[prop.key]),
              ).length;
              const onPage = document.querySelector(selector);
              return (
                <details
                  key={id}
                  open={id === 'base' || undefined}
                  onMouseEnter={() => setHovered(id)}
                  onMouseLeave={() => setHovered(undefined)}
                  className={`rounded-lg border border-neutral-700 ${onPage ? '' : 'opacity-40'}`}
                >
                  <summary className="flex cursor-pointer items-center justify-between px-2 py-1.5">
                    <span>
                      {label}
                      {!onPage && ' (not on this page)'}
                    </span>
                    <span className="text-neutral-400">
                      {changed > 0 && `${changed} set`}
                    </span>
                  </summary>
                  <fieldset
                    disabled={original}
                    className="grid grid-cols-2 gap-x-2 gap-y-1.5 px-2 pb-2"
                  >
                    {typeProps.map((prop) => {
                      const now = current(selector, prop);
                      const value = values[prop.key];
                      const props = {
                        // Grey: not set, the field shows what the page has.
                        // Red: out of range, ignored
                        className: `${field} ${!value ? 'text-neutral-500' : isValid(prop, value) ? '' : 'border-red-500 text-red-400'}`,
                        value: values[prop.key] ?? '',
                        onChange: (event: { target: { value: string } }) =>
                          set(id, prop.key, event.target.value),
                      };
                      return (
                        <label
                          key={prop.key}
                          className={prop.key === 'font' ? 'col-span-2' : ''}
                        >
                          <span className="text-neutral-400">
                            {prop.label}
                            {prop.unit && ` (${prop.unit})`}
                          </span>
                          {prop.options ? (
                            <select {...props}>
                              <option value="">{now}</option>
                              {prop.options.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                  {missing.has(option.value) &&
                                    ' (not installed)'}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              {...props}
                              type={prop.step ? 'number' : 'text'}
                              step={prop.step}
                              min={prop.min}
                              max={prop.max}
                              title={
                                prop.step
                                  ? `${prop.min} to ${prop.max}`
                                  : undefined
                              }
                              placeholder={now}
                            />
                          )}
                        </label>
                      );
                    })}
                  </fieldset>
                </details>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              className={button}
              disabled={!css}
              onClick={async () => {
                await navigator.clipboard.writeText(css);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
            >
              {copied ? 'Copied' : 'Copy CSS'}
            </button>
            <button
              type="button"
              className={button}
              // Also clears ignored values, so not tied to the css
              disabled={original || Object.keys(overrides).length === 0}
              onClick={() => setSlot(state.slot, {})}
            >
              Reset
            </button>
            <select
              className={`${field} ml-auto w-auto`}
              value=""
              onChange={(event) => setSlot(+event.target.value, overrides)}
            >
              <option value="">Copy to slot</option>
              {SLOTS.map(
                (label, slot) =>
                  slot > 0 &&
                  slot !== state.slot && (
                    <option key={label} value={slot}>
                      {label}
                    </option>
                  ),
              )}
            </select>
          </div>
        </aside>
      )}
    </>
  );
}
