async () => {
  // Key of the slot everything is matched to, and of the slots to match
  const REF = '4';
  const OTHERS = ['2', '3', '5'];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const leaf = (el) => el.children.length === 0;
  const all = (sel, filter = () => true) => [...document.querySelectorAll(sel)].filter(filter).filter((el) => el.textContent.trim());
  const samples = {
    'site-title': ['.t-site-title', all('h1.t-site-title')],
    'page-title': ['.prose h1', all('.prose h1')],
    heading: ['.prose h2', all('.prose h2')],
    subheading: ['.prose h3', all('.prose h3')],
    text: ['.prose, .t-text', all('.prose > p:not(.t-meta), .prose li, .t-text', leaf)],
    link: ['.prose a:not(.not-prose, .t-list-title)', all('.prose p:not(.t-meta) a', leaf)],
    strong: ['.prose strong', all('.prose strong')],
    meta: ['.t-meta', all('.t-meta', leaf)],
    'list-title': ['.t-list-title', all('.t-list-title')],
    'list-subtitle': ['.t-list-subtitle', all('.t-list-subtitle', leaf)],
    eyebrow: ['.t-eyebrow', all('.t-eyebrow')],
    'spotlight-title': ['.t-spotlight-title', all('.t-spotlight-title')],
    chip: ['.t-chip', all('.t-chip a', leaf)],
    'og-title': ['.t-og-title', all('.t-og-title')],
    'og-subtitle': ['.t-og-subtitle', all('.t-og-subtitle')],
    'slide-title': ['.t-slide-title', all('.t-slide-title')],
    'slide-hook': ['.t-slide-hook', all('.t-slide-hook')],
    'slide-kicker': ['.t-slide-kicker', all('.t-slide-kicker')],
    'slide-body': ['.t-slide-body', all('.t-slide-body')],
  };
  const nat1 = (el) => {
    const c = el.cloneNode(true);
    c.style.cssText += ';position:absolute;visibility:hidden;white-space:nowrap;text-wrap:nowrap;width:max-content;max-width:none;display:inline-block';
    el.parentNode.insertBefore(c, el.nextSibling);
    const w = c.getBoundingClientRect().width;
    c.remove();
    return w;
  };
  const nat = (els) => els.reduce((sum, el) => sum + nat1(el), 0);
  const cal = document.createElement('style');
  document.body.append(cal);
  const go = async (key) => { window.dispatchEvent(new KeyboardEvent('keydown', { key })); await sleep(500); await document.fonts.ready; await sleep(300); };

  await go(REF);
  const ref = Object.fromEntries(Object.entries(samples).map(([id, [, el]]) => [id, nat(el)]));
  // Styles where the width is matched with the size instead of the spacing: Routine titles, r and f collide when tightened
  const bySize = { 3: ['og-title', 'slide-title'] };
  const result = {};
  for (const key of OTHERS) {
    await go(key);
    const done = [];   // rules of the styles calibrated so far in this slot
    result[key] = {};
    for (const [id, [selector, el]] of Object.entries(samples)) {
      const cs = getComputedStyle(el[0]);
      const t0 = cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing) / parseFloat(cs.fontSize);
      const rule = (decl) => `${selector} { ${decl} }`;
      const widthWith = (decl) => { cal.textContent = [...done, rule(decl)].join('\n'); return nat(el); };
      if (bySize[key]?.includes(id)) {
        const a0 = 0.515, a1 = 0.49; // around Routine's own x-height
        const w0 = widthWith(`letter-spacing: 0em !important; font-size-adjust: ${a0} !important`);
        const w1 = widthWith(`letter-spacing: 0em !important; font-size-adjust: ${a1} !important`);
        const a = a0 + (ref[id] - w0) * (a1 - a0) / (w1 - w0);
        const xHeight = String(Math.round(a * 1000) / 1000);
        result[key][id] = { tracking: '0', xHeight, off: Math.round(1000 * (widthWith(`letter-spacing: 0em !important; font-size-adjust: ${xHeight} !important`) / ref[id] - 1)) / 10 };
        done.push(rule(`letter-spacing: 0em !important; font-size-adjust: ${xHeight} !important`));
      } else {
        const w0 = widthWith(`letter-spacing: ${t0}em !important`);
        const w1 = widthWith(`letter-spacing: ${t0 + 0.01}em !important`);
        const t = t0 + (ref[id] - w0) * 0.01 / (w1 - w0);
        const tracking = String(Math.round(t * 10000) / 10000);
        result[key][id] = { tracking, before: Math.round(1000 * (w0 / ref[id] - 1)) / 10, off: Math.round(1000 * (widthWith(`letter-spacing: ${tracking}em !important`) / ref[id] - 1)) / 10 };
        done.push(rule(`letter-spacing: ${tracking}em !important`));
      }
    }
    cal.textContent = '';
  }
  cal.remove();
  // Save into the sidebar's slots and reload, so the page shows the result
  const state = JSON.parse(localStorage.getItem('type-sidebar'));
  for (const [key, styles] of Object.entries(result)) {
    for (const [id, { tracking, xHeight }] of Object.entries(styles)) {
      state.slots[key - 1][id] = { ...state.slots[key - 1][id], tracking, ...(xHeight && { xHeight }) };
    }
  }
  localStorage.setItem('type-sidebar', JSON.stringify(state));
  setTimeout(() => location.reload(), 100);
  return result;
}
