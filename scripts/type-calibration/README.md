# Type calibration

Browser snippets that make the font slots of the type sidebar
(`components/TypeSidebar.tsx`) comparable: every font gets the weights and the
letter spacing that make it as heavy and as wide as the reference font (Avenir Next, slot 4), so that
flipping between slots shows the design of the letters and not different line
breaks.

They are functions to run in the page `/design/` of the dev server, through
the chrome-devtools MCP (`evaluate_script` with `sourcePath`) or pasted into
the console as `await (<file content>)()`. Run them in this order:

1. `setup.js` writes the slots: font, x-height and the weights per style. The
   weights are picked by hand from measured stroke thickness (ink width of the
   letter `l` at each weight, per 1000 units, scaled to the same x-height),
   nearest to the reference's. A new font needs a new line here.
2. `calibrate.js` solves the letter spacing of every text style so that all
   its text on the page is exactly as wide as in the reference slot, saves
   that into the slots and reloads.
3. `verify.js` compares the line breaks of every text block with the
   reference slot.
4. `refine.js` nudges the spacing of the styles that still break differently
   to the nearest value that does not, saves and reloads. Lines that fit by a
   hair need it.

Exceptions are in the files: Routine's big titles are matched by size, not
spacing (tightening makes r and f collide). Slot 1 is the site as it is and
cannot be tuned, so a matched Figtree has a slot of its own.
