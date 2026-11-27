() => {
  const W = (font, xHeight, [w4, w5, w6, w7, w8]) => {
    const w = (v) => ({ weight: String(v) });
    return {
      base: { font, ...(xHeight && { xHeight }), weight: String(w4) },
      link: w(w5), 'list-title': w(w5), 'slide-body': w(w5),
      strong: w(w6), subheading: w(w6), eyebrow: w(w6), 'slide-kicker': w(w6),
      'site-title': w(w7), heading: w(w7), 'spotlight-title': w(w7), 'og-title': w(w7), 'slide-title': w(w7),
      'page-title': w(w8),
    };
  };
  // Slot 4, Avenir Next, is the reference and stays as it is, except that the
  // page title is Bold like the other titles: at the site's 800 it would be
  // Heavy, far thicker than any bold of the others.
  //
  // No x-height matching: Avenir has a small lowercase, and fonts scaled down
  // to it end up 10% narrower than Avenir. At the same font size the capitals
  // are about as tall and the text about as wide in all of them.
  const slots = [
    {},
    // Funktional is the narrowest: 5% larger (its own x-height is 0.492) it is
    // as wide as it gets without spacing it out, with capitals like Avenir's
    W('"Funktional Grotesk TRIAL", sans-serif', '0.517', [300, 400, 600, 700, 700]),
    W('"Routine TRIAL", sans-serif', '', [300, 400, 600, 800, 800]),
    W('"Avenir Next", sans-serif', '', [400, 500, 600, 700, 700]),
    W('var(--font-figtree)', '', [340, 500, 640, 842, 842]),
  ];
  localStorage.setItem('type-sidebar', JSON.stringify({ open: false, slot: 0, slots }));
  location.reload();
  return 'set';
}
