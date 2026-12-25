import { TODAY, departments } from '../../data/departmentTasks';
import { addDays, byId, day, isOpen, rate, stats } from './store';
import { Bar, DeptIcon, TaskRow } from './ui';
import s from '../../styles/Tasks.module.css';

const parts = [['pending', 'To do', '#94a3b8'], ['progress', 'In progress', '#2b46c8'], ['review', 'Awaiting review', '#d98a00'], ['completed', 'Completed', '#0b7a5b']];

function DeptPanel({ st }) {
  const d = byId[st.dept]; const x = stats(st, d.id); const list = st.tasks.filter((t) => t.dept === d.id);
  const events = st.events.filter((e) => e.dept === d.id && e.end >= TODAY).sort((a, b) => a.start.localeCompare(b.start));
  const days = Array.from({ length: 12 }, (_, i) => addDays(TODAY, i)); const load = days.map((k) => list.filter((t) => isOpen(t) && t.due === k).length); const top = Math.max(2, ...load);
  return (
    <div className="overflow-hidden rounded-3xl bg-white text-slate-900" id="dept-panel">
      <div className="flex flex-wrap items-center gap-4 p-5 text-white md:px-7" style={{ background: d.color }}><div className="min-w-0 flex-[1_1_11rem]"><h3 className="text-2xl font-black md:text-3xl">{d.name}</h3><p className="mt-1">{d.head}, head of department</p></div><p className="font-bold sm:text-right"><span className="text-4xl font-black tabular-nums">{rate(x)}%</span><br />of tasks completed</p></div>
      <div className="p-5 md:p-7">
        <div className="flex h-5 gap-[2px] overflow-hidden rounded-lg" aria-hidden="true">{parts.map(([k, , c]) => x[k] > 0 && <span key={k} className={s.bar} style={{ width: `${(x[k] / x.total) * 100}%`, background: c }} />)}</div>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">{parts.map(([k, t, c]) => <li key={k} className="flex items-center gap-2"><span aria-hidden="true" className="h-3 w-3 rounded" style={{ background: c }} />{t} <b className="tabular-nums">{x[k]}</b></li>)}{x.overdue > 0 && <li className="font-bold text-red-700">{x.overdue} overdue</li>}</ul>
        <div className="mt-7 grid grid-cols-1 gap-8 xl:grid-cols-[1.35fr_1fr]">
          <div><h4 className="text-lg font-black">Tasks</h4><ul className="mt-1">{list.map((t) => <TaskRow key={t.id} t={t} fresh={st.fresh === t.id ? s.fresh : ''} />)}</ul></div>
          <div className="space-y-7">
            <div><h4 className="text-lg font-black">Team and responsibilities</h4><ul className="mt-2">{d.members.map(([n, r]) => { const open = list.filter((t) => t.who === n && isOpen(t)).length; return <li key={n} className="flex justify-between gap-4 border-t border-slate-200 py-2.5 first:border-0"><span><b className="block">{n}</b><span className="text-sm text-slate-600">{r}</span></span><span className="shrink-0 text-sm tabular-nums text-slate-700">{open} open</span></li>; })}</ul></div>
            <div><h4 className="text-lg font-black">Upcoming activities</h4>{events.length ? <ul className="mt-2">{events.map((e) => <li key={e.id} className="border-t border-slate-200 py-2.5 first:border-0"><b>{e.title}</b><span className="block text-sm text-slate-600">{day(e.start)}, {e.venue}{e.status === 'submitted' ? ', waiting for approval' : ''}</span></li>)}</ul> : <p className="mt-2 text-slate-600">No event planned.</p>}</div>
            <div><h4 className="text-lg font-black">Due in the next 12 days</h4><div className="mt-3 flex h-20 items-end gap-[3px] border-b border-slate-300" role="img" aria-label={`Open tasks due by day: ${days.map((k, i) => [k, load[i]]).filter(([, n]) => n).map(([k, n]) => `${day(k)}, ${n}`).join('; ') || 'none'}`}>{load.map((n, i) => <span key={days[i]} title={`${day(days[i])}: ${n}`} className="flex h-full flex-1 items-end"><span className={`${s.bar} w-full rounded-t`} style={{ height: `${(n / top) * 100}%`, background: d.color }} /></span>)}</div><div className="mt-1 flex justify-between text-xs text-slate-600" aria-hidden="true"><span>{day(days[0])}</span><span>{day(days[11])}</span></div></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Command({ st, act }) {
  const x = stats(st); const choose = (id) => act({ type: 'dept', id });
  return (
    <div data-nosnippet="">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/20 sm:grid-cols-4 lg:grid-cols-7" data-figures>{[['Departments', departments.length], ['Active tasks', x.active], ['In progress', x.progress], ['Completed', x.completed], ['Overdue', x.overdue], ['Pending approvals', x.approvals], ['Upcoming events', x.upcoming]].map(([k, v], i) => <div key={k} className={`bg-[#17245a] px-4 py-4 md:px-5 ${i === 0 ? 'col-span-2 sm:col-span-1' : ''}`}><dt className="text-sm text-white/80">{k}</dt><dd className={`text-4xl font-black tabular-nums ${k === 'Overdue' ? 'text-[#ffb4a8]' : ''}`}>{v}</dd></div>)}</dl>
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[290px_minmax(0,1fr)]">
        <label className="block font-bold lg:hidden">Department<select value={st.dept} onChange={(e) => choose(e.target.value)} className="mt-1.5 min-h-[48px] w-full rounded-xl border-0 bg-white px-3 text-base font-semibold text-slate-950">{departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
        <div className="hidden flex-col gap-1 lg:flex" role="group" aria-label="Choose a department">{departments.map((d) => { const y = stats(st, d.id); const on = d.id === st.dept; return <button key={d.id} type="button" aria-pressed={on} aria-label={`${d.name}: ${y.completed} of ${y.total} tasks completed${y.overdue ? `, ${y.overdue} overdue` : ''}`} onClick={() => choose(d.id)} className={`flex min-h-[50px] items-center gap-3 rounded-xl px-2.5 py-1.5 text-left ${on ? 'bg-white text-slate-950' : 'text-white hover:bg-white/10'}`}><DeptIcon id={d.id} size={32} /><span className="min-w-0 flex-1"><span className="flex justify-between gap-2 text-sm font-bold"><span className="truncate">{d.name}</span>{y.overdue > 0 && <span className={on ? 'text-red-700' : 'text-[#ffb4a8]'}>{y.overdue} late</span>}</span><Bar value={y.completed} max={y.total} color={on ? 'var(--main)' : 'var(--mark)'} className={`mt-1 !h-1.5 ${on ? '' : '!bg-white/20'}`} /></span></button>; })}</div>
        <DeptPanel st={st} />
      </div>
    </div>
  );
}
