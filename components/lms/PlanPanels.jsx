import { useState } from 'react';
import { CheckCircle2, Circle, FileText, Image as ImageIcon, PlayCircle, Presentation, Search, Sparkles, Timer } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import { materials, syllabus } from '../../data/lms';
import { lessons } from '../../data/lessonPlan';
import s from '../../styles/Lms.module.css';

const states = { done: ['Completed', 'bg-emerald-600', CheckCircle2, 'text-emerald-800'], doing: ['In progress', 'bg-[#cc4a10]', Timer, 'text-orange-800'], todo: ['Pending', 'bg-slate-300', Circle, 'text-slate-600'] };
const chip = (on) => `min-h-[44px] rounded-full px-4 text-sm font-bold transition ${on ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`;

// Units drawn to the width of their planned periods, so the year reads at a glance.
export function SyllabusBoard() {
  const [cls, setCls] = useState(Object.keys(syllabus)[0]);
  const [f, setF] = useState('');
  const rows = syllabus[cls];
  const total = rows.reduce((a, r) => a + r[2], 0);
  const done = rows.filter((r) => r[3] === 'done');
  return (
    <div className="rounded-3xl bg-white p-5 shadow-xl shadow-slate-900/10 md:p-7">
      <div className="flex flex-wrap items-center gap-2"><div role="group" aria-label="Class and subject" className="flex flex-wrap gap-2">{Object.keys(syllabus).map((k) => <button key={k} type="button" aria-pressed={k === cls} onClick={() => setCls(k)} className={chip(k === cls)}>{k}</button>)}</div><span className="ml-auto"><SampleTag /></span></div>
      <p className="mt-6 text-xl font-black text-slate-950" role="status">{done.length} of {rows.length} units completed <span className="block text-base font-semibold text-slate-600">{done.reduce((a, r) => a + r[2], 0)} of {total} planned periods are in completed units</span></p>
      <div className="mt-4 flex h-12 gap-1 overflow-hidden rounded-xl" aria-hidden="true">{rows.map(([t, , p, st]) => <div key={t} className={`${s.bar} ${states[st][1]} grid place-items-center text-sm font-black ${st === 'todo' ? 'text-slate-800' : 'text-white'} ${f && f !== st ? 'opacity-25' : ''}`} style={{ width: `${(p / total) * 100}%` }}>{p}</div>)}</div>
      <div role="group" aria-label="Filter units" className="mt-5 flex flex-wrap gap-2">{[['', 'All'], ...Object.entries(states).map(([k, v]) => [k, v[0]])].map(([k, l]) => <button key={l} type="button" aria-pressed={f === k} onClick={() => setF(k)} className={chip(f === k)}>{l} {k ? rows.filter((r) => r[3] === k).length : rows.length}</button>)}</div>
      <ul className="mt-4 min-h-[330px]">{rows.filter((r) => !f || r[3] === f).map(([t, m, p, st]) => { const [label, , Icon, tone] = states[st]; return <li key={t} className="flex flex-wrap items-center gap-x-4 gap-y-0.5 border-t border-slate-200 py-3"><Icon size={19} className={tone} aria-hidden="true" /><b className="min-w-[10rem] flex-1 text-slate-950">{t}</b><span className="text-sm text-slate-600">{m}, {p} periods</span><span className={`w-24 text-right text-sm font-bold ${tone}`}>{label}</span></li>; })}</ul>
    </div>
  );
}

const picks = [lessons[0], lessons[2], lessons[4]];
export function LessonPeek() {
  const [i, setI] = useState(0);
  const x = picks[i];
  const rows = [['Learning objective', x.goals[0][0]], ['Class activity', x.methods.activity[0]], ['Check', x.goals[0][2]], ['Homework', x.homework]];
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3"><p className="flex items-center gap-2 font-black text-slate-950"><Sparkles size={18} className="text-orange-700" aria-hidden="true" /> AI draft, ready to edit</p><SampleTag /></div>
      <div role="group" aria-label="Choose a topic" className="mt-4 flex flex-wrap gap-2">{picks.map((p, n) => <button key={p.id} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={chip(n === i)}>{p.cls}, {p.subject}</button>)}</div>
      <h3 className="mt-5 text-xl font-black text-slate-950">{x.topic}</h3>
      <dl key={x.id} className="mt-2 min-h-[270px]">{rows.map(([k, v], n) => <div key={k} className={`${s.pop} border-t border-slate-200 py-3`} style={{ animationDelay: `${n * 0.1}s` }}><dt className="text-sm font-bold text-orange-800">{k}</dt><dd className="leading-7">{v}</dd></div>)}</dl>
    </div>
  );
}

const kinds = { PDF: FileText, Document: FileText, Video: PlayCircle, Slides: Presentation, Image: ImageIcon };
export function StudentDesk() {
  const [sub, setSub] = useState('');
  const [q, setQ] = useState('');
  const [seen, setSeen] = useState([]);
  const rows = materials.filter((m) => (!sub || m[1] === sub) && m.join(' ').toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="overflow-hidden rounded-3xl bg-white text-slate-800 shadow-2xl shadow-black/30">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4 md:px-7"><div><p className="font-black text-slate-950">Aarav’s learning desk</p><p className="text-sm text-slate-600">Class 8 A, web login</p></div><SampleTag /></div>
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_.75fr]">
        <div className="min-w-0 p-4 sm:p-5 md:p-7">
          <div className="flex flex-wrap items-center gap-2"><div role="group" aria-label="My subjects" className="flex flex-wrap gap-2">{['', 'Science', 'Maths', 'English'].map((x) => <button key={x || 'all'} type="button" aria-pressed={sub === x} onClick={() => setSub(x)} className={chip(sub === x)}>{x || 'All subjects'}</button>)}</div>
            <label className="relative min-w-[180px] flex-1"><span className="sr-only">Search study material</span><Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className={`${s.field} !pl-10`} /></label></div>
          <ul className="mt-4 min-h-[390px]">{rows.map(([t, sb, k, ch]) => { const Icon = kinds[k]; const on = seen.includes(t); return <li key={t} className="flex items-center gap-3 border-t border-slate-200 py-3 sm:gap-4"><Icon size={22} className="shrink-0 text-orange-700" aria-hidden="true" /><span className="min-w-0 flex-1 leading-6"><b className="block text-slate-950">{t}</b><span className="text-sm text-slate-600">{sb}, {ch}, {k}</span></span><button type="button" aria-pressed={on} aria-label={`Mark ${t} as viewed`} onClick={() => setSeen(on ? seen.filter((y) => y !== t) : [...seen, t])} className={`min-h-[44px] w-[92px] shrink-0 rounded-full text-sm font-bold ${on ? 'bg-emerald-100 text-emerald-900' : 'border border-slate-400 text-slate-900 hover:bg-slate-50'}`}>{on ? 'Viewed' : 'View'}</button></li>; })}{!rows.length && <li className="border-t border-slate-200 py-6">Nothing matches. Try another subject or word.</li>}</ul>
        </div>
        <div className="space-y-6 bg-orange-50 p-5 md:p-7">
          {[['Coming up', ['Science test, Friday', 'Online class, today 5 pm']], ['From my teachers', ['Science assignment, due Wednesday', 'Maths assignment, due Thursday']], ['Class notices', ['Bring a green leaf tomorrow', 'Science week starts on Monday']]].map(([h, l]) => <div key={h}><h3 className="font-black text-slate-950">{h}</h3><ul>{l.map((x) => <li key={x} className="border-t border-orange-200 py-2.5 leading-6 first:mt-1.5">{x}</li>)}</ul></div>)}
        </div>
      </div>
    </div>
  );
}
