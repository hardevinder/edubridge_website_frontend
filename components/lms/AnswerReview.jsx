import { useState } from 'react';
import { AlertTriangle, Check, Minus, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import { sheet } from '../../data/lms';
import { track } from '../../utils/track';
import s from '../../styles/Lms.module.css';

const total = sheet.reduce((a, q) => a + q.max, 0);
const fresh = () => sheet.map((q) => ({ m: q.ai, ok: false }));

// Nothing can be published until the teacher has approved every question.
export default function AnswerReview() {
  const [r, setR] = useState(fresh);
  const [cur, setCur] = useState(0);
  const [pub, setPub] = useState(false);
  const set = (i, v) => { setCur(i); setR((x) => x.map((y, n) => (n === i ? { ...y, ...v } : y))); };
  const left = r.filter((x) => !x.ok).length;
  const marks = r.reduce((a, x) => a + x.m, 0);
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[.85fr_1.15fr]">
      <div className="lg:sticky lg:top-28">
        <div className="mb-3 flex items-center justify-between gap-3"><p className="font-black text-slate-950">Scanned answer sheet</p><SampleTag /></div>
        <div className={`${s.sheet} rounded-lg px-4 pb-8 pt-[34px] shadow-xl sm:px-6`} role="img" aria-label="Made-up handwritten answers to four science questions">
          <p className="leading-[34px] text-slate-700">Name: Sample Student. Class 8 A</p>
          {sheet.map((q, i) => <div key={q.n} className={`-mx-2 rounded px-2 ${i === cur ? 'bg-orange-200/50' : ''}`}>{q.ans.map((l, n) => <p key={l} className={s.hand}>{n === 0 && <span className="mr-2">{q.n}.</span>}{l}</p>)}</div>)}
        </div>
      </div>
      <div className="rounded-3xl bg-white p-4 shadow-xl shadow-slate-900/10 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3"><p className="flex items-center gap-2 font-black text-slate-950"><Sparkles size={18} className="text-orange-700" aria-hidden="true" /> AI suggests, you decide</p><p className="text-2xl font-black tabular-nums text-slate-950" role="status">{marks} / {total}</p></div>
        <ol className="mt-3">{sheet.map((q, i) => { const { m, ok } = r[i]; const step = 'grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-slate-950 hover:bg-slate-200 disabled:opacity-40'; return (
          <li key={q.n} className="border-t border-slate-200 py-4">
            <button type="button" onClick={() => setCur(i)} className="flex min-h-[44px] w-full items-center text-left"><h3 className="font-black leading-6 text-slate-950">{q.n}. {q.q}</h3></button>
            <p className="mt-1 leading-7">{q.why}</p>
            <p className={`mt-0.5 flex items-center gap-1.5 text-sm font-bold ${q.conf < 70 ? 'text-amber-800' : 'text-slate-600'}`}>{q.conf < 70 && <AlertTriangle size={15} aria-hidden="true" />} AI suggests {q.ai} of {q.max}. Reading confidence {q.conf}%{q.conf < 70 && ', check this one'}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2"><button type="button" aria-label={`Take half a mark from question ${q.n}`} disabled={m <= 0 || pub} onClick={() => set(i, { m: m - 0.5, ok: false })} className={step}><Minus size={17} /></button><b className="w-20 text-center tabular-nums text-slate-950">{m} of {q.max}</b><button type="button" aria-label={`Add half a mark to question ${q.n}`} disabled={m >= q.max || pub} onClick={() => set(i, { m: m + 0.5, ok: false })} className={step}><Plus size={17} /></button><button type="button" aria-pressed={ok} disabled={pub} onClick={() => set(i, { ok: !ok })} aria-label={`Approve question ${q.n}`} className={`ml-auto inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-bold ${ok ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-950 text-white hover:bg-slate-800'}`}>{ok && <Check size={16} aria-hidden="true" />} {ok ? 'Approved' : 'Approve'}</button></div>
          </li>); })}</ol>
        {pub ? <div role="status" className={`${s.pop} flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-50 p-5`}><p className="font-bold leading-7 text-emerald-950">Published: {marks} of {total}. The student and parent can now see it.</p><button type="button" onClick={() => { setR(fresh()); setPub(false); setCur(0); }} className="inline-flex min-h-[44px] items-center gap-2 font-bold text-emerald-950 underline underline-offset-4"><RotateCcw size={16} aria-hidden="true" /> Start again</button></div>
          : <button type="button" aria-disabled={left > 0} onClick={() => { if (!left) { setPub(true); track('lms_evaluation_publish'); } }} className="btn-primary w-full aria-disabled:!bg-slate-200 aria-disabled:!text-slate-700 aria-disabled:!shadow-none">{left ? `${left} question${left > 1 ? 's' : ''} left to approve` : 'Publish the result'}</button>}
      </div>
    </div>
  );
}
