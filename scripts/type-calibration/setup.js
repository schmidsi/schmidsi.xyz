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
  const slots = [
    {},
    W('"Funktional Grotesk TRIAL", sans-serif', '0.5', [400, 400, 500, 700, 700]),
    W('"Routine TRIAL", sans-serif', '0.5', [400, 500, 600, 700, 800]),
    W('"Overused Grotesk VF", sans-serif', '0.5', [345, 415, 505, 605, 725]),
    W('"Avenir Next", sans-serif', '', [400, 500, 600, 600, 700]),
    { base: { font: '"Proxima Nova", sans-serif', xHeight: '0.5' } },
    W('"Instrument Sans VF", sans-serif', '0.5', [407, 468, 547, 634, 700]),
  ];
  localStorage.setItem('type-sidebar', JSON.stringify({ open: false, slot: 0, slots }));
  location.reload();
  return 'set';
}
