import MiniSearch from 'minisearch';
import { same, split, stem, stop, words } from './text.js';

// Ranking rules for the site search. No React here, so the rules can be tested on their own.
const best = (q, list) => list.reduce((n, w) => Math.max(n, same(q, w)), 0);


export function createSearch(pages) {
  const mini = new MiniSearch({
    fields: ['t', 'a', 'd', 'h', 'b'], idField: 'u',
    extractField: (p, f) => (f === 'h' ? p.s.map((x) => x.h).join(' \n ') : f === 'b' ? p.s.map((x) => x.x).join(' \n ') : p[f]),
    tokenize: split, processTerm: (w) => (stop.has(w) ? null : stem(w)),
    searchOptions: { boost: { t: 5, a: 4, h: 2.5, d: 2, b: 1 }, prefix: (w) => w.length > 1, fuzzy: (w) => (w.length > 7 ? 2 : w.length > 3 ? 1 : false), weights: { prefix: 0.6, fuzzy: 0.3 } },
  });
  mini.addAll(pages);
  const info = new Map(pages.map((p) => [p.u, { p, title: words(p.t), names: p.a.split(',').map((x) => words(x)).filter((x) => x.length), secs: p.s.map((x) => ({ x, h: words(x.h), b: words(x.x) })) }]));

  // Rare words (Amritsar) matter more than words found on every page (school, ERP).
  const df = new Map();
  for (const { title, names, secs } of info.values()) for (const w of new Set([...title, ...names.flat(), ...secs.flatMap((x) => x.h)])) df.set(w, (df.get(w) || 0) + 1);
  const weight = (w) => Math.log(1 + pages.length / (df.get(w) || 1)) + 0.4;
  const cover = (qs, list) => { let hit = 0; let all = 0; for (const q of qs) { const n = weight(q); all += n; hit += n * best(q, list); } return hit / all; };

  return function search(text) {
    const qs = [...new Set(words(text))].slice(0, 8);
    if (!qs.length || qs.join('').length < 2) return [];
    const q = qs.join(' ');
    const raw = new Map(mini.search(q, { combineWith: 'OR' }).map((r) => [r.id, r.score]));
    const top = Math.max(1, ...raw.values());
    const found = [];
    for (const [u, { p, title, names, secs }] of info) {
      // A known name for the page counts most when the whole name and the whole query agree.
      const name = names.reduce((n, w) => { const all = cover(w, qs); return all < 0.5 ? n : Math.max(n, ((all + cover(qs, w)) / 2) ** 2); }, 0);
      const base = raw.get(u) || 0;
      if (!base && name < 0.3) continue;
      const ranked = secs.map(({ x, h, b }, i) => { const inHead = cover(qs, h); const any = cover(qs, [...h, ...b]); return { i, x, any, score: inHead * 2 + any }; }).sort((m, n) => n.score - m.score || m.i - n.i);
      const inTitle = cover(qs, title); const whole = ranked[0]?.any || 0;
      const score = name * 6 + inTitle * 2 + (base / top) * 2 + whole * 1.5;
      if (Math.max(name, inTitle, whole) < (qs.length > 1 ? 0.45 : 0.5)) continue;
      // Parts of the page worth jumping to: close to the whole query, and not simply the page title again.
      const parts = ranked.filter((r) => r.any >= 0.75 && r.score >= (qs.length > 1 ? 1.1 : 2.3) && r.i > 0).slice(0, 2).map((r) => r.x);
      found.push({ ...p, score, parts });
    }
    found.sort((a, b) => b.score - a.score || a.u.length - b.u.length);
    const limit = (found[0]?.score || 0) * 0.24;
    return found.filter((f, i) => i < 5 || f.score >= limit).slice(0, 24);
  };
}
