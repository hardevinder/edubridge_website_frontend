import { TODAY, achievements, departments, events, history, inbox, tasks, teacherInbox } from '../../data/departmentTasks';

// One demo office for the whole page. It lives in memory only: nothing is saved or sent.
export const byId = Object.fromEntries(departments.map((d) => [d.id, d]));
export const columns = [['pending', 'To Do'], ['progress', 'In Progress'], ['review', 'Awaiting Review'], ['completed', 'Completed']];
export const statusText = { pending: 'Pending', progress: 'In progress', submitted: 'Submitted', approved: 'Approved', completed: 'Completed' };
export const columnOf = (s) => (s === 'submitted' || s === 'approved' ? 'review' : s);
export const next = { pending: ['progress', 'Start'], progress: ['submitted', 'Submit'], submitted: ['approved', 'Approve'], approved: ['completed', 'Complete'], completed: ['progress', 'Reopen'] };
export const priorities = ['low', 'normal', 'high', 'urgent'];
export const cap = (s) => s[0].toUpperCase() + s.slice(1);
export const day = (iso, year) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', ...(year ? { year: 'numeric' } : {}), timeZone: 'UTC' });
export const addDays = (iso, n) => new Date(Date.parse(iso) + n * 86400000).toISOString().slice(0, 10);

export const initial = () => ({ tasks, events, achievements, inbox: Object.fromEntries([...inbox, ...teacherInbox].map((x) => [x.id, ''])), dept: 'science', fresh: null, note: '' });

const patch = (list, id, x) => list.map((t) => (t.id === id ? { ...t, ...x } : t));
export function reducer(st, a) {
  if (a.type === 'reset') return { ...initial(), note: 'The demo is back to the start.' };
  if (a.type === 'dept') return { ...st, dept: a.id };
  if (a.type === 'assign') {
    const id = Math.max(...st.tasks.map((t) => t.id)) + 1;
    return { ...st, dept: a.task.dept, fresh: id, tasks: [{ ...a.task, id, status: 'pending', done: '', remark: '' }, ...st.tasks], note: `Assigned to ${a.task.who} in ${byId[a.task.dept].name}, due ${day(a.task.due)}.` };
  }
  if (a.type === 'move') {
    const t = st.tasks.find((x) => x.id === a.id);
    if (!t || t.status === a.status) return st;
    return { ...st, fresh: t.id, tasks: patch(st.tasks, t.id, { status: a.status, done: a.status === 'completed' ? TODAY : '', remark: a.remark || '' }), note: a.remark ? `${t.title} went back to ${t.who}: ${a.remark}` : `${t.title} is now ${statusText[a.status].toLowerCase()}.` };
  }
  if (a.type === 'event') {
    const e = st.events.find((x) => x.id === a.id);
    return { ...st, events: patch(st.events, a.id, { status: a.status, remark: a.remark || '' }), note: a.status === 'approved' ? `${e.title} is approved and in the calendar.` : `${e.title} went back for changes.` };
  }
  if (a.type === 'achievement') return { ...st, achievements: patch(st.achievements, a.id, { status: 'verified' }), note: `${st.achievements.find((x) => x.id === a.id).title} is verified.` };
  if (a.type === 'inbox') return { ...st, inbox: { ...st.inbox, [a.id]: a.act }, note: `${a.title}: ${a.act.toLowerCase()}.` };
  return st;
}

export const isOpen = (t) => t.status !== 'completed';
export const isLate = (t) => isOpen(t) && t.due < TODAY;
const of = (list, dept) => (dept ? list.filter((x) => x.dept === dept) : list);

export function stats(st, dept) {
  const t = of(st.tasks, dept); const e = of(st.events, dept); const a = of(st.achievements, dept);
  const n = (s) => t.filter((x) => columnOf(x.status) === s).length;
  return {
    total: t.length, active: t.filter(isOpen).length, completed: n('completed'), progress: n('progress'), pending: n('pending'), review: n('review'), overdue: t.filter(isLate).length,
    approvals: t.filter((x) => x.status === 'submitted').length + e.filter((x) => x.status === 'submitted').length + a.filter((x) => x.status === 'submitted').length,
    upcoming: e.filter((x) => x.end >= TODAY).length,
  };
}
// August to December are fixed sample figures; January counts the tasks in the demo.
export function trend(st, dept) {
  const ids = dept ? [dept] : departments.map((d) => d.id);
  const past = [0, 1, 2, 3, 4].map((m) => ids.reduce(([a, b], id) => [a + history[id][m][0], b + history[id][m][1]], [0, 0]));
  const jan = of(st.tasks, dept).filter((t) => !isOpen(t));
  return [...past, [jan.filter((t) => t.done <= t.due).length, jan.filter((t) => t.done > t.due).length]];
}
export function onTime(st, dept) {
  const [ok, late] = trend(st, dept).reduce(([a, b], [x, y]) => [a + x, b + y], [0, 0]);
  return { ok, late, rate: ok + late ? Math.round((ok / (ok + late)) * 100) : 0 };
}
export const rate = (s) => (s.total ? Math.round((s.completed / s.total) * 100) : 0);
export const urgency = (due) => (!due ? 'normal' : due < TODAY ? 'urgent' : due <= addDays(TODAY, 2) ? 'high' : 'normal');

// My Actions for one person: their open department tasks, then records other modules sent.
export function actionsFor(st, person) {
  const records = person === 'principal' ? inbox : teacherInbox;
  const mine = person === 'principal' ? [] : st.tasks.filter((t) => t.who === 'Nidhi Rao');
  const rank = { urgent: 0, high: 1, normal: 2, low: 3 };
  const rows = [
    ...mine.map((t) => ({ key: `t${t.id}`, task: t, group: 'task', title: t.title, from: byId[t.dept].name, source: 'Department task', due: t.due, app: true, priority: urgency(t.due) === 'normal' ? t.priority : t.priority === 'urgent' ? 'urgent' : urgency(t.due), result: isOpen(t) ? '' : 'Completed', record: [['Status', statusText[t.status]], ['Instructions', t.note || 'None']], acts: isOpen(t) ? ['Mark as completed'] : [] })),
    ...records.map((x) => ({ ...x, key: x.id, priority: urgency(x.due), result: st.inbox[x.id] })),
  ];
  return rows.sort((a, b) => rank[a.priority] - rank[b.priority]);
}

// The annual report lists what the ERP lists: approved or completed events and verified achievements.
export function report(st, dept) {
  const e = st.events.filter((x) => x.dept === dept && ['approved', 'completed'].includes(x.status)).sort((a, b) => a.start.localeCompare(b.start));
  const a = st.achievements.filter((x) => x.dept === dept && x.status === 'verified');
  return { events: e, achievements: a, students: e.reduce((n, x) => n + x.students, 0), duties: e.reduce((n, x) => n + x.duties.length, 0), done: st.tasks.filter((t) => t.dept === dept && !isOpen(t)) };
}
