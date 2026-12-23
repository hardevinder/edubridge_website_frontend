import { useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { SampleTag, Tabs } from '../invigilation/ui';
import { roles, carries } from '../../data/syllabus';
import s from '../../styles/Syllabus.module.css';

export function RoleDesks() {
  const [id, setId] = useState('teacher');
  return (
    <div><Tabs tabs={roles} value={id} onChange={setId} label="Choose a role" idBase="sy-role" />
      <div role="tabpanel" id="sy-role-panel" aria-labelledby={`sy-role-tab-${id}`} className="mt-6">{roles.map((r) => <div key={r.id} hidden={r.id !== id}><div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr]"><div><h3 className="text-3xl font-black text-slate-950">{r.head}</h3><p className="mt-1 font-semibold text-orange-800">{r.where}</p><ul className="mt-4">{r.does.map((x) => <li key={x} className="flex gap-3 border-t border-slate-200 py-3 leading-7"><Check size={18} className="mt-1 shrink-0 text-orange-700" aria-hidden="true" />{x}</li>)}</ul></div><div className="self-start rounded-3xl bg-slate-950 p-5 text-white md:p-8"><div className="flex items-center justify-between gap-3"><p className="text-lg font-black">{r.view[0]}</p><SampleTag dark /></div><table className="mt-4 w-full text-left text-sm sm:text-base"><thead><tr>{r.view[1].map((h) => <th key={h} scope="col" className="pb-2 pr-3 font-semibold text-slate-300">{h}</th>)}</tr></thead><tbody>{r.view[2].map((row) => <tr key={row.join()} className="border-t border-white/20">{row.map((c, i) => <td key={i} className={`py-3 pr-3 leading-5 ${i ? '' : 'font-bold'}`}>{c}</td>)}</tr>)}</tbody></table></div></div></div>)}</div>
    </div>
  );
}

const week = [['Mon', 2], ['Tue', 4], ['Wed', 1], ['Thu', 3], ['Fri', 2]];
const others = ['English', 'Maths', 'Hindi', 'Social Science', 'Computer'];
const topicWeeks = [['What a leaf needs', 'What a leaf needs', 'The word equation', 'The word equation', 'Practice'], ['Testing a leaf for starch', 'Testing a leaf for starch', 'Light and dark leaves', 'Revision', 'Unit test']];
export function WeekMatch() {
  const [w, setW] = useState(0);
  return (
    <div className="rounded-3xl bg-white p-4 shadow-xl shadow-slate-900/10 md:p-7"><div className="flex flex-wrap items-center gap-2"><div role="group" aria-label="Choose a week" className="flex gap-2">{[0, 1].map((i) => <button key={i} type="button" aria-pressed={i === w} onClick={() => setW(i)} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${i === w ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-800'}`}>Week {i + 1}</button>)}</div><span className="ml-auto"><SampleTag /></span></div>
      <p className="mt-4 text-lg font-black text-slate-950">Class 8 A, Photosynthesis</p>
      <table className="mt-3 w-full table-fixed text-left"><thead><tr className="text-sm"><th scope="col" className="w-12 pb-2">Day</th><th scope="col" className="pb-2">Timetable</th><th scope="col" className="pb-2 pl-3">Planned topic</th></tr></thead><tbody>{week.map(([d, p], i) => <tr key={d} className="border-t border-slate-200"><th scope="row" className="text-slate-950">{d}</th><td className="py-2.5"><span aria-hidden="true" className="grid grid-cols-5 gap-1">{[1, 2, 3, 4, 5].map((n) => <span key={n} title={n === p ? 'Science' : others[(n + i) % 5]} className={`h-8 rounded ${n === p ? 'bg-[#cc4a10]' : 'bg-slate-200'}`} />)}</span><span className="text-sm">Science, period {p}</span></td><td key={w} className={`${s.pop} py-2.5 pl-3 font-bold leading-5 text-slate-950`}>{topicWeeks[w][i]}</td></tr>)}</tbody></table>
    </div>
  );
}

export function UnitThread() {
  const [i, setI] = useState(0);
  const c = carries[i];
  return (
    <div className="grid overflow-hidden rounded-3xl bg-white text-slate-700 shadow-2xl shadow-black/30 lg:grid-cols-[.8fr_1.2fr]">
      <ul className="p-3 md:p-5">{carries.map((x, n) => <li key={x.t}><button type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-[52px] w-full rounded-xl px-4 text-left font-bold ${n === i ? 'bg-[#cc4a10] text-white' : 'text-slate-950 hover:bg-slate-100'}`}>{x.t}</button></li>)}</ul>
      <div className="bg-orange-50 p-6 md:p-10"><p className="font-bold text-orange-800">Class 12 Business Studies / Principles of management / Fayol’s principles / 3 periods</p><div key={i} className={`${s.pop} min-h-[230px]`} aria-live="polite"><h3 className="mt-4 text-3xl font-black text-slate-950">{c.t}</h3><p className="mt-2 max-w-xl text-lg leading-8">{c.x}</p><p className="mt-4 max-w-xl rounded-xl bg-white p-4 font-semibold leading-7 text-slate-950">{c.eg}</p><Link href={c.href} className="mt-5 inline-flex min-h-[44px] items-center font-bold text-orange-800 underline underline-offset-4">{c.link}</Link></div></div>
    </div>
  );
}
