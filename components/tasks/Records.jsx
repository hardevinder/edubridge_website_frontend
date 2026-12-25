import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { ArrowRight, Download, Printer, Trophy } from 'lucide-react';
import { SESSION, TODAY, compare, departments, duties, institutions, months } from '../../data/departmentTasks';
import { addDays, byId, day, isOpen, onTime, report, stats, trend } from './store';
import { Bar, DeptIcon, Truth, field, line, panel, pick, solid } from './ui';
import s from '../../styles/Tasks.module.css';

const DeptSelect = ({ value, onChange, all, className = '', name = 'Department' }) => <label className={`block font-bold text-slate-950 ${className}`}>{name}<select value={value} onChange={(e) => onChange(e.target.value)} className={field}>{all && <option value="">All departments</option>}{departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label>;

/* ---------- Before and after ---------- */
export function Compare() {
  const [on, setOn] = useState(false);
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Compare">{[[false, 'Traditional management'], [true, 'With EduBridge ERP']].map(([k, t]) => <button key={t} type="button" aria-pressed={on === k} onClick={() => setOn(k)} className={pick(on === k)}>{t}</button>)}</div>
      <ul className={`mt-10 grid grid-cols-1 md:grid-cols-2 ${on ? 'gap-x-14' : `${s.loose} gap-3 md:gap-x-6 md:gap-y-5`}`} aria-live="polite">{compare.map(([a, b], i) => <li key={a} className={`${s.scrap} ${on ? 'border-t border-slate-400 py-5' : `w-fit max-w-full px-5 py-4 ${['rounded-3xl rounded-bl-none bg-white', 'rounded-3xl rounded-bl-none bg-[#d9f7cf]', 'rounded bg-[#fff3c4]', 'rounded-3xl rounded-bl-none bg-white', 'rounded-3xl rounded-bl-none bg-[#d9f7cf]', 'rounded bg-[#fff3c4]'][i]} shadow-md`} text-lg md:text-2xl`}><span hidden={on} className="text-slate-900">{a}</span><span hidden={!on} className="font-black text-slate-950">{b}</span></li>)}</ul>
      {!on && <button type="button" onClick={() => setOn(true)} className={`${solid} mt-10`}>Put it in order <ArrowRight size={16} aria-hidden="true" /></button>}
    </div>
  );
}

/* ---------- School / College ---------- */
export function Institutions() {
  const [on, setOn] = useState('school');
  return (
    <div>
      <div className="flex gap-2" role="group" aria-label="Choose your institution">{Object.entries(institutions).map(([k, x]) => <button key={k} type="button" aria-pressed={on === k} onClick={() => setOn(k)} className={pick(on === k)}>{x.label}</button>)}</div>
      {Object.entries(institutions).map(([k, x]) => <div key={k} hidden={on !== k}><p className="mt-7 max-w-2xl text-xl font-bold text-slate-950">{x.lead}</p><dl className="mt-6 grid gap-x-12 md:grid-cols-2">{x.items.map(([t, text, href]) => <div key={t} className="border-t border-slate-300 py-4"><dt className="text-lg font-black text-slate-950">{t}</dt><dd className="leading-7 text-slate-700">{text}.{href && <> <Link href={href} className="font-bold text-[var(--main)] underline underline-offset-4">See the module<span className="sr-only"> for {t}</span></Link></>}</dd></div>)}</dl></div>)}
    </div>
  );
}

/* ---------- Duty slip ---------- */
export function Duties() {
  const [id, setId] = useState('event'); const [state, setState] = useState({}); const d = duties.find((x) => x.id === id); const n = state[id] || 0;
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_430px] lg:gap-16" data-nosnippet="">
      <ul>{duties.map((x) => <li key={x.id} className="border-t border-slate-300 last:border-b"><button type="button" aria-pressed={id === x.id} onClick={() => setId(x.id)} className={`flex min-h-[56px] w-full flex-wrap items-baseline justify-between gap-x-4 px-3 py-3 text-left ${id === x.id ? 'bg-[var(--main)] text-white' : 'hover:bg-white'}`}><b className="text-lg">{x.title}</b><span className="text-sm">{x.who}, {['assigned', 'acknowledged', 'completed'][state[x.id] || 0]}</span></button></li>)}</ul>
      <div className={`${s.paper} ${s.slip} px-9 py-8`} aria-live="polite" data-slip>
        <p className="border-b-2 border-slate-950 pb-2 text-2xl font-black">{d.title}</p>
        <dl className="mt-3">{[['Given to', d.who], ['Given by', d.by], ['When', d.at], ['Where', d.place]].map(([k, v]) => <div key={k} className="flex justify-between gap-5 border-b border-slate-200 py-2"><dt className="text-slate-600">{k}</dt><dd className="text-right font-bold">{v}</dd></div>)}</dl>
        <p className="mt-4 min-h-[5.25rem] leading-7">{d.text}</p>
        <p className="mt-2 text-sm text-slate-700">In the ERP: {d.href ? <Link href={d.href} className="font-bold underline underline-offset-4">{d.via}</Link> : <b>{d.via}</b>}</p>
        <div className="mt-5 flex min-h-[46px] items-center justify-between gap-3"><span className="font-black text-[var(--main)]">{['Assigned', 'Acknowledged', 'Completed'][n]}</span>{n < 2 ? <button type="button" className={solid} onClick={() => setState({ ...state, [id]: n + 1 })}>{n ? 'Mark completed' : 'Acknowledge'}</button> : <button type="button" className={line} onClick={() => setState({ ...state, [id]: 0 })}>Start again</button>}</div>
      </div>
    </div>
  );
}

/* ---------- Calendar and achievements ---------- */
const JAN = Array.from({ length: 35 }, (_, i) => addDays('2026-12-28', i));
export function Calendar({ st, act }) {
  const [dept, setDept] = useState(''); const [id, setId] = useState(1);
  const list = st.events.filter((e) => !dept || e.dept === dept).sort((a, b) => a.start.localeCompare(b.start)); const ahead = list.filter((e) => e.end >= TODAY); const won = st.achievements.filter((a) => (!dept || a.dept === dept) && a.status === 'verified').sort((a, b) => b.date.localeCompare(a.date));
  const e = list.find((x) => x.id === id) || ahead[0] || list[0];
  const change = (k) => { setDept(k); setId((st.events.filter((x) => !k || x.dept === k).sort((a, b) => a.start.localeCompare(b.start)).find((x) => x.end >= TODAY) || {}).id); };
  return (
    <div>
      <DeptSelect all value={dept} onChange={change} className="sm:w-72" name="Whose calendar?" />
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.45fr_1fr]" data-nosnippet="">
        <div className={`${panel} !p-3 md:!p-5`}>
          <h3 className="px-1 text-xl font-black">January 2027</h3>
          <div className="mt-3 grid grid-cols-7 text-center text-sm font-bold text-slate-600" aria-hidden="true">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((x) => <span key={x}>{x}</span>)}</div>
          <ol className="mt-2 grid grid-cols-7 gap-1">{JAN.map((k) => { const on = ahead.filter((x) => x.start <= k && x.end >= k); const inside = k.slice(0, 7) === '2027-01'; return <li key={k} className={`flex min-h-[62px] min-w-0 flex-col gap-1 rounded-lg p-1 md:min-h-[84px] ${k === TODAY ? 'bg-[var(--tint)] ring-2 ring-[var(--main)]' : inside ? 'bg-slate-50' : ''}`}><span className={`text-sm tabular-nums ${inside ? 'text-slate-800' : 'text-slate-500'}`}>{Number(k.slice(8))}<span className="sr-only"> {day(k)}</span></span>{on.map((x) => <button key={x.id} type="button" onClick={() => setId(x.id)} aria-pressed={e?.id === x.id} aria-label={`${x.title}, ${day(k)}`} className={`block min-h-[24px] w-full truncate rounded px-1 text-left text-xs font-bold leading-6 text-white ${e?.id === x.id ? 'ring-2 ring-slate-950 ring-offset-1' : ''}`} style={{ background: byId[x.dept].color }}><span className="hidden md:inline">{x.title}</span></button>)}</li>; })}</ol>
          <p className="mt-3 px-1 text-sm text-slate-600">Later: {ahead.filter((x) => x.start > '2027-01-31').map((x) => `${x.title}, ${day(x.start)}`).join('; ') || 'nothing planned after January'}.</p>
        </div>
        <div className={`${panel} self-start`} aria-live="polite" data-event>{e ? <><div className="flex items-center gap-3"><DeptIcon id={e.dept} /><span className="font-bold text-slate-700">{byId[e.dept].name}, {e.type.toLowerCase()}</span></div><h3 className="mt-3 text-2xl font-black">{e.title}</h3><p className="mt-1 text-slate-700">{day(e.start)}{e.end !== e.start ? ` to ${day(e.end)}` : ''}, {e.venue}</p>
          <p className={`mt-3 font-bold ${e.status === 'submitted' || e.status === 'changes' ? 'text-[#8a4b00]' : 'text-emerald-800'}`}>{{ submitted: 'Waiting for approval', changes: 'Sent back for changes', approved: 'Approved, in the academic calendar', completed: 'Completed' }[e.status]}</p>{e.remark && <p className="text-sm">{e.remark}</p>}{e.result && <p className="mt-2 leading-7">{e.result}</p>}
          {e.students > 0 && <p className="mt-2">{e.students} students taking part</p>}{e.duties.length > 0 && <ul className="mt-3">{e.duties.map((q) => <li key={q.duty} className="flex justify-between gap-4 border-t border-slate-200 py-2"><span>{q.duty}</span><b>{q.who}</b></li>)}</ul>}
          {e.status === 'submitted' && <div className="mt-4 flex flex-wrap gap-2"><button type="button" className={solid} onClick={() => act({ type: 'event', id: e.id, status: 'approved' })}>Approve event</button><button type="button" className={line} onClick={() => act({ type: 'event', id: e.id, status: 'changes', remark: 'Please confirm the staff on duty.' })}>Send back</button></div>}</> : <p>No event is planned for this department.</p>}</div>
      </div>
      <h3 className="mt-14 text-2xl font-black text-slate-950 md:text-3xl">Achievements recorded this session</h3>
      {won.length ? <ol data-nosnippet="" className="mt-6 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{won.map((a) => <li key={a.id} className="border-l-4 py-3 pl-5" style={{ borderColor: byId[a.dept].color }}><p className="text-sm text-slate-600">{day(a.date, true)}</p><p className="flex items-center gap-2 text-lg font-black text-slate-950"><Trophy size={18} aria-hidden="true" className="shrink-0" style={{ color: byId[a.dept].color }} />{a.position}</p><p className="font-bold">{a.title}</p><p className="text-sm text-slate-700">{a.who}. {a.level} level, {byId[a.dept].name}</p></li>)}</ol> : <p className="mt-4 text-lg text-slate-700">No verified achievement yet for this department.</p>}
    </div>
  );
}

/* ---------- Annual report on paper ---------- */
function Paper({ st, dept }) {
  const d = byId[dept]; const r = report(st, dept); const shops = r.events.filter((e) => ['Workshop', 'Training'].includes(e.type)); const other = r.events.filter((e) => !shops.includes(e)); const kind = (k) => r.achievements.filter((a) => a.kind === k);
  const H = ({ children }) => <h4 className="mt-8 border-b border-slate-300 pb-1 text-xl font-black">{children}</h4>;
  const Events = ({ list }) => <ul>{list.map((e) => <li key={e.id} className="py-3"><b>{e.title}</b><span className="block text-sm text-slate-700">{day(e.start, true)}, {e.venue}{e.students ? `, ${e.students} students` : ''}</span>{e.result && <span className="block">Result: {e.result}</span>}</li>)}</ul>;
  const Wins = ({ list }) => <ul>{list.map((a) => <li key={a.id} className="py-3"><b>{a.title}</b><span className="block text-sm text-slate-700">{a.position}, {a.level.toLowerCase()} level, {day(a.date, true)}, {a.who}</span></li>)}</ul>;
  return (
    <article className={`${s.paper} mx-auto w-full max-w-[794px] px-6 py-10 md:px-14 md:py-16`}>
      <div className="border-l-[10px] pl-5" style={{ borderColor: d.color }}><p className="text-lg">Sample school, annual report</p><h3 className="text-[1.7rem] font-black leading-tight tracking-tight sm:text-4xl md:text-5xl">{d.name}</h3><p className="mt-1 text-lg">Session {SESSION}. Generated on {day(TODAY, true)}.</p></div>
      <p className="mt-7 text-lg leading-8">{d.intro}</p>
      <dl className="mt-6 grid grid-cols-2 gap-y-4 border-y border-slate-300 py-4 sm:grid-cols-5">{[['Events', r.events.length], ['Achievements', r.achievements.length], ['Student participations', r.students], ['Teacher duties', r.duties], ['Inventory items', d.stock]].map(([k, v]) => <div key={k} className="pr-2"><dd className="text-3xl font-black tabular-nums">{v}</dd><dt className="text-sm leading-5 text-slate-700">{k}</dt></div>)}</dl>
      <H>Events conducted and planned</H>{other.length ? <Events list={other} /> : <p className="py-3">No approved event recorded.</p>}
      {shops.length > 0 && <><H>Workshops and seminars</H><Events list={shops} /></>}
      <H>Student achievements</H>{kind('student').length ? <Wins list={kind('student')} /> : <p className="py-3">No verified achievement recorded.</p>}
      {kind('faculty').length > 0 && <><H>Faculty achievements</H><Wins list={kind('faculty')} /></>}
      <div className="mt-9 border-2 border-dashed border-slate-400 p-5"><p className="font-bold text-slate-700">Shown in this demo only. The ERP keeps these records but does not print them in the report yet. It also prints one list of events and one of achievements, without separate workshop and faculty headings.</p>
        <div className="mt-3 grid grid-cols-1 gap-6 sm:grid-cols-2"><div><h4 className="font-black">Department members</h4><ul className="mt-1">{d.members.map(([n, x]) => <li key={n}>{n}, {x.toLowerCase()}</li>)}</ul></div><div><h4 className="font-black">Completed responsibilities</h4>{r.done.length ? <ul className="mt-1">{r.done.map((t) => <li key={t.id}>{t.title}</li>)}</ul> : <p className="mt-1">None in January yet.</p>}</div></div></div>
      <p className="mt-8 text-sm text-slate-600">Sample made with fictional records. EduBridge ERP, www.edubridgeerp.in</p>
    </article>
  );
}

export function AnnualReport({ st, onPrint }) {
  const [dept, setDept] = useState('science'); const [job, setJob] = useState(false); const r = report(st, dept); const d = byId[dept];
  const wait = st.events.filter((e) => e.dept === dept && e.status === 'submitted').length + st.achievements.filter((a) => a.dept === dept && a.status === 'submitted').length;
  useEffect(() => {
    if (!job) return undefined;
    const title = document.title; document.title = `${d.name} annual report sample`; const done = () => setJob(false); window.addEventListener('afterprint', done); const t = setTimeout(() => window.print(), 80);
    return () => { clearTimeout(t); document.title = title; window.removeEventListener('afterprint', done); };
  }, [job, d.name]);
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[330px_minmax(0,1fr)] lg:gap-14">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <DeptSelect value={dept} onChange={setDept} name="Build the report for" />
        <p className="mt-5 text-lg leading-8 text-slate-800">{r.events.length} events, {r.achievements.length} achievements and {r.duties} staff duties were recorded during the session. The report picks them up as they are.</p>
        {wait > 0 && <p className="mt-3 leading-7 text-slate-700">{wait} {wait === 1 ? 'record is' : 'records are'} still waiting for approval, so {wait === 1 ? 'it is' : 'they are'} left out. Approve {wait === 1 ? 'it' : 'them'} in <a href="#roles" className="font-bold text-[var(--main)] underline underline-offset-4">the principal’s view</a> and look again.</p>}
        <div className="mt-6 flex flex-col gap-2"><button type="button" onClick={() => { onPrint?.(dept); setJob(true); }} className={solid}><Printer size={17} aria-hidden="true" /> Print or save as PDF</button><a href="/downloads/department-annual-report-sample.pdf" download className={line}><Download size={17} aria-hidden="true" /> Download sample PDF</a></div>
      </div>
      <div className="relative" role="region" aria-label={`Annual report preview, ${d.name}`} data-report data-nosnippet=""><Paper st={st} dept={dept} /></div>
      {job && createPortal(<div data-print className={s.print}><style>{'@media print{@page{size:A4;margin:12mm}body>*:not([data-print]){display:none!important}html,body{padding:0!important;background:#fff!important}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}}'}</style><Paper st={st} dept={dept} /></div>, document.body)}
    </div>
  );
}

/* ---------- Analytics ---------- */
export function Analytics({ st }) {
  const [dept, setDept] = useState(''); const [table, setTable] = useState(false);
  const t = trend(st, dept); const o = onTime(st, dept); const x = stats(st, dept); const top = Math.max(...t.map(([a, b]) => a + b)); const shown = dept ? [byId[dept]] : departments;
  const rows = departments.map((d) => ({ d, x: stats(st, d.id) })).sort((a, b) => b.x.active - a.x.active); const most = Math.max(...rows.map((r) => r.x.active));
  const load = shown.flatMap((d) => d.members.map(([n]) => [n, d, st.tasks.filter((k) => k.who === n && isOpen(k)).length])).sort((a, b) => b[2] - a[2]).slice(0, 6);
  const events = (k) => st.events.filter((e) => (!dept || e.dept === dept) && ['approved', 'completed'].includes(e.status) && e.start.slice(5, 7) === k).length; const mm = ['08', '09', '10', '11', '12', '01']; const ev = mm.map(events); const evTop = Math.max(1, ...ev);
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4"><DeptSelect all value={dept} onChange={setDept} className="w-full sm:w-72" name="Show figures for" /><button type="button" aria-pressed={table} onClick={() => setTable(!table)} className={line}>{table ? 'Show charts' : 'Show as table'}</button></div>
      {table ? <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Analytics table"><table className="w-full min-w-[640px] text-left"><thead><tr className="border-b-2 border-slate-950">{['Department', 'Open', 'Overdue', 'To approve', 'Completed on time', 'Completed late', 'Events ahead'].map((h) => <th key={h} className="py-2 pr-4 text-sm">{h}</th>)}</tr></thead><tbody>{shown.map((d) => { const a = stats(st, d.id); const b = onTime(st, d.id); return <tr key={d.id} className="border-b border-slate-300 tabular-nums"><th className="py-2.5 pr-4">{d.name}</th><td>{a.active}</td><td>{a.overdue}</td><td>{a.approvals}</td><td>{b.ok}</td><td>{b.late}</td><td>{a.upcoming}</td></tr>; })}</tbody></table></div> : (
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-6">
          <figure className={`${panel} lg:col-span-4`}><figcaption className="text-lg font-black">Tasks completed each month</figcaption><ul className="mt-2 flex gap-5 text-sm">{[['On time', '#2b46c8'], ['Late', '#d98a00']].map(([k, c]) => <li key={k} className="flex items-center gap-2"><span aria-hidden="true" className="h-3 w-3 rounded" style={{ background: c }} />{k}</li>)}</ul>
            <ol className="mt-4 flex h-52 items-end gap-3 border-b border-slate-300 md:gap-6">{t.map(([a, b], i) => <li key={months[i]} title={`${months[i]}: ${a} on time, ${b} late`} className="flex h-full flex-1 flex-col justify-end text-center"><span className="text-sm font-bold tabular-nums">{a + b}<span className="sr-only"> in {months[i]}: {a} on time, {b} late</span></span><span aria-hidden="true" className={`${s.bar} mt-1 block w-full rounded-t`} style={{ height: `${(b / top) * 82}%`, background: '#d98a00' }} /><span aria-hidden="true" className={`${s.bar} mt-[2px] block w-full`} style={{ height: `${(a / top) * 82}%`, background: '#2b46c8' }} /></li>)}</ol><div className="mt-1.5 flex gap-3 text-center text-sm text-slate-600 md:gap-6" aria-hidden="true">{months.map((m) => <span key={m} className="flex-1">{m}</span>)}</div></figure>
          <div className={`${panel} flex flex-col justify-between lg:col-span-2`}><div><h3 className="text-lg font-black">Completed on time</h3><p className="mt-2 text-6xl font-black tabular-nums text-slate-950" data-ontime>{o.rate}%</p><Bar value={o.rate} max={100} className="mt-3 !h-4" /><p className="mt-2 text-slate-700">{o.ok} of {o.ok + o.late} tasks this session</p></div><dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 pt-4">{[['Overdue now', x.overdue], ['To approve', x.approvals], ['Events ahead', x.upcoming], ['Achievements', st.achievements.filter((a) => (!dept || a.dept === dept) && a.status === 'verified').length]].map(([k, v]) => <div key={k}><dt className="text-sm text-slate-600">{k}</dt><dd className={`text-2xl font-black tabular-nums ${k === 'Overdue now' && v ? 'text-red-700' : ''}`}>{v}</dd></div>)}</dl></div>
          <div className={`${panel} lg:col-span-3`}><h3 className="text-lg font-black">Open responsibilities by department</h3><ul className="mt-4 space-y-2">{rows.map(({ d, x: a }) => <li key={d.id} className={`grid grid-cols-[7.5rem_1fr_auto] items-center gap-3 text-sm sm:grid-cols-[9.5rem_1fr_auto] ${dept && dept !== d.id ? 'opacity-60' : ''}`}><span className="truncate font-semibold">{d.name}</span><Bar value={a.active} max={most} color={dept === d.id ? d.color : 'var(--main)'} /><span className="w-14 text-right tabular-nums sm:w-20">{a.active}{a.overdue > 0 && <b className="text-red-700">, {a.overdue} late</b>}</span></li>)}</ul></div>
          <div className={`${panel} lg:col-span-3`}><h3 className="text-lg font-black">Who may need help</h3><p className="mt-1 text-slate-700">People with the most open tasks, so work can be shared.</p><ul className="mt-4 space-y-3">{load.map(([n, d, c]) => <li key={n} className="grid grid-cols-[7.5rem_1fr_auto] items-center gap-3 text-sm sm:grid-cols-[9.5rem_1fr_auto]"><span><b className="block truncate">{n}</b><span className="text-slate-600">{d.name}</span></span><Bar value={c} max={Math.max(1, load[0][2])} /><span className="tabular-nums">{c} open</span></li>)}</ul>
            <h3 className="mt-8 text-lg font-black">Department events by month</h3><ol className="mt-3 grid grid-cols-6 gap-2 text-center">{ev.map((n, i) => <li key={mm[i]} className="flex flex-col items-center gap-1"><span className="flex h-10 items-center" aria-hidden="true"><span className="rounded-full bg-[var(--main)]" style={{ width: 8 + (n / evTop) * 28, height: 8 + (n / evTop) * 28, opacity: n ? 1 : 0.25 }} /></span><b className="tabular-nums">{n}</b><span className="text-sm text-slate-600">{months[i]}</span></li>)}</ol></div>
        </div>)}
    </div>
  );
}
