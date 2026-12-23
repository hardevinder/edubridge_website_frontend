import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import { buildPaper, paperBank } from '../../data/lmsBank';
import { track } from '../../utils/track';
import s from '../../styles/Lms.module.css';

const names = Object.keys(paperBank);
const kinds = { 1: 'One mark', 2: 'Short answer', 3: 'Short answer', 5: 'Long answer' };
const tone = { Easy: 'bg-emerald-600', Average: 'bg-amber-500', Difficult: 'bg-rose-700' };
const pill = (on) => `min-h-[44px] rounded-full px-4 text-sm font-bold ${on ? 'bg-[#cc4a10] text-white' : 'bg-white/10 text-white hover:bg-white/20'}`;

// The paper is rebuilt as the pattern changes, so the effect of each choice is visible on the page itself.
export default function PaperForge() {
  const [ch, setCh] = useState(names);
  const [total, setTotal] = useState(20);
  const [level, setLevel] = useState('balanced');
  const [swaps, setSwaps] = useState({});
  const paper = buildPaper(names.filter((n) => ch.includes(n)), total, level, swaps);
  const all = paper.flatMap((p) => p.items.map((q) => [q.level, p.marks]));
  const share = Object.keys(tone).map((l) => [l, all.filter((x) => x[0] === l).reduce((a, x) => a + x[1], 0)]);
  const upd = (fn) => { fn(); setSwaps({}); track('lms_paper_builder_change'); };
  const pick = (n) => { const next = ch.includes(n) ? ch.filter((x) => x !== n) : [...ch, n]; if (next.length) upd(() => { setCh(next); if (next.length < 2) setTotal(20); }); };
  let num = 0;
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-14">
      <div className="space-y-7 text-white lg:sticky lg:top-28">
        <div className="flex items-center justify-between"><p className="text-lg font-black">Class 10, Mathematics</p><SampleTag dark /></div>
        <fieldset><legend className="font-bold">Chapters</legend>{names.map((n) => <label key={n} className="flex min-h-[48px] cursor-pointer items-center gap-3 border-t border-white/20 font-semibold first-of-type:mt-2"><input type="checkbox" checked={ch.includes(n)} onChange={() => pick(n)} className="h-5 w-5 accent-[#ea580c]" />{n}</label>)}</fieldset>
        <div><p id="pf-total" className="mb-2 font-bold">Total marks</p><div role="group" aria-labelledby="pf-total" className="flex gap-2">{[20, 40].map((t) => <button key={t} type="button" disabled={t === 40 && ch.length < 2} aria-pressed={total === t} onClick={() => upd(() => setTotal(t))} className={`${pill(total === t)} disabled:opacity-50`}>{t} marks</button>)}</div>{ch.length < 2 && <p className="mt-2 text-sm text-slate-300">Choose two chapters for a 40-mark paper.</p>}</div>
        <div><p id="pf-level" className="mb-2 font-bold">Difficulty</p><div role="group" aria-labelledby="pf-level" className="flex flex-wrap gap-2">{[['easier', 'Easier'], ['balanced', 'Balanced'], ['harder', 'Harder']].map(([k, l]) => <button key={k} type="button" aria-pressed={level === k} onClick={() => upd(() => setLevel(k))} className={pill(level === k)}>{l}</button>)}</div></div>
        <div role="status"><div aria-hidden="true" className="flex h-4 gap-0.5 overflow-hidden rounded-full">{share.map(([l, m]) => <span key={l} className={`${s.bar} ${tone[l]}`} style={{ width: `${(m / total) * 100}%` }} />)}</div><p className="mt-2 flex flex-wrap gap-x-5 text-sm font-semibold">{share.map(([l, m]) => <span key={l} className="inline-flex items-center gap-1.5"><span aria-hidden="true" className={`h-2.5 w-2.5 rounded-sm ${tone[l]}`} />{l} {m} marks</span>)}</p></div>
      </div>
      <div className={`${s.paper} min-w-0 rounded-sm px-5 py-8 sm:px-10`}>
        <div className="border-b-2 border-slate-900 pb-3 text-center"><p className="text-xl font-bold uppercase tracking-wide">Sample Public School</p><p>Periodic Test, Session 2026-27</p><div className="mt-2 flex flex-wrap justify-between gap-x-4 text-sm font-bold"><span>Class 10, Mathematics</span><span>Time: {total === 20 ? '45 minutes' : '1 hour 30 minutes'}</span><span>Maximum marks: {total}</span></div></div>
        {paper.map((p, si) => (
          <section key={p.name} className="mt-6"><h3 className="flex flex-wrap items-baseline justify-between gap-x-3 font-bold"><span>Section {p.name}: {kinds[p.marks]}</span><span className="text-sm">{p.items.length} × {p.marks} = {p.items.length * p.marks} marks</span></h3>
            <ol>{p.items.map((q, i) => { num += 1; const k = `${si}-${i}`; return <li key={k} className="flex min-h-[44px] items-center gap-3 border-b border-dotted border-slate-300 py-1.5"><b className="w-6 self-start pt-1.5 text-right">{num}.</b><span className="flex-1 py-1 leading-7">{q.text}</span>{p.canSwap && <button type="button" onClick={() => setSwaps((w) => ({ ...w, [k]: (w[k] || 0) + 1 }))} aria-label={`Replace question ${num}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-orange-800 hover:bg-orange-100"><RefreshCw size={16} /></button>}</li>; })}</ol>
          </section>
        ))}
        <p className="mt-6 text-center font-bold">End of paper</p>
      </div>
    </div>
  );
}
