import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useInView, useReducedMotion } from 'framer-motion';
import { CalendarCheck, Check, LayoutDashboard, Pause, Play } from 'lucide-react';
import { byId } from './store';
import { DeptIcon } from './ui';
import s from '../../styles/Tasks.module.css';

// [department, title, person, first day, days, finished at step, added at step]
const strips = [
  ['examination', 'Finalize examination seating plan', 'Kavita Joshi', 1, 2, 2, 0], ['examination', 'Print room lists', 'Manpreet Kaur', 4, 2, 9, 1],
  ['science', 'Update laboratory inventory', 'Farah Khan', 1, 3, 4, 0], ['science', 'Exhibition stalls', 'Arjun Pillai', 4, 2, 9, 3],
  ['admissions', 'Admission enquiry report', 'Tarun Saini', 2, 2, 5, 0], ['transport', 'Bus 7 fitness papers', 'Ravi Kumar', 1, 2, 3, 0], ['transport', 'Fog-season timings', 'Baldev Singh', 3, 3, 9, 4],
  ['sports', 'Organize annual sports meet', 'Aman Rathore', 1, 5, 9, 0],
];
const lanes = ['examination', 'science', 'admissions', 'transport', 'sports'];
const LAST = 6;

function Planner() {
  const box = useRef(null); const inView = useInView(box, { amount: 0.25 }); const reduce = useReducedMotion();
  const [i, setI] = useState(4); const [paused, setPaused] = useState(false); const run = inView && !paused && !reduce;
  useEffect(() => { if (!run) return undefined; const t = setInterval(() => setI((x) => (x >= LAST ? 0 : x + 1)), 2300); return () => clearInterval(t); }, [run]);
  const shown = strips.filter((x) => x[6] <= i); const done = shown.filter((x) => x[5] <= i).length;
  const facts = [['Departments', 15], ['Active tasks', 16 + shown.length - done], ['Completed', 8 + done], ['Overdue', i < 3 ? 2 : 1], ['Approvals', i < 5 ? 4 : 3]];
  return (
    <div ref={box}>
      <div role="img" aria-label="Preview of a principal’s week: a planner with one row for each department, tasks placed on their days and filled in when finished, beside counts of active, completed and overdue tasks, pending approvals, coming events and recent achievements." className="overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl shadow-black/40">
        <div aria-hidden="true">
          <dl className="grid grid-cols-3 border-b border-slate-200 sm:grid-cols-5">{facts.map(([k, v], n) => <div key={k} className={`px-4 py-3 md:px-6 ${n > 2 ? 'hidden sm:block' : ''}`}><dt className="text-sm text-slate-600">{k}</dt><dd className={`text-3xl font-black tabular-nums ${k === 'Overdue' ? 'text-red-700' : 'text-slate-950'}`}>{v}</dd></div>)}</dl>
          <div className="lg:grid lg:grid-cols-[1fr_280px]">
            <div>
              <div className="flex border-b border-slate-200 text-sm font-bold text-slate-700"><span className="hidden w-44 shrink-0 sm:block" /><div className={`${s.days} flex-1`}>{['Mon 11', 'Tue 12', 'Wed 13', 'Thu 14', 'Fri 15'].map((d, n) => <span key={d} className={`px-1 py-2 text-center ${n ? '' : 'bg-[#2b46c814] text-[var(--main)]'}`}>{d}</span>)}</div></div>
              {lanes.map((id, n) => (
                <div key={id} className={`flex-col border-b border-slate-200 sm:flex-row ${n > 2 ? 'hidden sm:flex' : 'flex'}`}>
                  <p className="flex w-44 shrink-0 items-center gap-2.5 px-3 pt-2 text-sm font-bold sm:py-2"><DeptIcon id={id} size={28} />{byId[id].name}</p>
                  <div className={`${s.lane} ${s.days} h-[62px] flex-1 content-center`}><span className={s.today} />{strips.filter((x) => x[0] === id).map(([, title, who, from, len, fin, add]) => (add <= i ? <div key={title} className={`${s.strip} ${add ? s.enter : ''} ${fin <= i ? s.done : ''} min-w-0 px-2 py-1`} style={{ '--c': byId[id].color, gridColumn: `${from} / span ${len}`, gridRow: 1 }}><p className="truncate text-[13px] font-bold leading-5">{title}</p><p className="flex items-center gap-1 truncate text-xs leading-4">{fin <= i && <Check size={12} strokeWidth={3} />}{who}</p></div> : null))}</div>
                </div>
              ))}
            </div>
            <div className="hidden border-l border-slate-200 p-5 text-sm lg:block">
              <p className="font-black">Waiting for approval</p><ul className="mt-2 space-y-2">{[['Zonal debate', 'English', 5], ['Museum visit', 'Humanities', 9]].map(([t, d, at]) => <li key={t} className="flex justify-between gap-3"><span><b>{t}</b><br />{d}</span><span className={`font-bold ${at <= i ? 'text-emerald-800' : 'text-[#8a4b00]'}`}>{at <= i ? 'Approved' : 'To review'}</span></li>)}</ul>
              <p className="mt-5 font-black">Coming up</p><ul className="mt-2 space-y-1.5">{[['15 Jan', 'Faculty workshop'], ['21 Jan', 'Science exhibition'], ['4 Feb', 'Annual sports meet']].map(([d, t]) => <li key={t} className="flex gap-3"><span className="w-12 shrink-0 text-slate-600">{d}</span><b>{t}</b></li>)}</ul>
              <p className="mt-5 font-black">New achievement</p><p className="mt-1">Seven medals, inter-school athletics</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 text-sm text-white/80"><p>Fictional school, sample data. A strip fills when its task is finished.</p><button type="button" onClick={() => setPaused(!paused)} className="inline-flex min-h-[44px] shrink-0 items-center gap-2 px-2 font-bold text-white motion-reduce:hidden">{paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}{paused ? 'Play' : 'Pause'}</button></div>
    </div>
  );
}

export default function Hero({ onDemo, onTry }) {
  return (
    <section className={`${s.hero} pb-14 pt-8 md:pb-20 md:pt-10`}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-white/80"><Link href="/" className="hover:underline">Home</Link> / <Link href="/modules" className="hover:underline">Modules</Link> / <span aria-current="page" className="font-bold text-white">Task and Department Management</span></nav>
        <h1 className="mt-7 max-w-5xl text-balance text-[2.5rem] font-black leading-[1.04] tracking-tight md:text-6xl">Smart Task &amp; Department Management Software for Schools and Colleges</h1>
        <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-[1.25fr_auto] lg:items-end lg:gap-16">
          <div className="max-w-3xl"><p className="text-xl font-bold leading-snug text-[var(--mark)] md:text-2xl">Every Task Assigned. Every Department Connected. Every Responsibility Accounted For.</p>
            <p className="mt-4 text-lg leading-8 text-white/85">Empower principals, directors, HODs and staff with one connected platform to assign responsibilities, manage departmental activities, track progress and streamline institutional operations.</p></div>
          <div className="flex flex-wrap gap-3"><button type="button" onClick={onDemo} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Demo</button><a href="#dashboard" onClick={onTry} className="inline-flex min-h-[50px] items-center gap-2 rounded-full px-6 text-sm font-bold ring-1 ring-inset ring-white/50 hover:bg-white/10"><LayoutDashboard size={18} aria-hidden="true" /> Explore Live Dashboard</a></div>
        </div>
        <div className="mt-12"><Planner /></div>
      </div>
    </section>
  );
}
