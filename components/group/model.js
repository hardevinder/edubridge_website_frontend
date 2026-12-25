import { colleges } from '../../data/collegeGroup';

const sum = (l, k) => l.reduce((a, x) => a + x[k], 0);
/* One row for each course. Every figure on the page is a sum of these rows. */
export const rowsOf = (year) => colleges.flatMap((c) => c.depts.flatMap(([dept, list]) => list.map(([course, campus, st, sems, fee, col, con, enq, adm, att, fac, pres, res, reg, placed, pend]) => {
  const old = year === '2025-26'; const k = old ? c.last : 1; const n = (x) => Math.round(x * k); const students = n(st); const demand = Math.round(students * (old ? fee * 0.95 : fee)); const concession = Math.round(demand * con); const collected = Math.round((demand - concession) * (old ? 0.97 : col));
  return { college: c.id, campus, dept, course, sems, students, demand, concession, collected, due: demand - concession - collected, enquiries: n(enq), admissions: n(adm), att: old ? att - 2 : att, faculty: n(fac), present: Math.min(n(fac), n(pres)), residents: n(res), registered: n(reg), placed: n(placed), pending: old ? 0 : pend };
})));
export const now = rowsOf('2026-27');
export const before = rowsOf('2025-26');
/* scope: { college, campus, dept, course } where null means everything */
export const pickRows = (rows, sc) => rows.filter((r) => (!sc.college || r.college === sc.college) && (sc.campus == null || r.campus === sc.campus) && (!sc.dept || r.dept === sc.dept) && (!sc.course || r.course === sc.course));
export function total(l) {
  const t = {}; for (const k of ['students', 'demand', 'concession', 'collected', 'due', 'enquiries', 'admissions', 'faculty', 'present', 'residents', 'registered', 'placed', 'pending']) t[k] = sum(l, k);
  const units = [...new Set(l.map((r) => `${r.college}${r.campus}`))]; t.institutions = new Set(l.map((r) => r.college)).size; t.campuses = units.length; t.departments = new Set(l.map((r) => r.college + r.dept)).size;
  t.attended = l.reduce((a, r) => a + r.students * r.att, 0) / (t.students || 1); t.facultyAtt = (t.present / (t.faculty || 1)) * 100;
  t.beds = units.reduce((a, u) => a + colleges.find((c) => c.id === u.slice(0, 3)).campuses[Number(u.slice(3))][1], 0); return t;
}
export const of = (id, rows = now) => total(pickRows(rows, { college: id }));
export const num = (n) => Math.round(n).toLocaleString('en-IN');
export const pct = (n) => `${Math.round(n)}%`;
/* thousand rupees to crore or lakh */
export const money = (k) => (k >= 10000 ? `₹${(k / 10000).toFixed(2)} Cr` : `₹${(k / 100).toFixed(1)} L`);
/* Splits a whole number by weights with nothing lost in rounding. */
export function split(n, w) { const s = w.reduce((a, b) => a + b, 0); let left = n; return w.map((x, i) => { const v = i === w.length - 1 ? left : Math.round((n * x) / s); left -= v; return v; }); }
export const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
export const monthly = (t, year) => (year === '2026-27' ? split(t.collected, [34, 27, 13, 9, 10, 7]) : split(t.collected, [24, 19, 9, 7, 6, 5, 11, 8, 5, 3, 2, 1]));
export const metrics = [
  { k: 'admissions', name: 'Confirmed admissions', v: (t) => t.admissions, f: num, per: (t) => (t.admissions / t.enquiries) * 100, perName: 'of enquiries' },
  { k: 'collected', name: 'Fee collection', v: (t) => t.collected, f: money, per: (t) => (t.collected / (t.demand - t.concession)) * 100, perName: 'of fees due after concessions' },
  { k: 'due', name: 'Outstanding fees', v: (t) => t.due, f: money, per: (t) => (t.due / (t.demand - t.concession)) * 100, perName: 'of fees due after concessions', low: true },
  { k: 'att', name: 'Student attendance', v: (t) => t.attended, f: pct },
  { k: 'ratio', name: 'Students for each faculty member', v: (t) => t.students / t.faculty, f: (n) => n.toFixed(1), low: true },
  { k: 'placed', name: 'Students placed', v: (t) => t.placed, f: num, per: (t) => (t.placed / (t.registered || 1)) * 100, perName: 'of students registered for placement' },
];
