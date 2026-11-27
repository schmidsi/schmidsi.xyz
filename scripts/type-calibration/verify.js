async () => {
  // Key of the slot everything is matched to, and of the slots to match
  const REF = '4';
  const OTHERS = ['2', '3', '5'];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const go = async (key) => { window.dispatchEvent(new KeyboardEvent('keydown', { key })); await sleep(500); await document.fonts.ready; await sleep(300); };
  const blocks = [...document.querySelectorAll('.prose p, .prose h1, .prose h2, .prose h3, .prose li, .prose blockquote, .t-list-title, .t-list-subtitle, .t-spotlight-title, .t-text, .t-og-title, .t-og-subtitle, .t-slide-title, .t-slide-hook, .t-slide-kicker, .t-slide-body, .t-chip')];
  // The text of each line: same breaks means the same words on every line
  const lines = (el) => { const range = document.createRange(); const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const tops = []; let node; let count = 0; let last = null; while ((node = walker.nextNode())) { for (let i = 0; i < node.length; i++) { range.setStart(node, i); range.setEnd(node, i + 1); const r = range.getClientRects()[0]; if (!r || !node.data[i].trim()) continue; const top = Math.round(r.top); if (last === null || Math.abs(top - last) > r.height / 2) { tops.push(count); last = top; } count++; } } return tops.join(','); };
  await go(REF);
  const ref = blocks.map(lines);
  const out = {};
  for (const key of OTHERS) {
    await go(key);
    const diff = blocks.map((el, i) => [el, lines(el), ref[i]]).filter(([, a, b]) => a !== b);
    out[key] = { blocks: blocks.length, different: diff.length, which: diff.slice(0, 8).map(([el, a, b]) => `${(el.className || el.tagName).toString().slice(0, 18)} | ${el.textContent.slice(0, 28)} | ${a} vs ${b}`) };
  }
  await go(REF);
  return out;
}
