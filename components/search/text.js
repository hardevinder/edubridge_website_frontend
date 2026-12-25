// Word handling shared by the search box and the search worker.
export const stop = new Set('a an the of for and or to in on is are be with by from my our your we i you it how do does can what which want need show me please ka ki ke ko hai mein da di de software system'.split(' '));
export const fold = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u093c\u0a3c]/g, '').replace(/[’']/g, '');
export const stem = (w) => (w.length > 4 && w.endsWith('ies') ? `${w.slice(0, -3)}y` : w.length > 3 && w.endsWith('s') && !/(ss|us|is)$/.test(w) ? w.slice(0, -1) : w);
export const split = (s) => fold(s).split(/[\s\p{P}\p{S}]+/u).filter(Boolean);
export const words = (s) => { const all = split(s); const kept = all.filter((w) => !stop.has(w)); return (kept.length ? kept : all).map(stem); };

// Edit distance, counting two swapped letters as one mistake. Stops early once it passes the limit.
function near(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  let p = []; let q = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const r = [i]; let low = i;
    for (let j = 1; j <= b.length; j += 1) {
      r[j] = Math.min(q[j] + 1, r[j - 1] + 1, q[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) r[j] = Math.min(r[j], p[j - 2] + 1);
      low = Math.min(low, r[j]);
    }
    if (low > max) return false;
    p = q; q = r;
  }
  return q[b.length] <= max;
}
// 1 exact, 0.8 beginning of a word, 0.7 same root (evaluate, evaluation), 0.55 typing mistake, 0 no match.
export function same(q, w) {
  if (q === w) return 1;
  if (q.length > 1 && w.startsWith(q)) return 0.8;
  if (q.length > 5 && w.length > 5) { let i = 0; while (i < q.length && q[i] === w[i]) i += 1; if (i > 5 && i >= Math.max(q.length, w.length) * 0.65) return 0.7; }
  return q.length > 3 && q[0] === w[0] && near(q, w, q.length > 7 ? 2 : 1) ? 0.55 : 0;
}

// Splits text into plain and matched pieces for highlighting.
export function mark(text, query) {
  const qs = words(query);
  return text.split(/([\s\p{P}\p{S}]+)/u).map((w) => [w, Boolean(w) && !/^[\s\p{P}\p{S}]+$/u.test(w) && qs.some((q) => same(q, stem(fold(w))) > 0)]);
}
// People sometimes paste a phone number or email. Those are never sent to analytics.
export const safeTerm = (s) => (/@|\d[\d\s-]{5,}/.test(s) ? '[removed]' : s.trim().toLowerCase().slice(0, 60));
