import { factors, groups, policies, sessions, teachers } from '../../data/appraisal';

export const NOW = '2026-27';
export const byId = Object.fromEntries(teachers.map((t) => [t.id, t]));
export const factorById = Object.fromEntries(factors.map((f) => [f.id, f]));
const clamp = (n, a = 0, b = 100) => Math.min(b, Math.max(a, n));
export const r1 = (n) => Math.round((n + Number.EPSILON) * 10) / 10;
export const pct = (a, b) => (b ? (a / b) * 100 : 0);
export const sum = (l) => l.reduce((a, b) => a + b, 0);
const mean = (l) => (l.length ? sum(l) / l.length : null);
export const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
// Whole-number hash, so the server and the browser always draw the same sample school.
const dice = (...k) => { let h = 2166136261; for (const c of k.join('|')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 1540483477); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };

/* One teacher, one month: plain counts, the way the ERP would find them. */
export function month(t, session, m, fix) {
  const S = sessions[session]; const work = S.work[m]; const exam = S.exam[m]; const teach = Math.max(0, work - exam); const old = session === NOW ? 0 : 0.03;
  const q = (id, wobble = 0.1) => clamp(t.base[id] + (id === 'ATT' ? 0 : t.drift * ((m - 5) / 5)) - old + (dice(t.id, session, m, id) - 0.5) * wobble, 0, 1);
  const leave = Math.floor(dice(t.id, session, m, 'leave') * (work > 15 ? 2.3 : 1)); const duty = work > 15 && dice(t.id, session, m, 'duty') > 0.72 ? 1 : 0;
  const open = session === NOW && t.flag?.[0] === m; const scorable = work - leave - duty - (open && fix !== 'present' ? 1 : 0); const absent = Math.min(2, Math.round(scorable * (1 - q('ATT', 0.05))));
  const slots = teach * t.load; const weeks = Math.round(teach / 5); const plans = weeks * t.plans; const sent = Math.min(plans, Math.round(plans * q('PLN'))); const draft = Math.min(plans - sent, dice(t.id, session, m, 'draft') > 0.55 ? 1 : 0);
  const subs = t.subs[m % t.subs.length]; const subDone = subs && session === NOW && t.miss && m === t.subs.findIndex((x) => x > 0) ? subs - 1 : subs;
  const halls = exam ? Math.max(1, Math.round(exam * 0.6)) : 0; const scripts = exam ? Math.round(t.scripts * (exam > 6 ? 1 : 0.5)) : 0;
  return { work, exam, teach, leave, official: duty + (open && fix === 'duty' ? 1 : 0), leave2: open && fix === 'leave' ? 1 : 0, open: open && !fix ? 1 : 0, scorable, present: scorable - absent, absent,
    slots, diary: Math.min(slots, Math.round(slots * q('DIA'))), plans, sent, draft, units: teach >= 10 ? t.units : 0, asm: teach >= 12 ? t.asm : 0, subs, subDone,
    halls, hallsDone: halls && dice(t.id, session, m, 'hall') > 0.93 ? halls - 1 : halls, scripts, checked: Math.round(scripts * q('EXM', 0.04)), sheets: exam ? t.plans : 0, onTime: exam ? Math.max(0, t.plans - (dice(t.id, session, m, 'sheet') > t.base.EXM ? 1 : 0)) : 0 };
}
const within = (list, session, a, b) => list.filter((x) => (session === NOW || x[0] < 8) && x[0] >= a && x[0] <= b);
// A result is comparable only after the first one. Unit test 1 in July, half-yearly in September, unit test 2 in November.
const tests = [[3, 'Unit test 1'], [5, 'Half-yearly'], [7, 'Unit test 2']];
/* The ERP's own rule: growth 45, proficiency 20, recovery 20, consistency 10, coverage 5. */
function growth(t, session, a, b) {
  if (!t.res) return { none: 'No written examination in this subject.' };
  const [n, first, later, weak, rec, imp, stab] = t.res; const back = session === NOW ? 0 : 1.6; const all = [first, ...later].map((v, i) => ({ m: tests[i][0], name: tests[i][1], avg: r1(v - back) })).filter((e) => e.m >= a && e.m <= b);
  if (all.length < 2) return { none: 'Needs two results of the same class in the chosen period.', all };
  const part = all.length / 3; const got = Math.round(rec * part); const up = Math.round(imp * part); const same = Math.min(n - up, Math.round(stab + (imp - up) * 0.7)); const g = r1(all.at(-1).avg - all[0].avg);
  const p0 = pct(n - weak, n); const p1 = pct(n - weak + got, n); const list = [[clamp(70 + g * 1.5, 40), 45], [clamp(p1 * 0.6 + clamp(70 + (p1 - p0) * 1.2, 40) * 0.4), 20], [pct(got, weak), 20], [clamp(pct(up + same * 0.65, n)), 10], [100, 5]];
  return { all, n, g, p0: r1(p0), p1: r1(p1), up, same, down: n - up - same, weak, got, score: sum(list.map(([v, w]) => v * w)) / 100 };
}

/* Every factor for a period. m = -1 is the whole session so far. */
export function evidence(t, session, m = -1, fix) {
  const S = sessions[session]; const a = m < 0 ? 0 : m; const b = m < 0 ? S.months.length - 1 : m; const idx = Array.from({ length: b - a + 1 }, (_, i) => a + i); const R = idx.map((i) => ({ i, name: S.months[i], ...month(t, session, i, fix) })); const T = (k) => sum(R.map((x) => x[k]));
  const table = (head, f, keep) => ({ head, rows: R.filter(keep).map(f) }); const out = {};
  const put = (id, score, why, nums, rows, extra = {}) => { out[id] = { ...factorById[id], score: score === null ? null : r1(clamp(score)), why, nums, rows, state: score === null ? 'none' : 'ok', ...extra }; };
  const scorable = T('scorable'); const open = T('open');
  put('ATT', scorable ? pct(T('present'), scorable) : null, `Present on ${T('present')} of ${scorable} scorable days. ${plural(T('leave') + T('leave2'), 'approved leave day')} and ${plural(T('official'), 'official duty day')} left out.`, [['Working days', T('work')], ['Approved leave, left out', T('leave') + T('leave2')], ['Official duty, left out', T('official')], ['Present', T('present')], ['Absent', T('absent')], ...(open ? [['No entry yet', open]] : [])], table(['Month', 'Working days', 'Left out', 'Present', 'Absent'], (x) => [x.name, x.work, x.leave + x.leave2 + x.official, x.present, x.absent], (x) => x.work), open ? { state: 'gap', gap: `${t.flag[1]} has no attendance entry.` } : {});
  const plans = T('plans'); const drafts = T('draft'); put('PLN', plans ? pct(T('sent') + drafts / 2, plans) : null, `${T('sent')} of ${plans} weekly plans submitted${drafts ? `, and ${plural(drafts, 'draft')} at half credit` : ''}.`, [['Plans expected', plans], ['Submitted', T('sent')], ['Drafts', drafts], ['Not found', plans - T('sent') - drafts]], table(['Month', 'Expected', 'Submitted', 'Drafts'], (x) => [x.name, x.plans, x.sent, x.draft], (x) => x.plans));
  // Syllabus is counted from April, because a unit due in July is still due in August.
  if (!t.units) put('SYL', null, 'No syllabus breakup is assigned for this subject.', [], null); else {
    const due = sum(Array.from({ length: b + 1 }, (_, i) => month(t, session, i).units)); const doneAt = (i) => { const d = sum(Array.from({ length: i + 1 }, (_, k) => month(t, session, k).units)); return [d, Math.min(d, Math.floor(d * clamp(t.base.SYL + t.drift * ((i - 5) / 10), 0, 1) + 0.35))]; }; const done = doneAt(b)[1];
    put('SYL', due ? pct(done, due) : null, `${done} of ${due} units due by ${S.months[b]} are completed.`, [['Units due so far', due], ['Completed', done], ['Still open', due - done]], { head: ['By the end of', 'Due', 'Completed'], rows: R.map((x) => [x.name, ...doneAt(x.i)]) });
  }
  put('DIA', T('slots') ? pct(T('diary'), T('slots')) : null, `Diary entries found for ${T('diary')} of ${T('slots')} class days.`, [['Class days expected', T('slots')], ['With a diary entry', T('diary')], ['Exam days, not expected', T('exam')]], table(['Month', 'Class days', 'With diary'], (x) => [x.name, x.slots, x.diary], (x) => x.slots));
  const asmAt = (i) => { const d = sum(Array.from({ length: i + 1 }, (_, k) => month(t, session, k).asm)); return [d, Math.floor(d * t.base.ASM + 0.45)]; }; const [d1, n1] = asmAt(b); const [d0, n0] = a ? asmAt(a - 1) : [0, 0]; const due = d1 - d0; const got = Math.min(due, n1 - n0);
  put('ASM', due ? pct(got, due) : null, due ? `${got} of ${plural(due, 'assessment')} evaluated.` : 'No assessment was due in this period.', [['Assessments due', due], ['Evaluated', got], ['Awaiting evaluation', due - got]], { head: ['Month', 'Due', 'Evaluated'], rows: R.filter((x) => x.asm).map((x) => { const [e, f] = asmAt(x.i); const [g, h] = x.i ? asmAt(x.i - 1) : [0, 0]; return [x.name, e - g, Math.min(e - g, f - h)]; }) });
  const g = growth(t, session, a, b); put('GRW', g.none ? null : g.score, g.none || `Class average moved from ${g.all[0].avg}% to ${g.all.at(-1).avg}%. ${g.got} of ${g.weak} students who were below 40% are now above it.`, g.none ? [] : [['Students compared', g.n], ['Growth in average', `${g.g > 0 ? '+' : ''}${g.g} points`], ['Improved', g.up], ['About the same', g.same], ['Lower than before', g.down], ['Above 40% now', `${g.p1}%`]], g.all?.length ? { head: ['Examination', 'Class average'], rows: g.all.map((x) => [x.name, `${x.avg}%`]) } : null, { growth: g });
  put('SUB', T('subs') ? pct(T('subDone'), T('subs')) : null, T('subs') ? `${T('subDone')} of ${plural(T('subs'), 'published substitution')} covered.` : 'No substitution was assigned, so nothing is counted.', [['Assigned', T('subs')], ['Covered', T('subDone')]], table(['Month', 'Assigned', 'Covered'], (x) => [x.name, x.subs, x.subDone], (x) => x.subs));
  const rated = (id, list, none) => { const l = within(list, session, a, b); put(id, l.length ? mean(l.map((x) => x[2])) : null, l.length ? l.length === 1 ? `One approved rating of ${l[0][2]}.` : `Average of ${l.length} approved ratings.` : none, l.length ? [['Approved entries', l.length]] : [], l.length ? { head: ['Month', 'Entry', 'Rating'], rows: l.map((x) => [S.months[x[0]], x[1], x[2]]) } : null); };
  rated('DUT', t.duty, 'No rated duty in this period.'); rated('ACH', t.ach, 'No contribution was recorded in this period.');
  const exam = [[T('hallsDone'), T('halls')], [T('checked'), T('scripts')], [T('onTime'), T('sheets')]].filter((x) => x[1]);
  put('EXM', exam.length ? mean(exam.map(([x, y]) => pct(x, y))) : null, exam.length ? `${T('hallsDone')} of ${plural(T('halls'), 'duty', 'duties')} completed, ${T('checked')} of ${T('scripts')} answer scripts checked, ${T('onTime')} of ${T('sheets')} marks sheets sent on time.` : 'No examination in this period.', exam.length ? [['Duties assigned', T('halls')], ['Duties completed', T('hallsDone')], ['Answer scripts given', T('scripts')], ['Scripts checked', T('checked')], ['Marks sheets due', T('sheets')], ['Sent on time', T('onTime')]] : [], table(['Month', 'Duties', 'Scripts checked', 'Marks on time'], (x) => [x.name, `${x.hallsDone} of ${x.halls}`, `${x.checked} of ${x.scripts}`, `${x.onTime} of ${x.sheets}`], (x) => x.halls));
  const pd = within(t.pd, session, a, b); const hours = sum(pd.map((x) => x[2])); const went = sum(pd.filter((x) => x[3]).map((x) => x[2]));
  put('PDV', hours ? pct(went, hours) : null, hours ? `${went} of ${hours} planned training hours attended.` : 'No training was planned in this period.', hours ? [['Hours planned', hours], ['Hours attended', went]] : [], hours ? { head: ['Month', 'Programme', 'Hours', 'Status'], rows: pd.map((x) => [S.months[x[0]], x[1], x[2], x[3] ? 'Attended' : 'Not attended']) } : null);
  const ob = within(t.obs, session, a, b); put('OBS', ob.length ? mean(ob.map((x) => x[3])) * 20 : null, ob.length ? ob.length === 1 ? `One shared observation, rated ${ob[0][3]} out of 5.` : `Average of ${ob.length} shared observations, rated out of 5.` : 'No observation in this period.', ob.length ? [['Observations', ob.length]] : [], ob.length ? { head: ['Month', 'By', 'Note', 'Out of 5'], rows: ob.map((x) => [S.months[x[0]], x[1], x[2], x[3]]) } : null);
  return out;
}

/* Same rule as the ERP: average over the factors that have evidence; below 60% coverage it is provisional. */
export function overall(ev, w) {
  let top = 0; let used = 0; for (const f of factors) { const k = w[f.id] || 0; if (k > 0 && ev[f.id].score !== null) { top += ev[f.id].score * k; used += k; } }
  return { score: used ? r1(top / used) : null, coverage: Math.min(100, used), provisional: used < 60 };
}
export const totalOf = (w) => sum(factors.map((f) => w[f.id] || 0));
export function headings(ev, w) {
  return groups.map(([id, name, color]) => { const own = factors.filter((f) => f.group === id && ev[f.id].score !== null); const k = own.filter((f) => w[f.id] > 0); const l = k.length ? k : own; const W = (f) => (k.length ? w[f.id] : 1); return { id, name, color, weight: sum(factors.filter((f) => f.group === id).map((f) => w[f.id] || 0)), score: l.length ? r1(sum(l.map((f) => ev[f.id].score * W(f))) / sum(l.map(W))) : null }; });
}
export const trend = (t, session, w, fix) => sessions[session].months.map((name, m) => { const ev = evidence(t, session, m, fix); return { name, m, ev, ...overall(ev, w) }; });

/* Written by rules on this page from the same figures, in the shape the ERP's insight uses. */
const nextStep = { ATT: 'Check open attendance entries together before the review.', PLN: 'Agree a fixed day for sending the week’s plans.', SYL: 'Look at the open units and set a date for each.', DIA: 'Post the diary before leaving school; the staff app takes a minute.', ASM: 'Clear the assessments still waiting for evaluation.', GRW: 'Plan short remedial groups for students still below 40%.', SUB: 'Ask what made the missed cover difficult.', EXM: 'Share the script-checking load earlier in the exam week.', DUT: 'Match the next duty to an area this teacher enjoys.', ACH: 'Offer one project where this teacher can lead.', PDV: 'Rebook the missed session, or choose a better date.', OBS: 'Arrange a short classroom visit, then talk the same day.' };
export function insight(t, ev, w) {
  const used = factors.filter((f) => ev[f.id].score !== null && w[f.id] > 0).map((f) => ev[f.id]).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id)); const strong = used.slice(0, 3); const grow = used.slice(3).slice(-2).reverse(); const o = overall(ev, w); const gaps = factors.filter((f) => ev[f.id].state === 'gap').map((f) => ev[f.id].gap); const none = factors.filter((f) => w[f.id] > 0 && ev[f.id].score === null).map((f) => f.name.toLowerCase());
  return { strong, grow, steps: grow.map((f) => nextStep[f.id]), fair: [...gaps.map((x) => `${x} Settle it before the discussion.`), none.length ? `Nothing was recorded for ${none.join(', ')}, so ${none.length === 1 ? 'it is' : 'they are'} left out and not marked down.` : `All chosen factors have evidence.`].join(' '), coverage: o.coverage };
}
const course = { PLN: 'a unit-planning workshop', SYL: 'a session on pacing the syllabus', DIA: 'a short staff-app walkthrough', ASM: 'a workshop on quick, useful assessment', GRW: 'a course on remedial teaching', EXM: 'an evaluation-standards meeting', OBS: 'a peer-observation pair', PDV: 'the session that was missed' };
export const draftText = (t, i, kind = 'summary') => {
  const low = (l) => l.map((f) => f.name.toLowerCase()); const strong = low(i.strong); const grow = low(i.grow);
  if (kind === 'points') return [`What went well in ${strong[0]} this session?`, ...grow.map((g) => `What would make ${g} easier?`), 'Is any record missing or wrong?', 'What support should the school give?'].map((x, k) => `${k + 1}. ${x}`).join('\n');
  if (kind === 'plan') return [...i.grow.map((f, k) => `Month ${k + 1}: ${nextStep[f.id]}`), `Suggested training: ${course[i.grow.find((f) => course[f.id])?.id] || 'a workshop of the teacher’s choice'}.`, 'After three months: meet again and look at the same records together.'].join('\n');
  return `${t.name} shows strong records in ${strong.join(', ')}.${grow.length ? ` The next review could look at ${grow.join(' and ')}.` : ''} ${i.steps.join(' ')} ${i.fair}`;
};

/* ---------- Shared demo state ---------- */
export const steps = ['Policy', 'Records', 'Evidence', 'Feedback', 'Insights', 'Discussion', 'Development plan', 'Report'];
const reviews = { ananya: [8, '16 Dec'], gurpreet: [8, '18 Dec'], kavita: [8, '21 Dec'], meera: [2, '14 Jan'], tenzin: [2, '18 Jan'], farah: [0, '20 Jan'], joseph: [0, '22 Jan'], rakesh: [0, '25 Jan'], arvind: [8, '17 Dec'], lakshmi: [8, '19 Dec'], nusrat: [2, '15 Jan'], harleen: [0, '19 Jan'], vikram: [0, '21 Jan'], peter: [0, '23 Jan'] };
export const initial = () => ({ inst: 'school', id: 'meera', session: NOW, month: -1, policy: 'erp', w: { ...policies.erp.w }, fix: {}, review: Object.fromEntries(Object.entries(reviews).map(([k, [step, date]]) => [k, { step, date, hod: '', head: '', ai: '', read: false, talked: false, plan: [] }])), goals: Object.fromEntries(teachers.map((t) => [t.id, t.goals.map((g, i) => [g, i ? 'planned' : 'in progress'])])) });
export function reducer(s, a) {
  if (a.type === 'inst') { const id = a.inst === 'school' ? 'meera' : 'harleen'; const p = a.inst === 'college' ? 'college' : 'erp'; return a.inst === s.inst ? s : { ...s, inst: a.inst, id, policy: p, w: { ...policies[p].w } }; }
  if (a.type === 'pick') { const inst = byId[a.id].inst; const base = inst === s.inst ? s : reducer(s, { type: 'inst', inst }); return { ...base, id: a.id }; }
  if (a.type === 'when') return { ...s, session: a.session ?? s.session, month: a.month ?? (a.session ? -1 : s.month) };
  if (a.type === 'policy') return { ...s, policy: a.id, w: { ...policies[a.id].w } };
  if (a.type === 'weight') return { ...s, policy: 'own', w: { ...s.w, [a.id]: Math.max(0, Math.min(100, a.value)) } };
  if (a.type === 'balance') { // Scale to 100 in whole numbers; the largest remainders take the last points.
    const on = factors.filter((f) => s.w[f.id] > 0); const all = totalOf(s.w); if (!all) return s; const raw = on.map((f) => [f.id, (s.w[f.id] * 100) / all]); const w = Object.fromEntries(raw.map(([k, v]) => [k, Math.floor(v)])); const left = 100 - sum(Object.values(w));
    [...raw].sort((x, y) => (y[1] % 1) - (x[1] % 1) || x[0].localeCompare(y[0])).slice(0, left).forEach(([k]) => { w[k] += 1; }); return { ...s, policy: 'own', w };
  }
  if (a.type === 'fix') return { ...s, fix: { ...s.fix, [a.id]: a.how } };
  if (a.type === 'review') return { ...s, review: { ...s.review, [a.id]: { ...s.review[a.id], ...a.set } } };
  if (a.type === 'goal') { const next = { planned: 'in progress', 'in progress': 'achieved', achieved: 'planned' }; return { ...s, goals: { ...s.goals, [a.id]: s.goals[a.id].map((g, i) => (i === a.i ? [g[0], next[g[1]]] : g)) } }; }
  if (a.type === 'addGoals') { const have = s.goals[a.id].map((g) => g[0]); return { ...s, goals: { ...s.goals, [a.id]: [...s.goals[a.id], ...a.list.filter((g) => !have.includes(g)).map((g) => [g, 'planned'])] } }; }
  return a.type === 'reset' ? initial() : s;
}
/* Figures for a set of teachers. Averages are only for the group, never a ranking. */
export function team(s, { dept = '', role = '', who = '' } = {}) {
  const list = teachers.filter((t) => t.inst === s.inst && (!dept || t.dept === dept) && (!role || t.role === role) && (!who || t.id === who)); const rows = list.map((t) => { const ev = evidence(t, s.session, s.month, s.fix[t.id]); return { t, ev, ...overall(ev, s.w) }; });
  const add = (l, id, i) => sum(l.map((x) => x.ev[id].nums[i]?.[1] || 0)); const rate = (l) => { const r = (id, d, n) => [add(l, id, n), add(l, id, d)]; return { diary: r('DIA', 0, 1), plans: r('PLN', 0, 1), units: r('SYL', 0, 1), asm: r('ASM', 0, 1) }; };
  const all = rate(rows); const scored = rows.filter((x) => x.score !== null); const done = rows.filter((x) => s.review[x.t.id].step === 8).length; const wins = rows.flatMap((x) => (x.ev.ACH.rows?.rows || []).map((r) => ({ t: x.t, month: r[0], title: r[1] })));
  return { rows, total: rows.length, done, pending: rows.length - done, avg: scored.length ? r1(mean(scored.map((x) => x.score))) : null, coverage: rows.length ? Math.round(mean(rows.map((x) => x.coverage))) : 0, activity: [all.diary[0] + all.asm[0], all.diary[1] + all.asm[1]], ...all, wins, next: rows.filter((x) => s.review[x.t.id].step < 8).sort((a, b) => parseInt(s.review[a.t.id].date, 10) - parseInt(s.review[b.t.id].date, 10)),
    depts: [...new Set(rows.map((x) => x.t.dept))].sort().map((name) => { const l = rows.filter((x) => x.t.dept === name); return { name, n: l.length, ...rate(l), reviewed: l.filter((x) => s.review[x.t.id].step === 8).length, wins: wins.filter((x) => x.t.dept === name).length }; }) };
}
/* Three ready-made people for the homepage. */
export const homePeople = () => ['meera', 'joseph', 'harleen'].map((id) => { const t = byId[id]; const w = policies.erp.w; const ev = evidence(t, NOW); return { name: t.name, role: `${t.role}, ${t.subjects.split(',')[0]}`, look: t.look, score: overall(ev, w).score, arcs: factors.filter((f) => w[f.id]).map((f) => ({ name: f.name, weight: w[f.id], score: ev[f.id].score, color: groups.find((g) => g[0] === f.group)[2] })), notes: insight(t, ev, w).strong.map((f) => f.why) }; });
