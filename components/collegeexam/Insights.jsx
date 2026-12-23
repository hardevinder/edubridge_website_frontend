import { useState } from 'react';
import { SampleTag, Tabs, panelProps } from '../invigilation/ui';
import { roles } from '../../data/collegeExam';
import s from '../../styles/CollegeExam.module.css';

const bands = ['Below 5', '5 to 5.9', '6 to 6.9', '7 to 7.9', '8 to 8.9', '9 to 10'];
const data = {
  'BCA, semester 3': { d: [4, 7, 14, 20, 12, 5], back: 7, low: [['Discrete Mathematics', 5], ['Database Systems', 2]] },
  'B.Com, semester 5': { d: [6, 12, 25, 28, 13, 4], back: 11, low: [['Corporate Accounting', 8], ['Auditing', 3]] },
  'B.Sc, semester 3': { d: [3, 8, 13, 16, 10, 4], back: 5, low: [['Organic Chemistry', 4], ['Linear Algebra', 1]] },
};

export function Insights() {
  const [k, setK] = useState(Object.keys(data)[0]);
  const x = data[k]; const n = x.d.reduce((a, b) => a + b, 0); const top = Math.max(...x.d);
  return (
    <div className="rounded-3xl bg-white p-4 shadow-xl shadow-slate-900/10 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3"><div role="group" aria-label="Program and semester" className="flex flex-wrap gap-2">{Object.keys(data).map((o) => <button key={o} type="button" aria-pressed={o === k} onClick={() => setK(o)} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${o === k ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>{o}</button>)}</div><SampleTag /></div>
      <div className="mt-7 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div><h3 className="font-black text-slate-950">Students by SGPA, {n} results</h3><dl className="mt-4 grid h-64 grid-cols-6 items-end gap-2 border-b-2 border-slate-900">{x.d.map((v, i) => <div key={bands[i]} className="flex h-full flex-col justify-end text-center"><dt className="sr-only">SGPA {bands[i]}</dt><dd className="font-black text-slate-950">{v}</dd><span aria-hidden="true" className="mt-1 rounded-t bg-orange-500" style={{ height: `${(v / top) * 82}%` }} /></div>)}</dl><div aria-hidden="true" className="mt-2 grid grid-cols-6 gap-2 text-center text-xs font-semibold sm:text-sm">{bands.map((b) => <span key={b}>{b}</span>)}</div></div>
        <div key={k} className={s.pop}><h3 className="font-black text-slate-950">Where students need help</h3><p className="mt-3 text-5xl font-black text-slate-950">{x.back}</p><p>open backlogs</p><ul className="mt-4">{x.low.map(([p, c]) => <li key={p} className="flex justify-between gap-3 border-t border-slate-200 py-3"><b className="text-slate-950">{p}</b><span>{c} student{c === 1 ? '' : 's'}</span></li>)}</ul><p className="mt-3 border-t border-slate-200 pt-4 leading-7">Start with the paper at the top. An internal test on its weak topics shows what to teach again.</p></div>
      </div>
    </div>
  );
}

export function RoleDesks() {
  const [r, setR] = useState('coe'); const x = roles.find((y) => y.id === r);
  return (
    <div><Tabs tabs={roles.map(({ id, label }) => ({ id, label }))} value={r} onChange={setR} label="Examination roles" idBase="exam-role" />
      <div {...panelProps('exam-role', r)} className="mt-5 grid overflow-hidden rounded-3xl bg-orange-100 lg:grid-cols-[1.2fr_1fr]"><div key={r} className={`${s.pop} p-5 md:p-9`}><h3 className="text-balance text-3xl font-black text-slate-950">{x.lead}</h3><ul className="mt-5">{x.can.map((c) => <li key={c} className="border-t border-orange-300 py-3 font-semibold text-slate-900">{c}</li>)}</ul></div><div className="bg-slate-950 p-5 text-slate-200 md:p-9"><div className="flex items-center justify-between gap-3"><p className="font-bold text-orange-300">{x.label}</p><SampleTag dark /></div><dl className="mt-4">{x.rows.map(([a, b]) => <div key={a} className="border-t border-white/20 py-3"><dt>{a}</dt><dd className="text-2xl font-black text-white">{b}</dd></div>)}</dl></div></div>
    </div>
  );
}
