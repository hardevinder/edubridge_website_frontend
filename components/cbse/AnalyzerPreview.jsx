import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, BarChart3, Download, Trophy, Users } from 'lucide-react';

// What the free CBSE analyzer produces from the result TXT file. Sample data only.
const tabs = [
  {
    id: 'summary', label: 'Summary', icon: BarChart3,
    cards: [['Students', '148'], ['90% & above', '31'], ['80–90%', '44'], ['School average', '81.4%']],
    bars: [['English', 84, 79], ['Maths', 76, 72], ['Science', 80, 77], ['Social Sc.', 85, 81], ['Hindi', 83, 78]],
  },
  { id: 'toppers', label: 'Toppers', icon: Trophy },
  { id: 'reports', label: 'Downloads', icon: Download },
];

const toppers = [['Ananya S.', '98.6%'], ['Rohan M.', '98.2%'], ['Ishita K.', '97.8%'], ['Kabir G.', '97.4%']];
const subjectTop = [['Maths', 'Rohan M.', 100], ['Science', 'Ananya S.', 99], ['English', 'Ishita K.', 98]];
const files = [['Excel result sheet', 'XLSX'], ['CSV data', 'CSV'], ['Detailed report', 'PPT'], ['Subject-wise report', 'PPT'], ['Subject pie charts', 'PNG'], ['Topper poster', 'PNG']];

export default function AnalyzerPreview() {
  const reduce = useReducedMotion();
  const [t, setT] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (reduce || !auto) return undefined;
    const id = setTimeout(() => setT((x) => (x + 1) % tabs.length), 4500);
    return () => clearTimeout(id);
  }, [t, auto, reduce]);

  const s = tabs[0];

  return (
    <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-800 shadow-[0_40px_90px_rgba(15,23,42,.25)]">
      <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-2.5 text-xs">
        <span className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-orange-500" /><i className="h-2 w-2 rounded-full bg-slate-300" /><i className="h-2 w-2 rounded-full bg-slate-300" /></span>
        <b className="mr-auto truncate text-slate-900">CBSE Class X Result Dashboard</b>
        <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-orange-800">Sample</span>
      </div>
      <div className="flex flex-wrap gap-1.5 px-4 pt-3" role="tablist" aria-label="Analyzer output">
        {tabs.map((x, i) => {
          const I = x.icon;
          return <button key={x.id} type="button" role="tab" aria-selected={i === t} onClick={() => { setT(i); setAuto(false); }} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black transition ${i === t ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}><I size={12} /> {x.label}</button>;
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={t} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="min-h-[300px] p-4">
          {t === 0 && (
            <>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {s.cards.map(([l, v]) => (
                  <div key={l} className="rounded-2xl border border-slate-100 bg-slate-50 p-2.5"><small className="block text-[10px] font-bold text-slate-500">{l}</small><b className="text-lg font-black tabular-nums text-slate-950">{v}</b></div>
                ))}
              </div>
              <div className="mt-3 rounded-2xl border border-slate-100 p-3">
                <p className="flex items-center gap-3 text-xs font-black text-slate-900">Subject-wise average <span className="ml-auto flex items-center gap-1 text-[10px] font-bold text-slate-500"><i className="h-2 w-2 rounded-full bg-sky-500" /> Girls <i className="ml-1 h-2 w-2 rounded-full bg-orange-400" /> Boys</span></p>
                <div className="mt-3 grid gap-2">
                  {s.bars.map(([n, g, b]) => (
                    <div key={n} className="grid grid-cols-[64px_1fr] items-center gap-2 text-[11px] font-bold text-slate-600">
                      <span className="truncate">{n}</span>
                      <span className="grid gap-0.5">
                        <span className="h-2 overflow-hidden rounded-full bg-slate-100"><motion.span initial={{ width: 0 }} animate={{ width: `${g}%` }} transition={{ duration: 0.6 }} className="block h-full rounded-full bg-sky-500" /></span>
                        <span className="h-2 overflow-hidden rounded-full bg-slate-100"><motion.span initial={{ width: 0 }} animate={{ width: `${b}%` }} transition={{ duration: 0.6, delay: 0.1 }} className="block h-full rounded-full bg-orange-400" /></span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
          {t === 1 && (
            <div className="grid gap-3 sm:grid-cols-[1.1fr_.9fr]">
              <div className="rounded-2xl border border-slate-100 p-3">
                <p className="text-xs font-black text-slate-900">Top students · best five subjects</p>
                <ol className="mt-2 grid gap-1.5">
                  {toppers.map(([n, p], i) => (
                    <li key={n} className="flex items-center gap-2 rounded-xl bg-slate-50 px-2.5 py-2 text-xs">
                      <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-black ${i === 0 ? 'bg-amber-400 text-amber-950' : 'bg-slate-200 text-slate-700'}`}>{i + 1}</span>
                      <b className="text-slate-900">{n}</b><b className="ml-auto tabular-nums text-orange-700">{p}</b>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="grid gap-3">
                <div className="rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 p-4 text-white">
                  <Award size={22} />
                  <p className="mt-2 text-[10px] font-black uppercase tracking-[.16em] text-orange-50">Topper poster</p>
                  <p className="text-lg font-black leading-tight">Ananya S.</p>
                  <p className="text-2xl font-black">98.6%</p>
                </div>
                <div className="rounded-2xl border border-slate-100 p-3">
                  <p className="text-xs font-black text-slate-900">Subject toppers</p>
                  {subjectTop.map(([s2, n, m]) => <p key={s2} className="mt-1 flex text-[11px] font-semibold text-slate-600">{s2}<span className="ml-auto font-black text-slate-900">{n} · {m}</span></p>)}
                </div>
              </div>
            </div>
          )}
          {t === 2 && (
            <div>
              <p className="text-xs font-black text-slate-900">Ready to download</p>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {files.map(([n, ext]) => (
                  <li key={n} className="flex items-center gap-2 rounded-xl border border-slate-100 px-3 py-2.5 text-xs">
                    <span className="rounded-md bg-orange-100 px-1.5 py-0.5 text-[10px] font-black text-orange-800">{ext}</span>
                    <b className="text-slate-800">{n}</b><Download size={13} className="ml-auto text-slate-400" />
                  </li>
                ))}
              </ul>
              <p className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500"><Users size={12} /> Ready for the staff meeting, the notice board and social media.</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
