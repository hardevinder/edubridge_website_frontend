import { useState } from 'react';
import { CalendarClock, Pause, Play } from 'lucide-react';
import { SampleTag, usePlayThrough } from '../invigilation/ui';
import { subjects } from '../../data/syllabusSample';
import { MONTHS, SESSION } from './engine';
import s from '../../styles/Syllabus.module.css';

const slots = [0, 1, 3, 4, 6, 7, 8, 9]; // session month of each unit
const fixed = { 2: 'Summer vacation', 5: 'Half-yearly exam', 10: 'Annual exam', 11: 'Results' };
const picks = [subjects[0], subjects[1], subjects[3]];

// The year on one wall. Moving the month completes the units planned before it.
export default function HeroYear() {
  const { step: m, playing, go, toggle } = usePlayThrough(12, 900, 4);
  const [k, setK] = useState(0);
  const sub = picks[k];
  const stateOf = (i) => (slots[i] < m ? 'done' : slots[i] === m ? 'now' : 'next');
  const done = sub.units.filter((_, i) => slots[i] < m);
  const sum = (l) => l.reduce((a, u) => a + u.periods, 0);
  const total = sum(sub.units);
  const next = Object.keys(fixed).map(Number).find((x) => x > m);
  const pct = Math.round((done.length / sub.units.length) * 100);
  const tone = { done: 'bg-emerald-700 text-white', now: 'bg-[#cc4a10] text-white', next: 'bg-slate-200 text-slate-900' };
  return (
    <div className="rounded-3xl bg-white p-4 text-slate-700 shadow-2xl shadow-black/40 md:p-7">
      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Choose a class and subject" className="flex flex-wrap gap-2">{picks.map((x, i) => <button key={x.id} type="button" aria-pressed={i === k} onClick={() => setK(i)} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ${i === k ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}>{x.cls}, {x.name}</button>)}</div>
        <span className="ml-auto"><SampleTag /></span>
      </div>
      <div className="mt-5 grid gap-x-10 gap-y-5 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          <div className={`${s.year} hidden md:grid`}>
            {SESSION.map((mo, i) => <button key={mo} type="button" aria-pressed={i === m} aria-label={`Show the year at ${MONTHS[mo]}`} onClick={() => go(i)} className={`min-h-[44px] rounded-md text-sm font-black ${i === m ? 'bg-slate-950 text-white' : 'text-slate-700 hover:bg-slate-100'}`}>{MONTHS[mo]}</button>)}
            {SESSION.map((mo, i) => { const n = slots.indexOf(i); return <div key={mo} className={`flex h-[232px] flex-col items-center justify-between rounded-md py-3 font-bold leading-tight transition-colors duration-300 ${n < 0 ? 'bg-violet-100 text-violet-950' : tone[stateOf(n)]}`}><span className="text-lg font-black tabular-nums">{n >= 0 && sub.units[n].periods}</span><span className={s.up}>{n < 0 ? fixed[i] : sub.units[n].title}</span></div>; })}
          </div>
          <ul className="grid grid-cols-2 gap-1.5 md:hidden">{sub.units.map((u, i) => <li key={u.title} className={`min-h-[68px] rounded-lg p-2.5 text-sm font-bold leading-5 transition-colors ${tone[stateOf(i)]}`}>{u.title}<span className="block font-semibold">{MONTHS[SESSION[slots[i]]]}, {u.periods} periods</span></li>)}</ul>
          <p className="mt-3 hidden text-sm md:block">The number is the planned periods. Green is completed, orange is being taught, and violet is a break, exam or result.</p>
          <div className="mt-4 flex items-center gap-4"><button type="button" onClick={toggle} className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#cc4a10] px-5 font-bold text-white hover:bg-[#b8400c]">{playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />} {playing ? 'Pause' : 'Play the year'}</button><label className="min-w-0 flex-1 text-sm font-bold text-slate-900">Month: {MONTHS[SESSION[m]]}<input type="range" min="0" max="11" value={m} onChange={(e) => go(Number(e.target.value))} aria-valuetext={MONTHS[SESSION[m]]} className={s.range} /></label></div>
        </div>
        <div className="border-slate-200 lg:border-l lg:pl-8">
          <p className="text-sm font-bold">Session 2026-27, start of {MONTHS[SESSION[m]]}</p>
          <p className="mt-1 text-5xl font-black tabular-nums text-slate-950">{pct}%</p><p className="font-bold text-slate-950">{done.length} of {sub.units.length} units completed</p>
          <div aria-hidden="true" className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200"><div className={`${s.bar} h-full rounded-full bg-emerald-700`} style={{ width: `${pct}%` }} /></div>
          <dl className="mt-4">{[['Planned periods', total], ['Periods in completed units', sum(done)], ['Units still to finish', sub.units.length - done.length]].map(([a, b]) => <div key={a} className="flex justify-between gap-4 border-t border-slate-200 py-2.5"><dt>{a}</dt><dd className="font-black tabular-nums text-slate-950">{b}</dd></div>)}</dl>
          <p className="flex items-center gap-2 border-t border-slate-200 pt-3 font-bold text-violet-950"><CalendarClock size={18} aria-hidden="true" /> {next ? `Next: ${fixed[next]}, ${MONTHS[SESSION[next]]}` : 'Session complete'}</p>
        </div>
      </div>
    </div>
  );
}
