import { useState } from 'react';
import { ArrowUpRight, Check, ChevronLeft, Inbox, Undo2 } from 'lucide-react';
import { TODAY, departments } from '../../data/departmentTasks';
import { actionsFor, byId, day, isLate, isOpen, onTime, rate, report, stats } from './store';
import { Bar, DeptIcon, Empty, Priority, Status, TaskRow, Truth, line, panel, pick, solid } from './ui';

const H = ({ children }) => <h4 className="text-lg font-black text-slate-950">{children}</h4>;
const rowCls = 'flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 py-3 first:border-0';

/* ---------- Review queue: event plans and achievements, the approvals the ERP has for departments ---------- */
export function Reviews({ st, act, limit = 9 }) {
  const e = st.events.filter((x) => x.status === 'submitted'); const a = st.achievements.filter((x) => x.status === 'submitted');
  if (!e.length && !a.length) return <Empty>Nothing is waiting for you.</Empty>;
  return (
    <ul>
      {e.slice(0, limit).map((x) => <li key={`e${x.id}`} className={rowCls}><span><b className="block">{x.title}</b><span className="text-sm text-slate-600">{byId[x.dept].name}, {day(x.start)}, {x.students} students</span></span><span className="flex gap-2"><button type="button" className={solid} aria-label={`Approve ${x.title}`} onClick={() => act({ type: 'event', id: x.id, status: 'approved' })}>Approve</button><button type="button" className={line} aria-label={`Send back ${x.title}`} onClick={() => act({ type: 'event', id: x.id, status: 'changes', remark: 'Please confirm the bus and staff list.' })}>Send back</button></span></li>)}
      {a.slice(0, limit).map((x) => <li key={`a${x.id}`} className={rowCls}><span><b className="block">{x.title}, {x.position}</b><span className="text-sm text-slate-600">{x.who}</span></span><button type="button" className={solid} aria-label={`Verify ${x.title}`} onClick={() => act({ type: 'achievement', id: x.id })}>Verify</button></li>)}
    </ul>
  );
}

function Director({ st }) {
  const rows = departments.map((d) => ({ ...d, x: stats(st, d.id), on: onTime(st, d.id).rate })).sort((a, b) => b.x.overdue - a.x.overdue || rate(a.x) - rate(b.x));
  const next = st.events.filter((e) => e.start >= TODAY && e.status === 'approved').sort((a, b) => a.start.localeCompare(b.start)).slice(0, 5); const all = stats(st);
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.6fr_1fr]">
      <div className={panel}><H>Every department, those needing support first</H>
        <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="Department table"><table className="w-full min-w-[470px] text-left text-sm"><thead className="text-slate-600"><tr><th className="py-2 font-semibold">Department</th><th className="w-1/3 font-semibold">Completed</th><th className="text-right font-semibold">Overdue</th><th className="text-right font-semibold">To approve</th></tr></thead><tbody>{rows.map((d) => <tr key={d.id} className="border-t border-slate-200"><th className="py-2 pr-3 font-bold text-slate-950">{d.name}</th><td><span className="flex items-center gap-3"><Bar value={d.x.completed} max={d.x.total} color={d.color} className="flex-1" /><span className="w-9 shrink-0 text-right tabular-nums">{rate(d.x)}%</span></span></td><td className={`text-right tabular-nums ${d.x.overdue ? 'font-bold text-red-700' : ''}`}>{d.x.overdue}</td><td className="text-right tabular-nums">{d.x.approvals}</td></tr>)}</tbody></table></div></div>
      <div className="space-y-5">
        <div className={`${panel} !bg-[var(--ink)] !text-white`}><p className="text-white/80">Across the institution</p><p className="mt-1 text-5xl font-black tabular-nums">{all.approvals}</p><p className="font-bold">approvals waiting</p></div>
        <div className={panel}><H>Coming activities</H><ul className="mt-2">{next.map((e) => <li key={e.id} className="flex gap-4 border-t border-slate-200 py-2.5 first:border-0"><span className="w-14 shrink-0 font-bold text-[var(--main)]">{day(e.start)}</span><span><b>{e.title}</b><span className="block text-sm text-slate-600">{byId[e.dept].name}</span></span></li>)}</ul></div>
        <div className={panel}><H>Annual reports</H><p className="mt-2 text-slate-700">{departments.filter((d) => report(st, d.id).events.length + report(st, d.id).achievements.length > 0).length} of {departments.length} departments have records for this session’s report.</p><a href="#annual-report" className="mt-2 inline-flex min-h-[44px] items-center font-bold text-[var(--main)] underline underline-offset-4">Open the report</a></div>
      </div>
    </div>
  );
}

function Principal({ st, act }) {
  const late = st.tasks.filter(isLate); const wait = st.tasks.filter((t) => t.status === 'submitted');
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <div className={panel}><H>Event plans and achievements to review</H><div className="mt-2"><Reviews st={st} act={act} /></div></div>
      <div className="space-y-5">
        <div className={panel}><H>Overdue across departments</H>{late.length ? <ul className="mt-1">{late.map((t) => <TaskRow key={t.id} t={t} dept />)}</ul> : <div className="mt-3"><Empty>No task is overdue.</Empty></div>}</div>
        <div className={panel}><H>Work sent for review (demo step)</H>{wait.length ? <ul className="mt-1">{wait.map((t) => <li key={t.id} className={rowCls}><span><b className="block">{t.title}</b><span className="text-sm text-slate-600">{t.who}</span></span><button type="button" className={solid} aria-label={`Approve ${t.title}`} onClick={() => act({ type: 'move', id: t.id, status: 'approved' })}>Approve</button></li>)}</ul> : <div className="mt-3"><Empty>All submitted work is reviewed.</Empty></div>}<a href="#assign" className="mt-3 inline-flex min-h-[44px] items-center font-bold text-[var(--main)] underline underline-offset-4">Assign a new task</a></div>
      </div>
    </div>
  );
}

function Hod({ st }) {
  const d = byId.science; const x = stats(st, d.id); const list = st.tasks.filter((t) => t.dept === d.id); const events = st.events.filter((e) => e.dept === d.id && e.end >= TODAY); const won = st.achievements.filter((a) => a.dept === d.id);
  const most = Math.max(1, ...d.members.map(([n]) => list.filter((t) => t.who === n && isOpen(t)).length));
  return (
    <div className={`${panel} !p-0 overflow-hidden`}>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-slate-200 p-5 md:px-7"><span className="flex items-center gap-3"><DeptIcon id="science" /><b className="text-xl">Science workspace</b></span><dl className="flex flex-wrap gap-x-7 gap-y-1">{[['Members', d.members.length], ['Pending', x.active], ['Overdue', x.overdue], ['Stock items', d.stock], ['Achievements', won.filter((a) => a.status === 'verified').length]].map(([k, v]) => <div key={k} className="flex items-baseline gap-1.5"><dd className="order-first text-xl font-black tabular-nums">{v}</dd><dt className="text-sm text-slate-600">{k}</dt></div>)}</dl></div>
      <div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        <div className="p-5 md:p-7"><H>Who has room for more</H><ul className="mt-3 space-y-4">{d.members.map(([n, r]) => { const c = list.filter((t) => t.who === n && isOpen(t)).length; return <li key={n}><span className="flex justify-between gap-3"><b>{n}</b><span className="text-sm">{c} open</span></span><span className="block text-sm text-slate-600">{r}</span><Bar value={c} max={most} color={d.color} className="mt-1.5" /></li>; })}</ul></div>
        <div className="p-5 md:p-7"><H>Event duties</H>{events.map((e) => <div key={e.id} className="mt-3"><p><b>{e.title}</b>, {day(e.start)}</p><ul>{e.duties.map((q) => <li key={q.duty} className="flex justify-between gap-3 border-t border-slate-200 py-2"><span>{q.duty}</span><span className="text-slate-600">{q.who}</span></li>)}</ul></div>)}</div>
        <div className="p-5 md:p-7"><H>Achievements this session</H><ul className="mt-3 space-y-3">{won.map((a) => <li key={a.id}><b className="block">{a.title}</b><span className="text-sm text-slate-600">{a.position}, {a.level.toLowerCase()} level, {a.status === 'verified' ? 'verified' : 'waiting to be verified'}</span></li>)}</ul><a href="#annual-report" className="mt-3 inline-flex min-h-[44px] items-center font-bold text-[var(--main)] underline underline-offset-4">Build the annual report</a></div>
      </div>
    </div>
  );
}

function Staff({ st, act }) {
  const [duty, setDuty] = useState(0); const mine = st.tasks.filter((t) => t.who === 'Nidhi Rao'); const step = ['Acknowledge', 'Complete'][duty];
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
      <div className={panel}><H>My tasks, Nidhi Rao</H><ul className="mt-1">{mine.map((t) => <TaskRow key={t.id} t={t}>{isOpen(t) && <span className="flex gap-2">{t.status === 'pending' && <button type="button" className={line} aria-label={`Start ${t.title}`} onClick={() => act({ type: 'move', id: t.id, status: 'progress' })}>Start</button>}<button type="button" className={solid} aria-label={`Complete ${t.title}`} onClick={() => act({ type: 'move', id: t.id, status: 'completed' })}><Check size={16} aria-hidden="true" /> Complete</button></span>}</TaskRow>)}</ul></div>
      <div className="space-y-5">
        <div className={panel}><H>My event duty</H><p className="mt-2 font-bold">Judges’ desk, Science exhibition</p><p className="text-sm text-slate-600">21 January, 8:30 am, Assembly hall</p><p className="mt-2 text-sm">Status: <b>{['Assigned', 'Acknowledged', 'Completed'][duty]}</b></p>{step && <button type="button" className={`${solid} mt-3`} onClick={() => setDuty(duty + 1)}>{step} duty</button>}</div>
        <div className={panel}><H>Items issued to me</H><p className="mt-2 font-bold">2 compound microscopes</p><p className="text-sm text-slate-600">From the biology lab, return by 22 January</p></div>
        <a href="#my-actions" className={`${line} w-full`}><Inbox size={17} aria-hidden="true" /> Open My Actions</a>
      </div>
    </div>
  );
}

const roles = [
  ['director', 'Director / Management', 'See the whole institution before the meeting starts', Director, 'This side-by-side table is a demo view. In the ERP, management opens each department’s own dashboard, and the Command Center shows the total number of overdue tasks.'],
  ['principal', 'Principal', 'Delegate, follow and approve from one desk', Principal, 'In the ERP, principals and academic coordinators approve events, send them back or reject them, and verify achievements.'],
  ['hod', 'HOD / In-charge', 'Run the department without a separate register', Hod, 'These records are all in the ERP’s department workspace. The bars that compare workload are drawn for this demo.'],
  ['staff', 'Teacher / Staff', 'Know what is yours, and when it is due', Staff, 'Tasks, duties and issued items appear together under My Work in the ERP and the phone app.'],
];
export function Roles({ st, act, onPick }) {
  const [on, setOn] = useState('principal');
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a role">{roles.map(([k, t]) => <button key={k} type="button" aria-pressed={on === k} onClick={() => { setOn(k); onPick?.(k); }} className={pick(on === k)}>{t}</button>)}</div>
      {roles.map(([k, , lead, View, truth]) => <div key={k} hidden={on !== k} data-role={k}><h3 className="mb-6 mt-8 text-2xl font-black text-slate-950 md:text-3xl">{lead}</h3><div data-nosnippet=""><View st={st} act={act} /></div><div className="mt-6"><Truth>{truth}</Truth></div></div>)}
    </div>
  );
}

/* ---------- My Actions: one inbox on a computer and on a phone ---------- */
const low = (x) => x[0].toLowerCase() + x.slice(1);
const groups = [['all', 'All'], ['approval', 'Approvals'], ['review', 'Reviews'], ['task', 'My Tasks'], ['done', 'Done here']];
const when = (x) => (x.due ? (x.due < TODAY ? `Overdue since ${day(x.due)}` : x.due === TODAY ? 'Due today' : `Due ${day(x.due)}`) : 'No deadline');

export function MyActions({ st, act }) {
  const [who, setWho] = useState('principal'); const [tab, setTab] = useState('all'); const [open, setOpen] = useState('syllabus'); const [phone, setPhone] = useState(null);
  const rows = actionsFor(st, who); const wait = rows.filter((x) => !x.result); const show = tab === 'done' ? rows.filter((x) => x.result) : wait.filter((x) => tab === 'all' || x.group === tab);
  const item = rows.find((x) => x.key === open); const pItem = rows.find((x) => x.key === phone);
  const doIt = (x, a) => act(x.task ? { type: 'move', id: x.task.id, status: 'completed' } : { type: 'inbox', id: x.key, act: { Approve: 'Approved', Reject: 'Rejected', 'Return for correction': 'Returned for correction', 'Mark as completed': 'Completed' }[a], title: x.title });
  const person = (k) => { setWho(k); setTab('all'); setPhone(null); setOpen(k === 'principal' ? 'syllabus' : 'scripts'); };
  const record = (x) => (
    <><p className="text-sm font-bold text-[var(--main)]">{x.source}</p><h4 className="mt-1 text-xl font-black text-slate-950">{x.title}</h4><p className="mt-1 text-slate-600">{x.from}, {low(when(x))}</p>
      <dl className="mt-4">{x.record.map(([k, v]) => <div key={k} className="flex justify-between gap-5 border-t border-slate-200 py-2"><dt className="shrink-0 text-slate-600">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}</dl>
      {x.result ? <p className="mt-4 rounded-xl bg-emerald-50 p-3 font-bold text-emerald-900">{x.result}</p> : <div className="mt-4 flex flex-wrap gap-2">{x.acts.map((a, i) => <button key={a} type="button" onClick={() => doIt(x, a)} className={i ? line : solid}>{i ? <Undo2 size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />}{a}</button>)}</div>}</>
  );
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Whose inbox">{[['principal', 'Principal’s inbox'], ['teacher', 'Teacher’s inbox']].map(([k, t]) => <button key={k} type="button" aria-pressed={who === k} onClick={() => person(k)} className={pick(who === k)}>{t}</button>)}</div>
      <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_310px]" data-nosnippet="">
        <div className="overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl shadow-black/30" data-inbox>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5"><h3 className="text-xl font-black">My Actions</h3><p className="text-slate-700"><b className="tabular-nums" data-wait>{wait.length}</b> waiting, <b className="tabular-nums text-red-700">{wait.filter((x) => x.priority === 'urgent').length}</b> urgent</p></div>
          <div className="flex gap-1 overflow-x-auto border-b border-slate-200 px-3" role="group" aria-label="Filter actions">{groups.map(([k, t]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={`min-h-[46px] shrink-0 border-b-[3px] px-3 text-sm font-bold ${tab === k ? 'border-[var(--main)] text-[var(--main)]' : 'border-transparent text-slate-700 hover:bg-slate-50'}`}>{t}</button>)}</div>
          <div className="grid grid-cols-1 md:min-h-[420px] md:grid-cols-[1.1fr_1fr]">
            <ul className="border-slate-200 md:border-r">{show.map((x) => <li key={x.key} className="border-b border-slate-200"><button type="button" aria-pressed={open === x.key} onClick={() => setOpen(x.key)} className={`w-full p-4 text-left ${open === x.key ? 'bg-[var(--tint)]' : 'hover:bg-slate-50'}`}><span className="flex items-start justify-between gap-3"><b className="leading-snug">{x.title}</b><Priority p={x.priority} /></span><span className="mt-1 block text-sm text-slate-600">{x.source}, {x.result || low(when(x))}</span></button></li>)}{!show.length && <li className="p-6 text-slate-700">{tab === 'done' ? 'Finish something and it is listed here.' : 'Inbox clear.'}</li>}</ul>
            <div className="p-5 md:p-6" aria-live="polite">{item && record(item)}</div>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[300px]" role="group" aria-label="The same inbox in the phone app">
          <div className="overflow-hidden rounded-[2.4rem] border-[9px] border-slate-950 bg-slate-50 text-slate-900 shadow-2xl shadow-black/40 ring-1 ring-white/20">
            <div className="flex min-h-[64px] items-center gap-2 bg-[var(--main)] px-4 pt-3 text-white">{pItem && <button type="button" onClick={() => setPhone(null)} aria-label="Back to the list" className="-ml-2 flex h-11 w-11 items-center justify-center"><ChevronLeft aria-hidden="true" /></button>}<p className="font-black">{pItem ? 'Record' : 'My Actions & Approvals'}</p></div>
            <div className="h-[430px] overflow-y-auto p-3" tabIndex={0} role="region" aria-label="Phone screen">{pItem ? <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">{record(pItem)}</div> : wait.length ? <ul className="space-y-2.5">{wait.map((x) => <li key={x.key} className="rounded-2xl bg-white p-3.5 ring-1 ring-slate-200"><p className="font-bold leading-snug">{x.title}</p><p className="mt-1 flex justify-between gap-2 text-sm text-slate-600"><span>{when(x)}</span><Priority p={x.priority} /></p>{x.app ? <button type="button" onClick={() => setPhone(x.key)} aria-label={`Open ${x.title} on the phone`} className="mt-1 inline-flex min-h-[40px] items-center gap-1 text-sm font-bold text-[var(--main)]">Open <ArrowUpRight size={15} aria-hidden="true" /></button> : <p className="mt-1.5 text-sm text-slate-600">Open this one on the web</p>}</li>)}</ul> : <p className="pt-20 text-center font-bold">Inbox clear</p>}</div>
          </div>
        </div>
      </div>
      <div className="mt-8"><Truth dark>In the ERP, My Actions lists what is waiting and opens the original record, where you approve or complete it. It collects department tasks, leave requests, syllabus plans, documents, parent consents, assessment reviews and more, according to your role. Finished work leaves the list; “Done here” is only for this demo.</Truth></div>
    </div>
  );
}

/* ---------- Three phones: head, HOD, staff ---------- */
export function Phones({ st, act }) {
  const d = byId.science; const list = st.tasks.filter((t) => t.dept === d.id); const mine = list.filter((t) => t.who === 'Nidhi Rao' && isOpen(t)); const latest = st.tasks.find((t) => t.who === 'Nidhi Rao' && isOpen(t));
  const frame = (title, sub, body) => <div className="mx-auto w-full max-w-[290px]"><div className="overflow-hidden rounded-[2.4rem] border-[9px] border-slate-950 bg-slate-50 text-slate-900 shadow-xl shadow-slate-900/25"><p className="min-h-[56px] bg-[var(--ink)] px-4 pb-3 pt-5 font-black text-white">{sub}</p><div className="h-[370px] overflow-y-auto p-3" tabIndex={0} role="region" aria-label={`${title}: phone screen`}>{body}</div></div><h3 className="mt-4 text-center text-xl font-black text-slate-950">{title}</h3></div>;
  const card = 'rounded-2xl bg-white p-3.5 ring-1 ring-slate-200';
  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6" data-nosnippet="">
      {frame('Staff get the task', 'Department Management', <div className="space-y-3">{latest && <div className={`${card} !bg-[var(--main)] text-white`}><p className="text-sm">EduBridge, now</p><p className="font-black">New Task Assigned</p><p className="text-sm">{latest.title}, due {day(latest.due)}</p></div>}<p className="font-black">My Work</p>{mine.map((t) => <div key={t.id} className={card}><p className="font-bold leading-snug">{t.title}</p><p className="text-sm text-slate-600">Due {day(t.due)}, {t.status === 'pending' ? 'pending' : 'in progress'}</p><div className="mt-2 flex gap-2">{t.status === 'pending' && <button type="button" className={line} aria-label={`Start ${t.title} on the phone`} onClick={() => act({ type: 'move', id: t.id, status: 'progress' })}>Start</button>}<button type="button" className={solid} aria-label={`Complete ${t.title} on the phone`} onClick={() => act({ type: 'move', id: t.id, status: 'completed' })}>Complete</button></div></div>)}{!mine.length && <p className={card}>No open task.</p>}</div>)}
      {frame('HODs follow the team', 'Science', <div className="space-y-2.5"><p className={`${card} flex justify-between`}><span>Pending tasks</span><b>{stats(st, d.id).active}</b></p><p className={`${card} flex justify-between`}><span>Overdue</span><b className="text-red-700">{stats(st, d.id).overdue}</b></p>{list.filter(isOpen).map((t) => <div key={t.id} className={card}><p className="font-bold leading-snug">{t.title}</p><p className="text-sm text-slate-600">{t.who}</p><Status t={t} /></div>)}</div>)}
      {frame('Principals clear approvals', 'My Actions & Approvals', <div className="space-y-2.5">{actionsFor(st, 'principal').map((x) => <div key={x.key} className={card}><p className="font-bold leading-snug">{x.title}</p><p className="text-sm text-slate-600">{x.source}</p><p className={`text-sm font-bold ${x.result ? 'text-emerald-800' : 'text-[#8a4b00]'}`}>{x.result || when(x)}</p></div>)}</div>)}
    </div>
  );
}
