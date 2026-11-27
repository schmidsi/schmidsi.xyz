async () => {
  // Key of the slot everything is matched to, and of the slots to match
  const REF = '4';
  const OTHERS = ['2', '3', '5'];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const go = async (key) => { window.dispatchEvent(new KeyboardEvent('keydown', { key })); await sleep(500); await document.fonts.ready; await sleep(300); };
  const lines = (el) => { const range = document.createRange(); const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const tops = []; let node; let count = 0; let last = null; while ((node = walker.nextNode())) { for (let i = 0; i < node.length; i++) { range.setStart(node, i); range.setEnd(node, i + 1); const r = range.getClientRects()[0]; if (!r || !node.data[i].trim()) continue; const top = Math.round(r.top); if (last === null || Math.abs(top - last) > r.height / 2) { tops.push(count); last = top; } count++; } } return tops.join(','); };
  // style id -> [selector of the style, blocks whose line breaks it decides]
  const styles = {
    'slide-body': ['.t-slide-body', [...document.querySelectorAll('.t-slide-body')]],
    'slide-hook': ['.t-slide-hook', [...document.querySelectorAll('.t-slide-hook')]],
    'slide-title': ['.t-slide-title', [...document.querySelectorAll('.t-slide-title')]],
    'og-title': ['.t-og-title', [...document.querySelectorAll('.t-og-title')]],
    'og-subtitle': ['.t-og-subtitle', [...document.querySelectorAll('.t-og-subtitle')]],
    text: ['.prose, .t-text', [...document.querySelectorAll('.prose > p:not(.t-meta), .prose li, .prose blockquote, .t-text')]],
    'page-title': ['.prose h1', [...document.querySelectorAll('.prose h1')]],
    'list-title': ['.t-list-title', [...document.querySelectorAll('.t-list-title')]],
    'list-subtitle': ['.t-list-subtitle', [...document.querySelectorAll('.t-list-subtitle')]],
  };
  await go(REF);
  const ref = Object.fromEntries(Object.entries(styles).map(([id, [, els]]) => [id, els.map(lines)]));
  const cal = document.createElement('style');
  document.body.append(cal);
  const saved = JSON.parse(localStorage.getItem('type-sidebar')).slots;
  const out = {};
  for (const key of OTHERS) {
    await go(key);
    out[key] = {};
    for (const [id, [selector, els]] of Object.entries(styles)) {
      const same = () => els.every((el, i) => lines(el) === ref[id][i]);
      if (same()) continue;
      const t0 = Number(saved[key - 1][id]?.tracking ?? 0);
      let found = null;
      // nearest spacing first: 0.001, -0.001, 0.002, ...
      for (let step = 1; step <= 40 && found === null; step++) {
        for (const sign of [1, -1]) {
          const t = Math.round((t0 + sign * step * 0.001) * 10000) / 10000;
          cal.textContent = `${selector} { letter-spacing: ${t}em !important }`;
          if (same()) { found = t; break; }
        }
      }
      cal.textContent = '';
      out[key][id] = { from: t0, to: found };
    }
  }
  cal.remove();
  const state = JSON.parse(localStorage.getItem('type-sidebar'));
  for (const [key, styles] of Object.entries(out)) {
    for (const [id, { to }] of Object.entries(styles)) {
      if (to !== null) state.slots[key - 1][id] = { ...state.slots[key - 1][id], tracking: String(to) };
    }
  }
  localStorage.setItem('type-sidebar', JSON.stringify(state));
  setTimeout(() => location.reload(), 100);
  return out;
}
