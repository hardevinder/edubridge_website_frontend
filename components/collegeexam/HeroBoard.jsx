import { Pause, Play } from 'lucide-react';
import { SampleTag, usePlayThrough } from '../invigilation/ui';
import { LAST, dateOf, papers, stages, statusText, totals } from './engine';
import s from '../../styles/CollegeExam.module.css';

// One register for the whole examination: papers down, stages across, filled by the day the visitor picks.
export default function HeroBoard() {
  const { step, playing, go, toggle } = usePlayThrough(LAST, 420, 14);
  const day = step + 1;
  const t = totals(papers, day);
  const facts = [['Papers held', `${t.held} of ${papers.length}`], ['Scripts collected', t.scripts], ['Scripts checked', t.checked], ['Papers waiting for marks', t.marksDue], ['Results published', `${t.published} of ${papers.length}`]];
  return (
    <div className="rounded-3xl bg-white p-4 text-slate-700 shadow-2xl shadow-black/40 sm:p-6 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-lg font-black text-slate-950">End-semester examination, 2026-27</p><p className="text-sm">3 departments, {papers.length} papers, {t.students} paper entries</p></div><SampleTag />
      </div>
      <div className="mt-5 grid gap-7 lg:grid-cols-[1fr_15rem]">
        <div className="min-w-0">
          <div aria-hidden="true" className="hidden grid-cols-[12.5rem_repeat(7,minmax(0,1fr))] gap-1 pb-2 text-xs font-bold text-slate-600 md:grid lg:text-sm"><span />{stages.map((x) => <span key={x} className="text-center">{x}</span>)}</div>
          <ul className="space-y-2.5 md:space-y-1">{t.rows.map(({ p, s: st }) => (
            <li key={p.code} className="grid items-center gap-1 md:grid-cols-[12.5rem_1fr]">
              <p className="flex items-baseline justify-between gap-3 md:block"><b className="block leading-5 text-slate-950">{p.name}</b><span className="shrink-0 text-xs font-semibold md:hidden">{statusText(st)}</span><span className="hidden text-xs md:block">{p.code}, {dateOf(p.day)}</span></p>
              <div role="img" aria-label={`${p.name}: ${statusText(st)}`} className="grid grid-cols-7 gap-1">{st.done.map((x, i) => (
                <span key={stages[i]} className={`${s.cell} h-3 md:h-10`}>
                  <i className={`${s.fill} ${x >= 1 ? 'bg-emerald-700' : 'bg-orange-500'}`} style={{ transform: `scaleX(${x})` }} />
                  {i === 4 && x > 0 && x < 1 && <b className="absolute inset-0 hidden place-items-center text-xs text-slate-950 md:grid">{st.checked}/{st.sat}</b>}
                </span>))}</div>
            </li>))}</ul>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold"><span><i className="mr-1.5 inline-block h-3 w-3 rounded-sm bg-emerald-700" />Finished</span><span><i className="mr-1.5 inline-block h-3 w-3 rounded-sm bg-orange-500" />In progress</span><span><i className="mr-1.5 inline-block h-3 w-3 rounded-sm bg-slate-200" />Not started</span></p>
        </div>
        <div className="lg:border-l lg:border-slate-200 lg:pl-7">
          <p className="font-bold text-slate-600">End of</p><p className="text-4xl font-black tracking-tight text-slate-950">{dateOf(day)}</p>
          <dl className="mt-3">{facts.map(([k, v]) => <div key={k} className="flex justify-between gap-3 border-t border-slate-200 py-2"><dt className="text-sm leading-6">{k}</dt><dd className="font-black tabular-nums text-slate-950">{v}</dd></div>)}</dl>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 pt-4">
        <button type="button" onClick={toggle} className="btn-primary">{playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />} {playing ? 'Pause' : 'Play the session'}</button>
        <label className="min-w-[12rem] flex-1 text-sm font-bold text-slate-950">Move through the session<input type="range" min="0" max={LAST - 1} value={step} onChange={(e) => go(Number(e.target.value))} aria-valuetext={dateOf(day)} className={`${s.range} block`} /></label>
      </div>
    </div>
  );
}
