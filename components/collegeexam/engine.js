// Arithmetic for the demos on /college-examination-management-software. No network calls, sample data only.
// Result rules copy the EduBridge college results engine: component marks × weightage, must-pass components,
// a minimum overall percentage, the institution's grade scale, then credit points ÷ credits attempted.

export const FIRST_DAY = Date.UTC(2026, 10, 16);
export const LAST = 32;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const at = (day) => new Date(FIRST_DAY + (day - 1) * 864e5);
export const dateOf = (day) => `${at(day).getUTCDate()} ${MON[at(day).getUTCMonth()]}`;
export const weekday = (day) => DOW[at(day).getUTCDay()];

// day = exam day in the session, take = days the evaluator needs
export const papers = [
  { code: 'BCA301', name: 'Data Structures', dept: 'Computer Science', prog: 'BCA', sem: 3, day: 8, shift: 'Morning', n: 62, absent: 2, room: 'Hall A', by: 'Dr. Iyer', take: 6 },
  { code: 'BCOM501', name: 'Corporate Accounting', dept: 'Commerce', prog: 'B.Com', sem: 5, day: 8, shift: 'Afternoon', n: 88, absent: 3, room: 'Hall B', by: 'Dr. Menon', take: 9 },
  { code: 'BSC301', name: 'Organic Chemistry', dept: 'Science', prog: 'B.Sc', sem: 3, day: 10, shift: 'Morning', n: 54, absent: 1, room: 'Hall A', by: 'Dr. Khanna', take: 6 },
  { code: 'BCA302', name: 'Database Systems', dept: 'Computer Science', prog: 'BCA', sem: 3, day: 11, shift: 'Morning', n: 62, absent: 1, room: 'Hall A', by: 'Prof. Das', take: 7 },
  { code: 'BCOM301', name: 'Business Statistics', dept: 'Commerce', prog: 'B.Com', sem: 3, day: 12, shift: 'Afternoon', n: 91, absent: 4, room: 'Hall B', by: 'Dr. Menon', take: 9 },
  { code: 'BSC302', name: 'Linear Algebra', dept: 'Science', prog: 'B.Sc', sem: 3, day: 15, shift: 'Morning', n: 54, absent: 2, room: 'Hall C', by: 'Prof. Roy', take: 5 },
  { code: 'BCA501', name: 'Operating Systems', dept: 'Computer Science', prog: 'BCA', sem: 5, day: 16, shift: 'Morning', n: 58, absent: 0, room: 'Hall A', by: 'Dr. Iyer', take: 6 },
  { code: 'BCOM502', name: 'Auditing', dept: 'Commerce', prog: 'B.Com', sem: 5, day: 18, shift: 'Afternoon', n: 88, absent: 2, room: 'Hall B', by: 'Dr. Pillai', take: 8 },
];

export const stages = ['Seating', 'Duties', 'Exam', 'Scripts in', 'Evaluation', 'Marks', 'Result'];
const clamp = (x) => Math.max(0, Math.min(1, x));

// Share of each stage done on a given day, plus the counts behind it.
export function stateAt(p, day) {
  const sat = p.n - p.absent;
  const evalShare = clamp((day - p.day - 1) / p.take);
  const checked = Math.round(sat * evalShare);
  const back = p.day + 1 + p.take;
  const done = [day >= p.day - 5 ? 1 : 0, clamp((day - p.day + 5) / 3), day >= p.day ? 1 : 0, day >= p.day ? 1 : 0, checked / sat, day >= back + 1 ? 1 : clamp(day - back + 0.5), day >= back + 3 ? 1 : 0];
  const current = done.findIndex((x) => x < 1);
  return { sat: day >= p.day ? sat : 0, absent: day >= p.day ? p.absent : 0, checked, back, done, current: current < 0 ? stages.length : current };
}

const doing = ['Seating plan not ready', 'Waiting for duty replies', 'Ready for the exam', 'Scripts being collected', 'With the evaluator', 'Marks being entered', 'Result under review', 'Result published'];
export const statusText = (s) => doing[s.current];

export function totals(list, day) {
  const rows = list.map((p) => ({ p, s: stateAt(p, day) }));
  const sum = (f) => rows.reduce((a, r) => a + f(r), 0);
  return {
    rows, students: sum((r) => r.p.n), held: sum((r) => r.s.done[2]), scripts: sum((r) => r.s.sat), checked: sum((r) => r.s.checked),
    marksDue: rows.filter((r) => r.s.done[4] >= 1 && r.s.done[5] < 1).length, duties: rows.filter((r) => r.s.done[1] >= 1).length, published: sum((r) => r.s.done[6]),
  };
}

/* ---- results ---- */
export const round2 = (v) => Math.round((Number(v || 0) + Number.EPSILON) * 100) / 100;
export const scale = [[90, 'O', 10], [80, 'A+', 9], [70, 'A', 8], [60, 'B+', 7], [55, 'B', 6], [50, 'C', 5], [40, 'P', 4], [0, 'F', 0]];
export const gradeFor = (pct) => scale.find(([min]) => pct >= min);

// parts = [{ name, max, weight, min, must }], marks = numbers or 'AB'
export function paperResult(parts, marks, credits, passAt = 40) {
  let pct = 0; let absent = false; let short = '';
  parts.forEach((c, i) => {
    const ab = marks[i] === 'AB';
    const m = ab ? 0 : Number(marks[i] || 0);
    if (ab && c.must) absent = true;
    if (!ab && c.must && m < c.min) short = c.name;
    pct += round2((m / c.max) * c.weight);
  });
  pct = round2(pct);
  const passed = !absent && !short && pct >= passAt;
  const [, letter, point] = gradeFor(pct);
  const gp = passed ? point : 0;
  return { pct, letter: absent ? 'AB' : letter, gp, points: round2(credits * gp), passed, why: absent ? 'Absent in a required component' : short ? `Below the minimum in ${short}` : pct < passAt ? `Below ${passAt}% overall` : '' };
}

export function average(rows) { // rows = [{ credits, points }]
  const credits = rows.reduce((a, r) => a + r.credits, 0);
  const points = round2(rows.reduce((a, r) => a + r.points, 0));
  return { credits, points, value: credits ? round2(points / credits) : 0 };
}

export function checkScheme(parts) {
  const total = round2(parts.reduce((a, p) => a + Number(p.weight || 0), 0));
  const bad = parts.find((p) => p.max <= 0 || p.weight <= 0 || p.min > p.max);
  if (bad) return { ok: false, text: `Check the marks for ${bad.name}.` };
  return Math.abs(total - 100) < 0.01 ? { ok: true, text: 'Weightage adds up to 100%. This scheme can be saved.' } : { ok: false, text: `Weightage adds up to ${total}%. It has to be 100% before the scheme can be saved.` };
}
