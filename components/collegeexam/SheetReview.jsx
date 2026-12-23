import { useState } from 'react';
import { Check, Minus, Plus, TriangleAlert } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import s from '../../styles/CollegeExam.module.css';

const qs = [
  { q: 'What is overflow in a circular queue?', max: 2, ai: 2, conf: 96, ans: ['Overflow means the queue is full, so', '(rear + 1) mod size = front.'], why: 'The condition is correct and complete.' },
  { q: 'Name two uses of a stack.', max: 2, ai: 1, conf: 91, ans: ['1. Undo in an editor', '2. Printing jobs in order'], why: 'Undo is correct. Print jobs use a queue.' },
  { q: 'Write A + B * C in postfix form.', max: 1, ai: 0, conf: 58, ans: ['A B C * +'], why: 'The last two symbols are not clear in the scan.' },
];
const fresh = qs.map((q) => ({ m: q.ai, ok: false }));

export default function SheetReview() {
  const [r, setR] = useState(fresh);
  const [cur, setCur] = useState(0);
  const [done, setDone] = useState(false);
  const edit = (i, v) => { setCur(i); setR((x) => x.map((y, n) => (n === i ? { ...y, ...v } : y))); };
  const left = r.filter((x) => !x.ok).length; const sum = r.reduce((a, x) => a + x.m, 0);
  const step = 'grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-slate-950 hover:bg-slate-200 disabled:opacity-40';
  let no = 0;
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[.85fr_1.15fr]">
      <div><div className="mb-3 flex items-center justify-between gap-3"><h3 className="font-black text-slate-950">Scanned internal test</h3><SampleTag /></div>
        <div role="img" aria-label="Made-up handwritten answers to three Data Structures questions" className={`${s.sheet} rounded-lg px-4 pb-10 pt-[34px] shadow-xl sm:px-6`}>{qs.map((q, i) => { no = i + 1; return <div key={q.q} className={`-mx-2 mb-[34px] rounded px-2 ${i === cur ? 'bg-orange-200/60' : ''}`}>{q.ans.map((l, n) => <p key={l} className={s.hand}>{n === 0 && `Q${no}. `}{l}</p>)}</div>; })}</div></div>
      <div className="rounded-3xl bg-white p-4 shadow-xl shadow-slate-900/10 md:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-3"><h3 className="text-xl font-black text-slate-950">Suggested marks</h3><p role="status" className="font-bold text-slate-950">{sum} of 5, {left ? `${left} to approve` : 'all approved'}</p></div>
        <ol className="mt-3">{qs.map((q, i) => <li key={q.q} className="border-t border-slate-200 py-4"><button type="button" onClick={() => setCur(i)} className="min-h-[44px] w-full text-left font-black leading-6 text-slate-950">{i + 1}. {q.q}</button><p className="leading-7">{q.why}</p><p className={`flex items-center gap-1.5 text-sm font-bold ${q.conf < 75 ? 'text-amber-800' : ''}`}>{q.conf < 75 && <TriangleAlert size={15} aria-hidden="true" />}AI suggests {q.ai} of {q.max}. Reading confidence {q.conf}%.</p>
          <div className="mt-3 flex flex-wrap items-center gap-2"><button type="button" aria-label={`Reduce marks for question ${i + 1}`} disabled={r[i].m <= 0 || done} onClick={() => edit(i, { m: r[i].m - 0.5, ok: false })} className={step}><Minus size={17} aria-hidden="true" /></button><b className="w-20 text-center tabular-nums text-slate-950">{r[i].m} of {q.max}</b><button type="button" aria-label={`Add marks for question ${i + 1}`} disabled={r[i].m >= q.max || done} onClick={() => edit(i, { m: r[i].m + 0.5, ok: false })} className={step}><Plus size={17} aria-hidden="true" /></button><button type="button" aria-pressed={r[i].ok} disabled={done} onClick={() => edit(i, { ok: !r[i].ok })} className={`ml-auto inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 font-bold ${r[i].ok ? 'bg-emerald-700 text-white' : 'bg-slate-950 text-white'}`}>{r[i].ok && <Check size={17} aria-hidden="true" />}{r[i].ok ? 'Approved' : 'Approve'}</button></div></li>)}</ol>
        {done ? <div className={`${s.pop} rounded-2xl bg-emerald-50 p-5 font-bold leading-7 text-emerald-950`}>Published by the faculty member: {sum} of 5. <button type="button" onClick={() => { setR(fresh); setDone(false); }} className="min-h-[44px] underline underline-offset-4">Start again</button></div> : <button type="button" disabled={left > 0} onClick={() => setDone(true)} className="btn-primary w-full disabled:!bg-slate-200 disabled:!text-slate-700 disabled:!shadow-none">{left ? 'Approve every answer to publish' : 'Publish the internal test'}</button>}
      </div>
    </div>
  );
}
