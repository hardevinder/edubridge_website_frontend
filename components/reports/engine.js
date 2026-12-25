// Turns a report setup into filtered rows, groups, totals and one table. The screen, the PDF, Excel and CSV all use that same table.
import { months, order, reports, sessions, store, words } from './data';

const cat = {}; export const catalog = (kind) => (cat[kind] ||= reports(kind));
export const reportOf = (c) => catalog(c.kind).find((r) => r.id === c.id);
export const palette = ['#0077b6', '#c2187a', '#b07d00', '#4b3f9e', '#1f8a5b', '#b4532a'];

export function setup(kind, id, more = {}) {
  const r = catalog(kind).find((x) => x.id === id) || catalog(kind)[0];
  return { kind, id: r.id, session: sessions[0], from: 0, to: months.length - 1, f: {}, cols: r.cols.slice(0, r.show).map((c) => c.k), by: r.by, by2: '', m: r.ms[0].id, sort: 'given', order: null, view: 'bar', ...more };
}
const has = (r, k) => r.cols.some((c) => c.k === k) || r.dims.some(([d]) => d === k);
const seen = {};
export function values(kind, id, k) { // All values of a field, in a sensible order. Filters never change this list, so colours stay put.
  const key = `${kind}|${id}|${k}`; if (seen[key]) return seen[key];
  const got = [...new Set(store(kind)[id].map((x) => x[k]))]; const o = order[k] || words[kind][`${k}s`];
  return (seen[key] = o ? got.sort((a, b) => o.indexOf(a) - o.indexOf(b)) : got.sort((a, b) => String(a).localeCompare(String(b), 'en', { numeric: true })));
}
export function filtersOf(c) { const r = reportOf(c); return [...new Set(['unit', 'level', 'div', 'dept', ...r.extra])].filter((k) => has(r, k)).map((k) => [k, label(c, k), values(c.kind, c.id, k)]); }
export const label = (c, k) => { const r = reportOf(c); return r.dims.find(([d]) => d === k)?.[1] || r.cols.find((x) => x.k === k)?.label || k; };
export const hasMonths = (c) => has(reportOf(c), 'month');
export const seconds = (c) => reportOf(c).dims.filter(([k]) => k !== c.by && k !== 'month' && k !== 'name' && values(c.kind, c.id, k).length <= 6);
export function rowsOf(c) {
  const mo = hasMonths(c); const f = Object.entries(c.f).filter(([, v]) => v);
  return store(c.kind)[c.id].filter((x) => x.session === c.session && f.every(([k, v]) => x[k] === v) && (!mo || (months.indexOf(x.month) >= c.from && months.indexOf(x.month) <= c.to)));
}
const add = (rows, k) => rows.reduce((n, x) => n + x[k], 0);
export function calc(rows, m) {
  if (m.agg === 'count') return rows.length; if (m.agg === 'sum') return add(rows, m.k);
  const base = m.agg === 'pct' && m.of ? add(rows, m.of) : rows.length; if (!base) return null;
  return (add(rows, m.k) / base) * (m.agg === 'pct' ? 100 : 1);
}
export const isAdditive = (m) => m.agg === 'count' || m.agg === 'sum';
export const measure = (c) => reportOf(c).ms.find((m) => m.id === c.m) || reportOf(c).ms[0];
const int = (n) => Math.round(n).toLocaleString('en-IN');
export const show = (v, t, cur = '₹') => (v === null || v === undefined ? 'None' : t === 'money' ? `${cur}${int(v)}` : t === 'num' ? int(v) : t === 'pct' ? `${v.toFixed(1)}%` : t === 'avg' ? v.toFixed(1) : String(v));

export function groups(c, rows = rowsOf(c)) {
  const m = measure(c); const split = (list, k) => { const g = new Map(values(c.kind, c.id, k).map((v) => [v, []])); list.forEach((x) => g.get(x[k]).push(x)); return [...g].filter(([, l]) => l.length); };
  const out = split(rows, c.by).map(([name, list]) => ({ name, rows: list, value: calc(list, m), parts: c.by2 ? split(list, c.by2).map(([n, l]) => ({ name: n, rows: l, value: calc(l, m) })) : [] }));
  if (c.sort !== 'given') out.sort((a, b) => (c.sort === 'high' ? b.value - a.value : a.value - b.value));
  return out;
}
export function active(c) {
  const out = Object.entries(c.f).filter(([, v]) => v).map(([k, v]) => [k, `${label(c, k)}: ${v}`]);
  if (hasMonths(c) && (c.from || c.to !== months.length - 1)) out.push(['months', `${months[c.from]} to ${months[c.to]}`]);
  return out;
}
export const title = (c) => { const r = reportOf(c); if (c.view === 'records') return `${r.name}, record by record`; return `${r.name} by ${label(c, c.by).toLowerCase()}${c.by2 && c.view !== 'bar' && c.view !== 'donut' ? ` and ${label(c, c.by2).toLowerCase()}` : ''}`; };
export const cards = (c, rows = rowsOf(c)) => reportOf(c).ms.map((m) => [m.label, calc(rows, m), m.t]);

// head: [{ label, t, w }], body: [{ kind: 'row' | 'sub' | 'total', cells }]
export function table(c, rows = rowsOf(c)) {
  const r = reportOf(c); const m = measure(c);
  if (c.view === 'records') {
    const head = c.cols.map((k) => r.cols.find((x) => x.k === k)).filter(Boolean); let list = rows;
    if (c.order) { const [k, d] = c.order; const dom = order[k]; list = [...rows].sort((a, b) => d * (dom ? dom.indexOf(a[k]) - dom.indexOf(b[k]) : typeof a[k] === 'number' ? a[k] - b[k] : String(a[k]).localeCompare(String(b[k]), 'en', { numeric: true }))); }
    const body = list.map((x) => ({ kind: 'row', cells: head.map((h) => x[h.k]) })); const sums = head.map((h) => (h.t && h.k !== 'marks' && h.k !== 'min' && h.k !== 'max' ? add(rows, h.k) : null));
    if (rows.length && sums.some((v) => v !== null) && head[0] && !head[0].t) body.push({ kind: 'total', cells: head.map((h, i) => (i ? sums[i] ?? '' : 'Total')) });
    return { head, body };
  }
  const g = groups(c, rows);
  if (c.view === 'cross' && c.by2) {
    const cols = values(c.kind, c.id, c.by2).filter((v) => rows.some((x) => x[c.by2] === v)); const line = (list) => [...cols.map((v) => { const l = list.filter((x) => x[c.by2] === v); return l.length ? calc(l, m) : null; }), calc(list, m)];
    return { head: [{ label: label(c, c.by), w: 16 }, ...cols.map((v) => ({ label: v, t: m.t, w: 11 })), { label: isAdditive(m) ? 'Total' : 'All', t: m.t, w: 11 }], body: [...g.map((x) => ({ kind: 'row', cells: [x.name, ...line(x.rows)] })), ...(rows.length ? [{ kind: 'total', cells: [isAdditive(m) ? 'Grand total' : 'All records', ...line(rows)] }] : [])] };
  }
  const ms = r.ms; const line = (list) => ms.map((x) => calc(list, x)); const two = c.by2 && c.view !== 'bar' && c.view !== 'donut';
  const head = [{ label: label(c, c.by), w: 16 }, ...(two ? [{ label: label(c, c.by2), w: 14 }] : []), ...ms.map((x) => ({ label: x.label, t: x.t, w: 11 }))];
  const body = g.flatMap((x) => (two ? [...x.parts.map((p) => ({ kind: 'row', cells: [x.name, p.name, ...line(p.rows)] })), { kind: 'sub', cells: [`${x.name} subtotal`, '', ...line(x.rows)] }] : [{ kind: 'row', cells: [x.name, ...line(x.rows)] }]));
  if (rows.length) body.push({ kind: 'total', cells: ['Grand total', ...(two ? [''] : []), ...line(rows)] });
  return { head, body };
}

export const views = [['records', 'Records'], ['summary', 'Summary table'], ['cross', 'Cross table'], ['bar', 'Bars'], ['line', 'Line'], ['donut', 'Donut'], ['stacked', 'Stacked'], ['compare', 'Compare'], ['cards', 'Cards']];
export const canView = (c, v) => (v === 'line' ? hasMonths(c) : v === 'stacked' || v === 'compare' || v === 'cross' ? seconds(c).length > 0 : true);
// Moving to a chart that needs something else changes that setting too, and says so.
export function toView(c, view) {
  const n = { ...c, view }; const notes = [];
  if (view === 'line' && c.by !== 'month') { n.by = 'month'; if (!seconds(n).some(([k]) => k === n.by2)) n.by2 = ''; notes.push('A line needs time, so the report is now grouped by month.'); }
  if (['stacked', 'compare', 'cross'].includes(view) && !n.by2) { const s = seconds(n); const r = reportOf(c); n.by2 = (s.find(([k]) => k === r.by2) || s[0])[0]; notes.push(`This view needs a second group, so ${label(n, n.by2).toLowerCase()} was added.`); }
  if (['stacked', 'donut'].includes(view) && !isAdditive(measure(n))) { n.m = reportOf(c).ms.find(isAdditive).id; notes.push(`Percentages and averages cannot be added into a whole, so it now shows ${measure(n).label.toLowerCase()}.`); }
  if (n.sort !== 'given' && n.by === 'month') n.sort = 'given';
  return [n, notes.join(' ')];
}
export function change(c, k, v) {
  let n = { ...c, [k]: v };
  if (k === 'by') { if (!seconds(n).some(([d]) => d === n.by2)) n.by2 = ''; if (n.view === 'line' && v !== 'month') n.view = 'bar'; }
  if (k === 'by2' && !v && ['stacked', 'compare', 'cross'].includes(n.view)) n.view = n.view === 'cross' ? 'summary' : 'bar';
  if (k === 'by2' && v && n.view === 'bar') n.view = 'compare';
  if (k === 'from' && v > n.to) n.to = v; if (k === 'to' && v < n.from) n.from = v;
  const [out, note] = toView(n, n.view); return [out, note];
}
