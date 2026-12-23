import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Building2, ClipboardCheck, GraduationCap, Layers, RotateCcw, UserCheck, Users } from 'lucide-react';

// Mirrors the EduBridge College Dashboard (stat cards, program-wise strength, semester distribution).
// Sample data only, never customer data.
const views = {
  Management: {
    screen: 'College Dashboard',
    cards: [[GraduationCap, 'Active students', 2846], [Layers, 'Programs', 14], [Building2, 'Departments', 7], [ClipboardCheck, 'Subjects / papers', 312], [Users, 'Faculty assignments', 486], [RotateCcw, 'Pending backlogs', 63], [Briefcase, 'Open placement drives', 4], [UserCheck, 'Selected / joined', 118]],
    bars: [['BCA', 412], ['B.Com', 655], ['BBA', 380], ['B.Sc', 520], ['MCA', 146], ['M.Com', 98]],
  },
  HOD: {
    screen: 'Department of Computer Science',
    cards: [[GraduationCap, 'Students', 558], [Layers, 'Programs', 2], [ClipboardCheck, 'Papers this semester', 38], [Users, 'Faculty', 16], [RotateCcw, 'Pending backlogs', 21], [Briefcase, 'Drives for CS', 3], [UserCheck, 'Lectures today', 42], [ClipboardCheck, 'Syllabus done', '71%']],
    bars: [['BCA S1', 142], ['BCA S3', 136], ['BCA S5', 134], ['MCA S1', 76], ['MCA S3', 70]],
  },
  Faculty: {
    screen: 'Dr. Mehta · Faculty workspace',
    cards: [[ClipboardCheck, 'Lectures today', 4], [Users, 'My batches', 3], [GraduationCap, 'My students', 188], [Layers, 'Papers', 2], [ClipboardCheck, 'Submissions to review', 27], [RotateCcw, 'Syllabus done', '64%'], [UserCheck, 'Avg. attendance', '86%'], [Briefcase, 'Online class today', 1]],
    bars: [['BCA S3 · A', 91], ['BCA S3 · B', 84], ['MCA S1', 88]],
    pct: true,
  },
};

const feed = [
  ['Lecture attendance marked', 'BCA Sem 3 · Data Structures · 58/64'],
  ['Assignment submitted', 'B.Com Sem 5 · Income Tax · 41 of 60'],
  ['Backlog cleared', 'Reappear passed · DBMS · Sem 4'],
  ['Student shortlisted', 'Campus drive · Northwind Tech · BCA 2023–26'],
  ['Fee paid online', 'B.Sc Sem 1 · ₹32,000'],
  ['SGPA recalculated', 'MCA Sem 1 · marks entered for 5 papers'],
  ['Online class started', 'M.Com Sem 3 · Zoom'],
];

const sems = [[1, 744], [2, 0], [3, 702], [4, 0], [5, 668], [6, 0]];

export default function CollegeDashboardLive() {
  const reduce = useReducedMotion();
  const [view, setView] = useState('Management');
  const [f, setF] = useState(0);
  const v = views[view];
  const max = Math.max(...v.bars.map((b) => b[1]));

  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => setF((x) => (x + 1) % feed.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);

  const shown = [0, 1, 2].map((n) => feed[(f + n) % feed.length]);

  return (
    <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_40px_90px_rgba(30,27,75,.22)]">
      <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-2.5 text-xs">
        <span className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-indigo-500" /><i className="h-2 w-2 rounded-full bg-slate-300" /><i className="h-2 w-2 rounded-full bg-slate-300" /></span>
        <b className="mr-auto truncate text-slate-900">EduBridge College ERP + LMS</b>
        <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-indigo-800">Sample</span>
      </div>
      <div className="flex gap-1.5 px-4 pt-3" role="tablist" aria-label="Dashboard view">
        {Object.keys(views).map((k) => (
          <button key={k} type="button" role="tab" aria-selected={k === view} onClick={() => setView(k)} className={`rounded-full px-3 py-1 text-xs font-black transition ${k === view ? 'bg-indigo-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{k === 'HOD' ? 'HOD' : k}</button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={view} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <div className="mx-4 mt-3 rounded-2xl bg-gradient-to-r from-indigo-900 to-violet-700 p-4 text-white">
            <p className="text-[10px] font-black uppercase tracking-[.18em] text-indigo-200">Department → Program → Batch → Semester → Paper</p>
            <p className="mt-1 truncate text-lg font-black">{v.screen}</p>
          </div>
          <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-4">
            {v.cards.map(([Icon, label, val]) => (
              <div key={label} className="flex min-w-0 items-center gap-2 rounded-2xl border border-slate-100 bg-slate-50 p-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700"><Icon size={15} /></span>
                <span className="min-w-0"><b className="block text-sm font-black tabular-nums text-slate-950">{typeof val === 'number' ? val.toLocaleString('en-IN') : val}</b><small className="block truncate text-[10px] font-bold text-slate-500">{label}</small></span>
              </div>
            ))}
          </div>
          <div className="grid gap-3 px-4 sm:grid-cols-[1.3fr_1fr]">
            <div className="rounded-2xl border border-slate-100 p-3">
              <p className="text-xs font-black text-slate-900">{v.pct ? 'Attendance by batch' : view === 'HOD' ? 'Strength by batch' : 'Program-wise strength'}</p>
              <div className="mt-2 grid gap-1.5">
                {v.bars.map(([n, c]) => (
                  <div key={n} className="grid grid-cols-[64px_1fr_36px] items-center gap-2 text-[11px] font-bold text-slate-600">
                    <span className="truncate">{n}</span>
                    <span className="h-2 overflow-hidden rounded-full bg-slate-100"><motion.span initial={{ width: 0 }} animate={{ width: `${Math.max(8, (c / max) * 100)}%` }} transition={{ duration: 0.6 }} className="block h-full rounded-full bg-indigo-600" /></span>
                    <b className="text-right tabular-nums text-slate-900">{c}{v.pct ? '%' : ''}</b>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-100 p-3">
              <p className="text-xs font-black text-slate-900">Semester distribution</p>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {sems.filter((x) => x[1]).map(([s, n]) => (
                  <span key={s} className="rounded-xl bg-violet-50 px-2 py-1.5 text-center"><small className="block text-[10px] font-bold text-violet-700">Sem {s}</small><b className="text-xs font-black text-slate-900">{n}</b></span>
                ))}
              </div>
              <p className="mt-2 text-[10px] font-semibold text-slate-500">Odd semester running</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="p-4">
        <p className="mb-2 flex items-center gap-2 text-xs font-black text-slate-900"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-600" /></span> Live on campus</p>
        <ul className="grid gap-1.5">
          <AnimatePresence initial={false}>
            {shown.map(([h, d]) => (
              <motion.li key={h} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex min-w-0 flex-col gap-0.5 rounded-xl border border-slate-100 px-3 py-2 text-xs sm:flex-row sm:items-center sm:gap-2">
                <b className="truncate text-slate-900 sm:shrink-0">{h}</b><span className="truncate text-slate-500">{d}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
