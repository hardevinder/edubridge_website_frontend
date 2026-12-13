import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Bell, BrainCircuit, BusFront, CalendarRange, ClipboardCheck, DoorOpen, Pause, Play, Smartphone, UserCheck, UserPlus, UsersRound, Wallet,
} from 'lucide-react';

// One school day in EduBridge, moment by moment. Sample data only, never customer data.
const moments = [
  { t: '07:10', icon: BusFront, mod: 'Transport', tone: 'bg-sky-100 text-sky-800', title: 'Bus 4 starts Route 2', text: 'Parents see the bus live on the map and get an alert before their stop.', who: ['Parent app', 'Driver app', 'Transport in-charge'], k: { buses: 12 } },
  { t: '07:50', icon: UserCheck, mod: 'Transport', tone: 'bg-sky-100 text-sky-800', title: '186 students boarded', text: 'Pickup attendance is marked on the bus. Parents of each child are notified.', who: ['Parent app', 'Principal'], k: { buses: 14 } },
  { t: '08:20', icon: ClipboardCheck, mod: 'Attendance', tone: 'bg-emerald-100 text-emerald-800', title: 'Attendance marked: 94.1%', text: 'Class teachers mark attendance on the app. Parents of absent students get an alert at once.', who: ['Teacher app', 'Parent app', 'Principal'], k: { att: 94.1 } },
  { t: '08:35', icon: CalendarRange, mod: 'Timetable', tone: 'bg-violet-100 text-violet-800', title: '2 teachers on leave, 6 periods covered', text: 'Substitutes are suggested by free period and workload. The substitute sees the lesson plan.', who: ['Coordinator', 'Substitute teacher'], k: { cover: 6 } },
  { t: '10:15', icon: Wallet, mod: 'Fees', tone: 'bg-orange-100 text-orange-800', title: '₹18,500 paid online', text: 'A parent pays in the app. The receipt is issued and the student’s fee ledger updates.', who: ['Parent app', 'Accounts', 'Principal'], k: { fees: 18500 } },
  { t: '11:30', icon: UserPlus, mod: 'Admissions', tone: 'bg-pink-100 text-pink-800', title: 'New enquiry from the website', text: 'The enquiry is assigned to a counsellor with a follow-up reminder.', who: ['Counsellor', 'Admissions head'], k: { enq: 1, fees: 61500 } },
  { t: '12:40', icon: ClipboardCheck, mod: 'Exams', tone: 'bg-amber-100 text-amber-800', title: 'Unit Test 2 marks locked', text: 'Class 8 Maths marks are entered and locked. Report cards pick them up automatically.', who: ['Teacher', 'Exam cell'], k: { enq: 3 } },
  { t: '13:30', icon: Bell, mod: 'Circulars', tone: 'bg-blue-100 text-blue-800', title: 'PTM circular sent', text: 'Push notification to every parent of Classes 6–10, with read tracking.', who: ['Parent app', 'Teachers'], k: { read: 78, fees: 142000 } },
  { t: '14:10', icon: DoorOpen, mod: 'Gate pass', tone: 'bg-slate-200 text-slate-800', title: 'Early leave approved', text: 'A parent collects a child at 2 pm. The gate pass is approved and recorded at the gate.', who: ['Front office', 'Parent app'], k: { read: 91 } },
  { t: '15:30', icon: UsersRound, mod: 'HR', tone: 'bg-teal-100 text-teal-800', title: 'Staff punch out', text: 'Geo-fenced punch from the staff app. Attendance flows straight into payroll.', who: ['Staff app', 'HR'], k: {} },
  { t: '16:30', icon: BrainCircuit, mod: 'Principal', tone: 'bg-orange-100 text-orange-800', title: 'Day summary + AI insight', text: 'Attendance in Class 9-B has dipped three days in a row. The principal sees it before it becomes a problem.', who: ['Principal', 'Management'], k: { fees: 342000 } },
];

const start = { buses: 0, att: 0, cover: 0, fees: 0, enq: 0, read: 0 };
const totals = (n) => moments.slice(0, n + 1).reduce((a, m) => ({ ...a, ...m.k }), start);
const inr = (v) => `₹${v.toLocaleString('en-IN')}`;
const STEP_MS = 3200;

export default function SchoolDayLive() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (reduce || !playing) return undefined;
    const t = setTimeout(() => setI((x) => (x + 1) % moments.length), i === 0 ? 4500 : STEP_MS);
    return () => clearTimeout(t);
  }, [i, playing, reduce]);

  const m = moments[i];
  const k = totals(i);
  const Icon = m.icon;
  const kpis = [
    ['Buses on road', k.buses ? `${k.buses}/14` : '—'],
    ['Attendance', k.att ? `${k.att}%` : '—'],
    ['Fees today', k.fees ? inr(k.fees) : '—'],
    ['Circular read', k.read ? `${k.read}%` : '—'],
  ];

  return (
    <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-800 shadow-[0_40px_90px_rgba(15,23,42,.35)]">
      <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-2.5 text-xs">
        <span className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-orange-500" /><i className="h-2 w-2 rounded-full bg-slate-300" /><i className="h-2 w-2 rounded-full bg-slate-300" /></span>
        <b className="mr-auto truncate text-slate-900">A school day in EduBridge</b>
        <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-orange-800">Sample</span>
        <button type="button" onClick={() => setPlaying((p) => !p)} className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200" aria-label={playing ? 'Pause the day' : 'Play the day'}>
          {playing ? <Pause size={13} /> : <Play size={13} />}
        </button>
      </div>

      <div className="flex gap-1 overflow-x-auto px-3 pt-3 [scrollbar-width:none]" role="tablist" aria-label="Time of day">
        {moments.map((x, n) => (
          <button
            key={x.t}
            type="button"
            role="tab"
            aria-selected={n === i}
            onClick={() => { setI(n); setPlaying(false); }}
            className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-black tabular-nums transition ${n === i ? 'bg-slate-950 text-white' : n < i ? 'bg-orange-50 text-orange-700' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
          >
            {x.t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-4">
        {kpis.map(([label, v]) => (
          <div key={label} className="min-w-0 rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2">
            <small className="block truncate text-[10px] font-bold text-slate-500">{label}</small>
            <b className="block truncate text-base font-black tabular-nums text-slate-950">{v}</b>
          </div>
        ))}
      </div>

      <div className="px-3">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="min-h-[176px] rounded-2xl bg-slate-950 p-4 text-white">
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-black ${m.tone}`}><Icon size={13} /> {m.mod}</span>
              <span className="ml-auto text-sm font-black tabular-nums text-orange-300">{m.t}</span>
            </div>
            <p className="mt-3 text-lg font-black leading-tight">{m.title}</p>
            <p className="mt-1.5 text-sm leading-6 text-slate-300">{m.text}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {m.who.map((w) => <span key={w} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-bold text-slate-200"><Smartphone size={11} /> {w}</span>)}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="p-3">
        <p className="mb-2 flex items-center gap-2 text-xs font-black text-slate-900"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" /></span> Today so far</p>
        <ul className="grid max-h-[132px] gap-1.5 overflow-hidden">
          {moments.slice(0, i + 1).reverse().slice(0, 4).map((x) => (
            <li key={x.t} className="flex items-center gap-2 rounded-xl border border-slate-100 px-2.5 py-1.5 text-xs">
              <b className="w-10 shrink-0 tabular-nums text-slate-500">{x.t}</b>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black ${x.tone}`}>{x.mod}</span>
              <span className="truncate font-semibold text-slate-700">{x.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
