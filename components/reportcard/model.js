import { calendar, columns, domains, scales, stageOf, students, terms } from '../../data/reportCards';

export const defaults = (stage = 'middle', design) => ({
  stage, design: design || stageOf(stage).designs[0], student: stageOf(stage).students[0], term: 1,
  school: 'Your School Name', address: '12 School Road, Your City', logo: '', photo: '', title: 'Report Card', session: '2026-27', exam: '', remark: '',
  a: '', b: '', scale: stage === 'pre' ? 'journey' : 'board', chart: 'bars', font: 'auto', border: 'none', tight: false, wide: false,
  show: { photo: true, admission: true, dob: true, parents: true, marks: true, grades: true, chart: true, cosch: true, attendance: true, remarks: true, signs: true, footer: true },
  edits: {},
});

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
export const r1 = (n) => Math.round(n * 10) / 10;
export const pct1 = (n) => `${r1(n).toFixed(1)}%`;

// Splits a subject percentage into whole marks that add up exactly.
export function split(p, max) {
  const all = max.reduce((t, m) => t + (m || 0), 0);
  const total = Math.round((p * all) / 100);
  const main = max.indexOf(Math.max(...max.map((m) => m || 0)));
  const out = max.map((m, i) => (m === null ? null : i === main ? 0 : clamp(Math.round((m * (p + 5)) / 100), 0, m)));
  out[main] = clamp(total - out.reduce((t, v) => t + (v || 0), 0), 0, max[main]);
  let left = total - out.reduce((t, v) => t + (v || 0), 0);
  for (let i = 0; left && i < out.length; i += 1) { if (out[i] !== null) { const v = clamp(out[i] + left, 0, max[i]); left -= v - out[i]; out[i] = v; } }
  return out;
}

// Grades use the percentage rounded to a whole number.
export const gradeFor = (p, scale) => scales[scale].bands.find(([min]) => Math.round(p) >= min)[1];
export const editKey = (student, term, row, col) => `${student}:${term}:${row}:${col}`;

const reading = (p) => (p >= 85 ? 'Secure and confident' : p >= 75 ? 'On track' : p >= 60 ? 'Growing, keep practising' : 'Needs regular support');

export function build(o) {
  const st = students[o.student];
  const scale = scales[o.scale].stage === (st.stage === 'pre' ? 'pre' : 'marks') ? o.scale : st.stage === 'pre' ? 'journey' : 'board';
  const days = calendar[o.term].map(([month, n], i) => ({ month, n, present: n - st.away[o.term][i] }));
  const working = days.reduce((t, d) => t + d.n, 0);
  const present = days.reduce((t, d) => t + d.present, 0);
  const base = { ...st, id: o.student, scale, exam: o.exam || terms[o.term], attendance: { days, working, present, pct: (present / working) * 100 }, remark: o.remark || st.remark, bands: scales[scale].bands };
  if (st.stage === 'pre') {
    const areas = domains.map((d, i) => {
      const levels = st.skills[i].split(' ').map((x) => x.split('').map(Number));
      const skills = d.skills.map((name, k) => ({ name, level: levels[k][o.term], was: levels[k][Math.max(0, o.term - 1)], label: scales[scale].bands[levels[k][o.term] - 1] }));
      const mean = (t) => levels.reduce((n, l) => n + l[t], 0) / levels.length;
      return { ...d, skills, mean: mean(o.term), series: terms.map((_, t) => mean(t)).slice(0, o.term + 1), level: Math.round(mean(o.term)) };
    });
    return { ...base, areas };
  }
  const cols = columns[st.stage].map(([name, max]) => ({ name, max }));
  const rows = st.subjects.map((x, r) => {
    const max = x.max || cols.map((c) => c.max);
    const full = max.reduce((n, m) => n + (m || 0), 0);
    const marksAt = (t) => split(x.terms[t], max).map((v, c) => (v === null ? null : o.edits[editKey(o.student, t, r, c)] ?? v));
    const series = terms.map((_, t) => (marksAt(t).reduce((n, v) => n + (v || 0), 0) / full) * 100).slice(0, o.term + 1);
    const marks = marksAt(o.term);
    const total = marks.reduce((n, v) => n + (v || 0), 0);
    const pct = (total / full) * 100;
    const was = o.term ? series[o.term - 1] : null;
    return { name: x.name, max, full, marks, total, pct, was, change: was === null ? null : pct - was, series, grade: gradeFor(pct, scale), reading: reading(pct) };
  });
  const total = rows.reduce((n, r) => n + r.total, 0);
  const full = rows.reduce((n, r) => n + r.full, 0);
  const pct = (total / full) * 100;
  const ranked = [...rows].sort((x, y) => y.pct - x.pct);
  const series = terms.slice(0, o.term + 1).map((_, t) => rows.reduce((n, r) => n + (r.series[t] * r.full) / 100, 0) / full * 100);
  const level = (x) => ({ name: x[0], level: Number(x[1][o.term]) });
  return { ...base, cols, rows, total, full, pct, grade: gradeFor(pct, scale), series, change: o.term ? pct - series[o.term - 1] : null, strong: ranked.slice(0, 2), focus: ranked.slice(-2).reverse(), levels: (st.levels || []).map(level) };
}

// Colour helpers: keep text readable whatever colours a visitor picks.
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const lum = (hex) => { const [r, g, b] = rgb(hex).map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (x, y) => { const [hi, lo] = [lum(x), lum(y)].sort((p, q) => q - p); return (hi + 0.05) / (lo + 0.05); };
export const inkOn = (hex) => (contrast(hex, '#ffffff') >= 4.5 ? '#ffffff' : '#000000');
export const asText = (hex) => { let c = hex; for (let i = 0; i < 12 && contrast(c, '#ffffff') < 5.6; i += 1) c = `#${rgb(c).map((v) => Math.round(v * 0.86).toString(16).padStart(2, '0')).join('')}`; return c; };
export const initials = (name) => (name.trim().split(/\s+/).filter((w) => /^[\p{L}\p{N}]/u.test(w)).slice(0, 3).map((w) => w[0].toUpperCase()).join('')) || 'S';
