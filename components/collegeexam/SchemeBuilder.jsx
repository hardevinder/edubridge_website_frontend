import { useState } from 'react';
import { CheckCircle2, Plus, Trash2, TriangleAlert } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import { checkScheme, paperResult } from './engine';
import s from '../../styles/CollegeExam.module.css';

const p = (name, max, weight, min, must) => ({ name, max, weight, min, must });
const presets = {
  Theory: [p('Internal assessment', 30, 30, 12, false), p('End-semester exam', 70, 70, 28, true)],
  'Theory and practical': [p('Internal assessment', 25, 25, 0, false), p('End-semester exam', 50, 50, 20, true), p('Practical', 25, 25, 10, true)],
  Practical: [p('Lab record', 20, 20, 0, false), p('Practical exam', 60, 60, 24, true), p('Viva', 20, 20, 0, false)],
  Project: [p('Mid-term review', 50, 30, 0, false), p('Project report', 100, 50, 40, true), p('Viva', 50, 20, 0, false)],
};
const tones = ['bg-orange-500', 'bg-slate-950', 'bg-teal-600', 'bg-violet-600', 'bg-amber-400', 'bg-sky-600'];
const start = (k) => ({ parts: presets[k], marks: presets[k].map((x) => Math.round(x.max * 0.7)) });

// Same rules as the ERP: weightage must total 100, and a must-pass component can fail the paper on its own.
export default function SchemeBuilder() {
  const [kind, setKind] = useState('Theory');
  const [{ parts, marks }, setX] = useState(start('Theory'));
  const check = checkScheme(parts);
  const r = paperResult(parts, marks, 4);
  const edit = (i, k, v) => setX((x) => { const next = x.parts.map((c, n) => (n === i ? { ...c, [k]: v } : c)); return { parts: next, marks: x.marks.map((m, n) => Math.min(m, next[n].max)) }; });
  const num = (e, hi) => Math.max(0, Math.min(hi, Math.round(Number(e.target.value) || 0)));
  const small = 'text-xs font-bold text-slate-600';
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/10">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 md:px-7 md:pt-6"><div role="group" aria-label="Type of paper" className="flex flex-wrap gap-2">{Object.keys(presets).map((k) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => { setKind(k); setX(start(k)); }} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${k === kind ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>{k}</button>)}</div><SampleTag /></div>
      <div className="px-4 md:px-7"><div aria-hidden="true" className="flex h-5 gap-0.5 overflow-hidden rounded-full bg-slate-200">{parts.map((c, i) => <span key={i} className={`${s.bar} ${tones[i]}`} style={{ width: `${Math.min(100, c.weight)}%` }} />)}</div></div>
      <ul className="px-4 pt-2 md:px-7">{parts.map((c, i) => (
        <li key={i} className="grid grid-cols-3 items-end gap-3 border-b border-slate-200 py-4 md:grid-cols-[1.7fr_repeat(3,.7fr)_1fr_2.75rem]">
          <label className={`${small} col-span-3 md:col-span-1`}><span className="flex items-center gap-2"><i className={`h-3 w-3 rounded-sm ${tones[i]}`} />Component {i + 1}</span><input className={`${s.field} mt-1 text-base`} maxLength={40} value={c.name} onChange={(e) => edit(i, 'name', e.target.value)} /></label>
          <label className={small}>Max. marks<input type="number" inputMode="numeric" className={`${s.field} mt-1 text-base`} value={c.max} onChange={(e) => edit(i, 'max', num(e, 500))} /></label>
          <label className={small}>Weightage %<input type="number" inputMode="numeric" className={`${s.field} mt-1 text-base`} value={c.weight} aria-invalid={!check.ok} onChange={(e) => edit(i, 'weight', num(e, 100))} /></label>
          <label className={small}>Min. marks<input type="number" inputMode="numeric" className={`${s.field} mt-1 text-base`} value={c.min} aria-invalid={c.min > c.max} onChange={(e) => edit(i, 'min', num(e, 500))} /></label>
          <label className="col-span-2 flex min-h-[46px] items-center gap-2.5 text-sm font-bold text-slate-900 md:col-span-1"><input type="checkbox" checked={c.must} onChange={(e) => edit(i, 'must', e.target.checked)} className="h-5 w-5 accent-[#cc4a10]" /> Must pass</label>
          <button type="button" aria-label={`Remove ${c.name || 'component'}`} disabled={parts.length < 2} onClick={() => setX((x) => ({ parts: x.parts.filter((_, n) => n !== i), marks: x.marks.filter((_, n) => n !== i) }))} className="grid h-11 w-11 place-items-center justify-self-end rounded-full text-slate-600 hover:bg-slate-100 disabled:opacity-30"><Trash2 size={18} aria-hidden="true" /></button>
        </li>))}</ul>
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-7">
        <p role="status" className={`flex min-w-0 flex-1 basis-60 items-center gap-2 font-bold leading-6 ${check.ok ? 'text-emerald-800' : 'text-rose-800'}`}>{check.ok ? <CheckCircle2 size={19} className="shrink-0" aria-hidden="true" /> : <TriangleAlert size={19} className="shrink-0" aria-hidden="true" />}{check.text}</p>
        <button type="button" disabled={parts.length > 5} onClick={() => setX((x) => ({ parts: [...x.parts, p('Assignment', 10, 10, 0, false)], marks: [...x.marks, 7] }))} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-slate-950 px-4 font-bold text-slate-950 disabled:opacity-30"><Plus size={17} aria-hidden="true" /> Add a component</button>
      </div>
      <div className="grid gap-6 bg-slate-950 p-5 text-slate-200 md:grid-cols-[1.3fr_1fr] md:p-7">
        <div><h3 className="text-xl font-black text-white">Test it with one student</h3>{parts.map((c, i) => <label key={i} className="mt-3 block text-sm font-bold">{c.name || 'Component'}: {marks[i]} of {c.max}<input type="range" min="0" max={c.max} value={marks[i]} onChange={(e) => setX((x) => ({ ...x, marks: x.marks.map((m, n) => (n === i ? Number(e.target.value) : m)) }))} className={`${s.range} block`} /></label>)}</div>
        <div className="self-center">{check.ok ? <><p className="text-6xl font-black tabular-nums text-white">{r.pct}%</p><p className={`mt-1 text-2xl font-black ${r.passed ? 'text-emerald-300' : 'text-rose-300'}`}>{r.passed ? `Grade ${r.letter}, passed` : 'Not passed'}</p><p className="mt-2 leading-7">{r.passed ? `${r.gp} grade points. For a 4-credit paper that gives ${r.points} credit points.` : `${r.why}. The paper gets zero grade points.`}</p></> : <p className="text-lg font-bold leading-7">Fix the scheme to see the result.</p>}</div>
      </div>
    </div>
  );
}
