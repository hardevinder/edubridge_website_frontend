// State of the role demonstrations. Blocks with a `k` keep their records here, so the figures above can count them.
export function initialStore(demo) {
  const store = {};
  for (const tab of demo.tabs) for (const b of tab.blocks) {
    if (!b.k || store[b.k]) continue;
    if (b.t === 'records') store[b.k] = b.rows.map((r, id) => ({ id, cells: r.slice(0, -1), status: r.at(-1) }));
    if (b.t === 'register') store[b.k] = b.names.map((name, i) => ({ name, status: b.init[i] }));
    if (b.t === 'tiles') store[b.k] = b.groups.flatMap(([group, tiles]) => tiles.map(([id, status]) => ({ id, group, status })));
    if (b.t === 'stock') store[b.k] = b.rows.map(([item, place, qty, min, unit], id) => ({ id, item, place, qty, min, unit, status: qty < min ? 'Low' : 'Enough' }));
    if (b.t === 'form') store[b.k] = [];
    if (b.t === 'trip') store[b.k] = { at: -1, on: [] };
  }
  return store;
}

export const inr = (n) => `₹${n.toLocaleString('en-IN')}`;

// A figure is plain text, or { k, is, not, pct, sum, base }: count or add up what is in the store.
export function readKpi(v, store) {
  if (typeof v !== 'object') return v;
  const rows = store[v.k];
  if (v.trip) return rows.on.length;
  if (v.sum) return inr(rows.reduce((n, r) => n + r.total, v.base || 0));
  const hit = rows.filter((r) => (v.is ? r.status === v.is : v.not ? r.status !== v.not : true)).length;
  return v.pct ? `${Math.round((hit / rows.length) * 100)}%` : hit + (v.base || 0);
}
