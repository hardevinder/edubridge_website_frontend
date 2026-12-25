import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useInView, useReducedMotion } from 'framer-motion';
import { ArrowDown, BookMarked, CalendarCheck, Pause, Play } from 'lucide-react';
import Shelf from './Shelf';
import { bookOf, fmt, initial, inr, reducer, totals } from './store';
import { members } from '../../data/library';
import s from '../../styles/Library.module.css';

// A short loop of desk work: issue, return late, issue, return.
const script = [
  { type: 'issue', barcode: 'LIB-0102-002', who: members[1], days: 14, rate: 2 },
  { type: 'return', id: 2 },
  { type: 'issue', barcode: 'LIB-0106-001', who: members[5], days: 30, rate: 0 },
  { type: 'return', id: 4 },
  { type: 'issue', barcode: 'LIB-0101-003', who: members[2], days: 14, rate: 2 },
];

function Preview() {
  const box = useRef(null);
  const inView = useInView(box, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [{ st, i }, set] = useState(() => ({ st: initial(), i: 0 }));
  const run = inView && !paused && !reduce;
  useEffect(() => {
    if (!run) return undefined;
    const t = setInterval(() => set((x) => (x.i >= script.length ? { st: initial(), i: 0 } : { st: reducer(x.st, script[x.i]), i: x.i + 1 })), 2600);
    return () => clearInterval(t);
  }, [run]);
  const t = totals(st);
  const rows = [...st.loans].sort((a, b) => (b.id === st.fresh) - (a.id === st.fresh)).slice(0, 3);
  return (
    <div ref={box} className="relative">
      <div className="overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl shadow-black/40" role="img" aria-label="Preview of the EduBridge librarian dashboard with counters for titles, copies, issued and overdue books, a bookshelf and recent loans. Sample data.">
        <div aria-hidden="true">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 md:px-5"><p className="flex items-center gap-2 font-black"><BookMarked size={18} className="text-[var(--cloth)]" /> Library Management</p><p className="text-xs font-semibold text-slate-600">{fmt(st.today)}</p></div>
          <dl className="grid grid-cols-3 border-b border-slate-200 sm:grid-cols-6">{[['Books', t.titles], ['Copies', t.copies], ['Available', t.available], ['Issued', t.issued], ['Overdue', t.overdue], ['Lost', t.lost]].map(([k, v]) => <div key={k} className="px-4 py-3"><dt className="text-xs text-slate-600">{k}</dt><dd className="text-2xl font-black tabular-nums">{v}</dd></div>)}</dl>
          <div className={`${s.tint} px-3 pt-4`}><Shelf copies={st.copies} height={150} /></div>
          <ul className="divide-y divide-slate-100 px-4 md:px-5">{rows.map((l) => <li key={l.id} className={`${l.id === st.fresh ? s.flash : ''} flex items-center justify-between gap-3 py-2.5 text-sm`}><span className="min-w-0"><b className="block truncate">{bookOf(l.barcode).title}</b><span className="block truncate text-slate-600">{l.who.name}, {l.who.detail}</span></span><span className="shrink-0 text-right text-xs font-bold">{l.status === 'returned' ? <span className="text-emerald-800">Returned{l.fine ? `, fine ${inr(l.fine)}` : ''}</span> : l.due < st.today ? <span className="text-red-700">Overdue</span> : <span className="text-slate-700">Due {fmt(l.due)}</span>}</span></li>)}</ul>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 text-sm text-white/80"><p>Sample data. A gap on the shelf is a book on loan.</p><button type="button" onClick={() => setPaused(!paused)} className="inline-flex min-h-[40px] shrink-0 items-center motion-reduce:hidden gap-1.5 font-bold text-white">{paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}{paused ? 'Play' : 'Pause'}</button></div>
    </div>
  );
}

export default function Hero({ onDemo, onTry }) {
  return (
    <section className={`${s.hero} pb-14 pt-8 md:pb-20 md:pt-12`}>
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <nav aria-label="Breadcrumb" className="text-sm text-white/80"><Link href="/" className="hover:underline">Home</Link> / <Link href="/modules" className="hover:underline">Modules</Link> / <span aria-current="page" className="font-bold text-white">Library Management</span></nav>
          <h1 className="mt-6 text-balance text-[2.6rem] font-black leading-[1.03] tracking-tight md:text-6xl">Smart Library Management Software for Schools &amp; Colleges</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">Digitize your entire library, from cataloguing and circulation to borrowing, inventory and clear reports, with EduBridge ERP.</p>
          <div className="mt-8 flex flex-wrap gap-3"><button type="button" onClick={onDemo} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Demo</button><a href="#desk" onClick={onTry} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 font-bold text-slate-950 hover:bg-orange-50">Explore Interactive Demo <ArrowDown size={17} aria-hidden="true" /></a></div>
        </div>
        <Preview />
      </div>
    </section>
  );
}
