import { useState } from 'react';
import { ArrowRight, RotateCcw, Send, Undo2 } from 'lucide-react';
import { TODAY, departments } from '../../data/departmentTasks';
import { addDays, byId, cap, columnOf, columns, day, isLate, next, priorities, statusText } from './store';
import { DeptIcon, Priority, TaskRow, Truth, field, line, pick, solid } from './ui';
import s from '../../styles/Tasks.module.css';

const ideas = ['Prepare monthly syllabus completion report', 'Collect parent feedback forms', 'Check fire extinguishers'];

export function Assign({ st, act, onAssign }) {
  const blank = { dept: 'science', who: 'Nidhi Rao', title: '', note: '', priority: 'normal', due: addDays(TODAY, 3) };
  const [f, setF] = useState(blank); const [error, setError] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const d = byId[f.dept]; const list = st.tasks.filter((t) => t.dept === st.dept);
  const submit = (e) => {
    e.preventDefault();
    if (!f.title.trim()) { setError('Write what needs to be done.'); document.getElementById('task-title').focus(); return; }
    act({ type: 'assign', task: { ...f, title: f.title.trim(), note: f.note.trim() } }); onAssign?.(); setError(''); setF({ ...f, title: '', note: '' });
  };
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12" data-nosnippet="">
      <form onSubmit={submit} noValidate className="grid grid-cols-1 gap-4 rounded-3xl bg-[var(--tint)] p-5 font-bold text-slate-950 sm:grid-cols-2 md:p-7" aria-label="Assign a demo task">
        <label>Department<select value={f.dept} onChange={(e) => setF({ ...f, dept: e.target.value, who: byId[e.target.value].members[1][0] })} className={field}>{departments.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
        <label>Staff member<select value={f.who} onChange={set('who')} className={field}>{d.members.map(([n]) => <option key={n}>{n}</option>)}</select></label>
        <div className="sm:col-span-2"><label htmlFor="task-title">Task title</label><input id="task-title" value={f.title} onChange={set('title')} maxLength={80} autoComplete="off" aria-invalid={Boolean(error)} aria-describedby={error ? 'task-error' : undefined} className={field} />{error && <p id="task-error" className="mt-1.5 text-sm text-red-700">{error}</p>}
          <div className="mt-2 flex flex-wrap gap-2">{ideas.map((x) => <button key={x} type="button" onClick={() => { setF({ ...f, title: x }); setError(''); }} className="min-h-[36px] rounded-full bg-white px-3 py-1.5 text-left text-sm font-semibold text-slate-800 ring-1 ring-inset ring-slate-300 hover:bg-slate-50">{x}</button>)}</div></div>
        <label className="sm:col-span-2">Instructions<textarea value={f.note} onChange={set('note')} rows={2} maxLength={200} className={field} /></label>
        <label>Priority<select value={f.priority} onChange={set('priority')} className={field}>{priorities.map((p) => <option key={p} value={p}>{cap(p)}</option>)}</select></label>
        <label>Deadline<input type="date" value={f.due} min={TODAY} onChange={(e) => e.target.value && setF({ ...f, due: e.target.value })} className={field} /></label>
        <button type="submit" className={`${solid} sm:col-span-2 !min-h-[50px] !text-base`}><Send size={18} aria-hidden="true" /> Assign task</button>
      </form>
      <div>
        <div className="flex items-center gap-3"><DeptIcon id={st.dept} /><h3 className="text-2xl font-black text-slate-950">{byId[st.dept].name} workspace</h3></div>
        <ul className="mt-4 max-h-[430px] overflow-y-auto pr-1" tabIndex={0} aria-label={`Tasks in ${byId[st.dept].name}`}>{list.map((t) => <TaskRow key={t.id} t={t} fresh={t.id === st.fresh ? s.fresh : ''}><button type="button" onClick={() => act({ type: 'move', id: t.id, status: next[t.status][0] })} className={`${line} !min-h-[40px]`} aria-label={`${next[t.status][1]}: ${t.title}`}>{next[t.status][1]}</button></TaskRow>)}</ul>
      </div>
    </div>
  );
}

function Card({ t, act, fresh }) {
  const [back, setBack] = useState(false); const [why, setWhy] = useState('');
  const [to, label] = next[t.status];
  return (
    <li draggable onDragStart={(e) => { e.dataTransfer.setData('text/plain', String(t.id)); e.dataTransfer.effectAllowed = 'move'; }} className={`cursor-grab rounded-2xl border-l-[6px] bg-white p-4 shadow-sm ring-1 ring-slate-200 active:cursor-grabbing ${fresh ? s.fresh : ''}`} style={{ borderLeftColor: byId[t.dept].color }}>
      <h4 className="font-black leading-snug text-slate-950">{t.title}</h4>
      <p className="mt-1.5 text-sm text-slate-700">{t.who}, {byId[t.dept].name}</p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2"><span className={`text-sm font-bold ${isLate(t) ? 'text-red-700' : 'text-slate-800'}`}>{t.done ? `Finished ${day(t.done)}` : `${isLate(t) ? 'Overdue, ' : 'Due '}${day(t.due)}`}</span><Priority p={t.priority} /></div>
      {t.remark && <p className="mt-2 text-sm font-semibold text-[#8a4b00]">To revise: {t.remark}</p>}
      <p className="mt-2 text-sm text-slate-600">Status: {statusText[t.status]}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => act({ type: 'move', id: t.id, status: to })} className={t.status === 'completed' ? line : solid} aria-label={`${label}: ${t.title}`}>{label}{t.status !== 'completed' && <ArrowRight size={15} aria-hidden="true" />}</button>
        {t.status === 'submitted' && <button type="button" aria-expanded={back} onClick={() => setBack(!back)} className={line} aria-label={`Return for revision: ${t.title}`}><Undo2 size={15} aria-hidden="true" /> Return</button>}
      </div>
      {back && t.status === 'submitted' && <form className="mt-3" onSubmit={(e) => { e.preventDefault(); act({ type: 'move', id: t.id, status: 'progress', remark: why.trim() || 'Please check and send again.' }); setBack(false); }}><label className="text-sm font-bold text-slate-950">What needs to change?<input value={why} onChange={(e) => setWhy(e.target.value)} maxLength={90} className={field} /></label><button type="submit" className={`${line} mt-2`}>Send back</button></form>}
    </li>
  );
}

export default function Board({ st, act }) {
  const [only, setOnly] = useState(''); const [over, setOver] = useState(''); const [col, setCol] = useState('pending');
  const list = st.tasks.filter((t) => !only || t.dept === only);
  return (
    <div data-nosnippet="">
      <div className="flex flex-wrap items-end justify-between gap-4"><label className="w-full font-bold text-slate-950 sm:w-72">Show<select value={only} onChange={(e) => setOnly(e.target.value)} className={field}><option value="">All departments</option>{departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label><button type="button" onClick={() => act({ type: 'reset' })} className={line}><RotateCcw size={16} aria-hidden="true" /> Reset Demo</button></div>
      <p role="status" className="mt-4 min-h-[1.75rem] font-bold text-[var(--main)]" data-note>{st.note}</p>
      <div className="mt-2 grid grid-cols-2 gap-2 lg:hidden" role="group" aria-label="Choose a column">{columns.map(([k, name]) => <button key={k} type="button" aria-pressed={col === k} onClick={() => setCol(k)} className={pick(col === k)}>{name} {list.filter((t) => columnOf(t.status) === k).length}</button>)}</div>
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-4">{columns.map(([k, name]) => { const cards = list.filter((t) => columnOf(t.status) === k); return (
        <section key={k} data-col={k} aria-label={name} className={`${col === k ? '' : 'hidden lg:block'} rounded-3xl bg-slate-200/70 p-3 ${over === k ? s.over : ''}`} onDragOver={(e) => { e.preventDefault(); setOver(k); }} onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOver(''); }} onDrop={(e) => { e.preventDefault(); setOver(''); act({ type: 'move', id: Number(e.dataTransfer.getData('text/plain')), status: k === 'review' ? 'submitted' : k }); }}>
          <h3 className="flex items-baseline justify-between px-1.5 pb-3 pt-1 text-lg font-black text-slate-950"><span>{name}{k === 'review' && <span className="ml-2 text-sm font-semibold text-slate-700">demo only</span>}</span><span className="tabular-nums">{cards.length}</span></h3>
          <ul className="space-y-3 overflow-y-auto pr-1 lg:h-[620px]" tabIndex={0} aria-label={`${name} tasks`}>{cards.map((t) => <Card key={t.id} t={t} act={act} fresh={t.id === st.fresh} />)}{!cards.length && <li className="p-4 text-slate-700">Nothing here.</li>}</ul>
        </section>); })}</div>
      <div className="mt-8"><Truth>The board is a marketing demo. In EduBridge ERP, department tasks are shown as a list and move through Pending, Acknowledged, In progress and Completed. The person completes the task directly, so the review step shown here is not in the product yet. Department events do have approve, reject and send back for changes.</Truth></div>
    </div>
  );
}
