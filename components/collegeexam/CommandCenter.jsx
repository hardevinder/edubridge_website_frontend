import { useState } from 'react';
import { Check, RotateCcw, Search } from 'lucide-react';
import { SampleTag } from '../invigilation/ui';
import { LAST, dateOf, papers, stages, stateAt, statusText, totals } from './engine';
import { track } from '../../utils/track';
import s from '../../styles/CollegeExam.module.css';

const uniq = (k) => [...new Set(papers.map((p) => p[k]))].sort();
const none = { dept: '', prog: '', sem: '', q: '' };
const tone = (i) => (i === 7 ? 'bg-emerald-100 text-emerald-900' : i >= 4 ? 'bg-orange-100 text-orange-950' : 'bg-slate-200 text-slate-900');

export default function CommandCenter() {
  const [f, setF] = useState(none);
  const [day, setDay] = useState(21);
  const [sel, setSel] = useState('BCOM301');
  const set = (k, v) => { setF((x) => ({ ...x, [k]: v })); track('college_exam_filter', { filter: k }); };
  const list = papers.filter((p) => (!f.dept || p.dept === f.dept) && (!f.prog || p.prog === f.prog) && (!f.sem || String(p.sem) === f.sem) && `${p.name} ${p.code} ${p.by}`.toLowerCase().includes(f.q.trim().toLowerCase()));
  const t = totals(list, day);
  const p = list.find((x) => x.code === sel) || list[0];
  const st = p && stateAt(p, day);
  const depts = uniq('dept').map((d) => { const x = totals(list.filter((y) => y.dept === d), day); return [d, x.scripts, x.checked]; }).filter(([d]) => list.some((y) => y.dept === d));
  const steps = p && [`Seats for ${p.n} students in ${p.room}`, st.done[1] >= 1 ? 'Invigilator accepted' : 'Invigilator to reply', st.done[2] ? `${st.sat} present, ${st.absent} absent` : `${dateOf(p.day)}, ${p.shift.toLowerCase()} shift`, st.done[3] ? `${st.sat} scripts matched` : `${p.n} expected`, st.done[2] ? `${st.checked} of ${st.sat} checked, due ${dateOf(st.back)}` : `Evaluator: ${p.by}`, st.done[5] >= 1 ? 'Component marks saved' : 'After the bundle returns', st.done[6] ? 'Published to students' : 'After review'];
  const select = (k, label, opts, fmt = (x) => x) => <label className="text-sm font-bold text-slate-950">{label}<select className={`${s.field} mt-1`} value={f[k]} onChange={(e) => set(k, e.target.value)}><option value="">All</option>{opts.map((o) => <option key={o} value={o}>{fmt(o)}</option>)}</select></label>;
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/10">
      <div className="grid gap-4 border-b border-slate-200 p-4 sm:grid-cols-2 md:p-6 lg:grid-cols-[1fr_.8fr_.8fr_1.2fr_1.3fr]">
        {select('dept', 'Department', uniq('dept'))}{select('prog', 'Program', uniq('prog'))}{select('sem', 'Semester', uniq('sem'), (x) => `Semester ${x}`)}
        <label className="text-sm font-bold text-slate-950">Paper or evaluator<span className="relative mt-1 block"><Search size={17} aria-hidden="true" className="absolute left-3 top-3.5 text-slate-500" /><input className={`${s.field} !pl-10`} value={f.q} onChange={(e) => set('q', e.target.value)} placeholder="Auditing" /></span></label>
        <label className="text-sm font-bold text-slate-950">Position on {dateOf(day)}<input type="range" min="1" max={LAST} value={day} onChange={(e) => setDay(Number(e.target.value))} aria-valuetext={dateOf(day)} className={`${s.range} mt-1 block`} /></label>
      </div>
      {!p ? <div className="p-10 text-center"><p className="font-bold text-slate-950">No paper matches these filters.</p><button type="button" onClick={() => setF(none)} className="mt-3 inline-flex min-h-[44px] items-center gap-2 font-bold text-orange-800 underline underline-offset-4"><RotateCcw size={16} aria-hidden="true" /> Clear filters</button></div> : (
        <div className="grid lg:grid-cols-[1.35fr_1fr]">
          <div className="min-w-0 p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-xl font-black text-slate-950" role="status">{list.length} paper{list.length === 1 ? '' : 's'}, {t.published} published</h3><SampleTag /></div>
            <ul className="mt-3">{t.rows.map(({ p: x, s: y }) => <li key={x.code} className="border-t border-slate-200"><button type="button" aria-pressed={x.code === p.code} onClick={() => setSel(x.code)} className={`flex min-h-[58px] w-full flex-wrap items-center justify-between gap-x-4 gap-y-1 px-2 py-2 text-left ${x.code === p.code ? 'bg-orange-50' : 'hover:bg-slate-50'}`}><span><b className="block leading-5 text-slate-950">{x.name}</b><span className="text-sm">{x.prog} semester {x.sem}, {x.by}</span></span><span className={`rounded-full px-3 py-1 text-xs font-bold ${tone(y.current)}`}>{statusText(y)}</span></button></li>)}</ul>
            <h3 className="mt-7 font-black text-slate-950">Scripts checked by department</h3>
            <dl className="mt-2 space-y-3">{depts.map(([d, all, done]) => <div key={d}><div className="flex justify-between gap-3 text-sm"><dt className="font-bold">{d}</dt><dd className="tabular-nums">{all ? `${done} of ${all}` : 'No exam held yet'}</dd></div><div className="mt-1 h-3 overflow-hidden rounded-full bg-slate-200"><div className={`${s.bar} h-full rounded-full bg-orange-500`} style={{ width: `${all ? (done / all) * 100 : 0}%` }} /></div></div>)}</dl>
          </div>
          <div className="bg-slate-950 p-5 text-slate-200 md:p-7">
            <p className="font-bold text-orange-300">{p.code}</p><h3 className="text-2xl font-black text-white">{p.name}</h3><p className="mt-1">{p.dept}, {dateOf(p.day)}</p>
            <ol className="mt-5">{stages.map((x, i) => { const d = st.done[i] >= 1; const now = i === st.current; return <li key={x} className="grid grid-cols-[2rem_1fr] gap-3 pb-4"><span className={`grid h-8 w-8 place-items-center rounded-full text-sm font-black ${d ? 'bg-emerald-600 text-white' : now ? 'bg-orange-500 text-slate-950' : 'bg-white/15'}`}>{d ? <Check size={16} aria-label="Finished" /> : i + 1}</span><span><b className={`block ${d || now ? 'text-white' : ''}`}>{x}</b><span className="text-sm leading-6">{steps[i]}</span></span></li>; })}</ol>
          </div>
        </div>
      )}
    </div>
  );
}
