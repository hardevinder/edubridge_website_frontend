import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BarChart3, BrainCircuit, TrendingDown, TrendingUp, Trophy, Users } from 'lucide-react';
import { BANDS, EXAMS, STUDENTS, SUBJECTS, avg, bandOf, fmt, overall, subjectAvg } from './data';

// Hero: class result dashboard that cycles through the exams. Sample data.
export default function ResultDashboard() {
  const reduce = useReducedMotion();
  const [e, setE] = useState(2);
  const [auto, setAuto] = useState(true);
  const exam = EXAMS[e];

  useEffect(() => {
    if (reduce || !auto) return undefined;
    const t = setTimeout(() => setE((x) => (x + 1) % EXAMS.length), 4200);
    return () => clearTimeout(t);
  }, [e, auto, reduce]);

  const d = useMemo(() => {
    const scores = STUDENTS.map((s) => overall(s, exam));
    const dist = BANDS.map((_, i) => scores.filter((v) => bandOf(v) === i).length);
    const top = [...STUDENTS].sort((a, b) => overall(b, exam) - overall(a, exam))[0];
    const support = scores.filter((v) => v < 60).length;
    const subs = SUBJECTS.map((s, i) => ({ ...s, v: subjectAvg(i, exam) }));
    const weakest = [...subs].sort((a, b) => a.v - b.v)[0];
    return { classAvg: avg(scores), dist, top, support, subs, weakest };
  }, [exam]);

  return (
    <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-800 shadow-[0_40px_90px_rgba(15,23,42,.35)]">
      <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-2.5 text-xs">
        <span className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-emerald-500" /><i className="h-2 w-2 rounded-full bg-slate-300" /><i className="h-2 w-2 rounded-full bg-slate-300" /></span>
        <b className="mr-auto truncate text-slate-900">Class Performance Analytics · Class 10-A</b>
        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-800">Sample</span>
      </div>
      <div className="flex gap-1.5 px-4 pt-3" role="tablist" aria-label="Exam">
        {EXAMS.map((x, i) => (
          <button key={x} type="button" role="tab" aria-selected={i === e} onClick={() => { setE(i); setAuto(false); }} className={`rounded-full px-3 py-1 text-xs font-black transition ${i === e ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{x}</button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-4">
        {[[BarChart3, 'Class average', `${fmt(d.classAvg)}%`], [Users, 'Students assessed', STUDENTS.length], [Trophy, 'Topper', d.top.name.split(' ')[0]], [TrendingDown, 'Need support', d.support]].map(([Icon, l, v]) => (
          <div key={l} className="min-w-0 rounded-2xl border border-slate-100 bg-slate-50 p-2.5">
            <small className="flex items-center gap-1 truncate text-[10px] font-bold text-slate-500"><Icon size={11} /> {l}</small>
            <b className="block truncate text-base font-black tabular-nums text-slate-950">{v}</b>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={exam} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="grid gap-3 px-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-100 p-3">
            <p className="text-xs font-black text-slate-900">Subject-wise class average</p>
            <div className="mt-3 flex h-28 items-end gap-3">
              {d.subs.map((s) => (
                <div key={s.id} className="flex flex-1 flex-col items-center gap-1">
                  <b className="text-[10px] tabular-nums text-slate-700">{Math.round(s.v)}</b>
                  <motion.span initial={{ height: 0 }} animate={{ height: `${s.v * 0.85}px` }} transition={{ duration: 0.5 }} className={`w-full rounded-t-lg ${s.id === d.weakest.id ? 'bg-orange-400' : 'bg-indigo-500'}`} />
                  <small className="truncate text-[10px] font-bold text-slate-500">{s.name.split(' ')[0]}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-100 p-3">
            <p className="text-xs font-black text-slate-900">Performance distribution</p>
            <div className="mt-2 grid gap-1.5">
              {BANDS.map((b, i) => (
                <div key={b.label} className="grid grid-cols-[62px_1fr_18px] items-center gap-2 text-[10px] font-bold text-slate-600">
                  <span>{b.label}</span>
                  <span className="h-2 overflow-hidden rounded-full bg-slate-100"><motion.span initial={{ width: 0 }} animate={{ width: `${(d.dist[i] / STUDENTS.length) * 100}%` }} transition={{ duration: 0.5 }} className="block h-full rounded-full" style={{ background: b.color }} /></span>
                  <b className="text-right tabular-nums text-slate-900">{d.dist[i]}</b>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="m-4 flex gap-3 rounded-2xl bg-slate-950 p-3.5 text-white">
        <BrainCircuit size={18} className="mt-0.5 shrink-0 text-emerald-300" />
        <p className="text-xs leading-5 text-slate-200"><b className="text-white">AI summary:</b> {d.weakest.name} is the weakest subject in {exam} ({Math.round(d.weakest.v)}%). {d.support} students are below 60% and need support. <span className="inline-flex items-center gap-1 text-emerald-300"><TrendingUp size={12} /> Reviewed by the coordinator</span></p>
      </div>
    </div>
  );
}
