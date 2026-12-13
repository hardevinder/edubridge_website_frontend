import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BusFront, CheckCircle2, ClipboardCheck, Wallet, Zap } from 'lucide-react';

// "Enter once, see it everywhere": one action in the ERP and every screen it updates. Sample data.
const actions = [
  {
    id: 'absent',
    icon: ClipboardCheck,
    label: 'Teacher marks Riya absent',
    where: 'Teacher app · Class 7-A · 08:20',
    hits: [
      ['Parent app', 'Push alert: “Riya is marked absent today.”'],
      ['Class register', 'Monthly register and attendance % update.'],
      ['Student 360°', 'Absence appears on Riya’s timeline.'],
      ['Principal dashboard', 'School attendance recalculates to 94.1%.'],
      ['AI insight', 'Flags Riya if absences repeat this week.'],
    ],
  },
  {
    id: 'fee',
    icon: Wallet,
    label: 'Parent pays Term 2 fee online',
    where: 'Parent app · ₹18,500 · 10:15',
    hits: [
      ['Receipt', 'Receipt generated and shared with the parent.'],
      ['Fee ledger', 'Student ledger and dues update; reminders stop.'],
      ['Accounts', 'Day collection and head-wise report update.'],
      ['Principal dashboard', '“Fees collected today” goes up.'],
      ['Student 360°', 'Payment appears on the student’s timeline.'],
    ],
  },
  {
    id: 'marks',
    icon: CheckCircle2,
    label: 'Exam cell publishes Term 1 results',
    where: 'Web ERP · Classes 6–10 · 13:00',
    hits: [
      ['Report cards', 'Generated in your school’s report card format.'],
      ['Parent & student app', 'Report card available to download.'],
      ['Result analysis', 'Subject, class and teacher-wise analysis is ready.'],
      ['Teacher 360°', 'Assessment scores feed the teacher’s performance view.'],
      ['Student 360°', 'Result added to the student’s record.'],
    ],
  },
  {
    id: 'bus',
    icon: BusFront,
    label: 'Driver starts the morning trip',
    where: 'Driver app · Bus 4 · 07:10',
    hits: [
      ['Parent app', 'Live bus location on the map.'],
      ['Stop alert', 'Parents are alerted as the bus nears their stop.'],
      ['Transport in-charge', 'Trip shows as running on the fleet board.'],
      ['Bus attendance', 'Students are marked as they board.'],
      ['Principal dashboard', 'Buses on road update.'],
    ],
  },
];

export default function OneEntryEverywhere() {
  const reduce = useReducedMotion();
  const [a, setA] = useState(0);
  const [lit, setLit] = useState(reduce ? 5 : 0);
  const act = actions[a];

  useEffect(() => {
    if (reduce) { setLit(5); return undefined; }
    setLit(0);
    const ids = [1, 2, 3, 4, 5].map((n) => setTimeout(() => setLit(n), 350 + n * 420));
    return () => ids.forEach(clearTimeout);
  }, [a, reduce]);

  return (
    <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
      <div className="grid content-start gap-2.5" role="tablist" aria-label="Pick an action">
        {actions.map((x, n) => {
          const Icon = x.icon;
          const on = n === a;
          return (
            <button key={x.id} type="button" role="tab" aria-selected={on} onClick={() => setA(n)} className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${on ? 'border-orange-300 bg-orange-50 shadow-lg shadow-orange-500/10' : 'border-slate-200 bg-white hover:border-orange-200'}`}>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${on ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'}`}><Icon size={19} /></span>
              <span className="min-w-0"><b className="block font-black text-slate-950">{x.label}</b><small className="text-xs font-semibold text-slate-500">{x.where}</small></span>
              <ArrowRight size={16} className={`ml-auto shrink-0 ${on ? 'text-orange-600' : 'text-slate-300'}`} />
            </button>
          );
        })}
      </div>

      <div className="relative rounded-3xl border border-slate-200 bg-slate-950 p-5 text-white md:p-7">
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[.16em] text-orange-300"><Zap size={14} /> One entry</p>
        <p className="mt-2 text-xl font-black md:text-2xl">{act.label}</p>
        <p className="mt-1 text-sm text-slate-400">…and without anyone typing it again:</p>
        <ol className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {act.hits.map(([where, what], n) => {
            const on = n < lit;
            return (
              <motion.li key={`${act.id}-${where}`} initial={false} animate={{ opacity: on ? 1 : 0.35, scale: on ? 1 : 0.98 }} transition={{ duration: 0.3 }} className={`rounded-2xl border p-3.5 ${on ? 'border-emerald-400/40 bg-emerald-400/10' : 'border-white/10 bg-white/5'}`}>
                <b className="flex items-center gap-2 text-sm font-black">{on ? <CheckCircle2 size={15} className="text-emerald-300" /> : <span className="h-3.5 w-3.5 rounded-full border border-white/30" />}{where}</b>
                <p className="mt-1 text-xs leading-5 text-slate-300">{what}</p>
              </motion.li>
            );
          })}
        </ol>
        <p className="mt-5 text-xs font-semibold text-slate-400">{lit >= 5 ? '5 places updated · 0 re-entry' : 'Updating…'}</p>
      </div>
    </div>
  );
}
