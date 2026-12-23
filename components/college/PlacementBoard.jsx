import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, CalendarDays, MapPin, X } from 'lucide-react';

// Training & Placement Cell: drives (planned / open / completed / cancelled) and
// applications moving registered → shortlisted → interviewed → selected → joined (or rejected). Companies and students are fictional.
const drives = [
  { co: 'Northwind Tech', title: 'Campus placement drive', date: '18 Jan', where: 'College campus', status: 'open', for: 'BCA, MCA 2026' },
  { co: 'Meridian Bank', title: 'Relationship officer', date: '24 Jan', where: 'College campus', status: 'planned', for: 'B.Com, BBA 2026' },
  { co: 'Cobalt Systems', title: 'Graduate trainee', date: '6 Dec', where: 'Online', status: 'completed', for: 'BCA, B.Sc 2026' },
];
const stages = ['registered', 'shortlisted', 'interviewed', 'selected', 'joined'];
const tone = { open: 'bg-emerald-100 text-emerald-800', planned: 'bg-sky-100 text-sky-800', completed: 'bg-slate-200 text-slate-700', cancelled: 'bg-red-100 text-red-700' };
const start = [
  ['Aman Gill', 'BCA · CGPA 8.4', 'shortlisted'], ['Simran Kaur', 'MCA · CGPA 8.9', 'selected'], ['Rohit Sharma', 'BCA · CGPA 7.6', 'registered'],
  ['Neha Arora', 'BCA · CGPA 8.1', 'registered'], ['Karan Mehta', 'MCA · CGPA 7.9', 'interviewed'], ['Priya Bansal', 'BCA · CGPA 9.1', 'joined'],
];

export default function PlacementBoard() {
  const [apps, setApps] = useState(start.map(([name, sub, st]) => ({ name, sub, st })));
  const move = (name, to) => setApps((a) => a.map((x) => (x.name === name ? { ...x, st: to } : x)));
  const next = (st) => stages[stages.indexOf(st) + 1];
  const placed = apps.filter((x) => x.st === 'selected' || x.st === 'joined').length;

  return (
    <div className="grid gap-5 lg:grid-cols-[.7fr_1.3fr]">
      <div className="grid content-start gap-3">
        <p className="text-xs font-black uppercase tracking-[.14em] text-indigo-700">Placement drives</p>
        {drives.map((d, i) => (
          <div key={d.co} className={`rounded-2xl border bg-white p-4 ${i === 0 ? 'border-indigo-300 shadow-lg shadow-indigo-500/10' : 'border-slate-200'}`}>
            <div className="flex items-center gap-2"><Briefcase size={16} className="text-indigo-600" /><b className="font-black text-slate-950">{d.co}</b><span className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-black uppercase ${tone[d.status]}`}>{d.status}</span></div>
            <p className="mt-1 text-sm font-semibold text-slate-700">{d.title} · {d.for}</p>
            <p className="mt-1 flex flex-wrap gap-3 text-xs text-slate-500"><span className="inline-flex items-center gap-1"><CalendarDays size={12} /> {d.date}</span><span className="inline-flex items-center gap-1"><MapPin size={12} /> {d.where}</span></p>
          </div>
        ))}
      </div>

      <div className="min-w-0 rounded-3xl border border-slate-200 bg-slate-50 p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <p className="font-black text-slate-950">Northwind Tech drive · applications</p>
          <span className="ml-auto rounded-full bg-indigo-700 px-3 py-1 text-xs font-black text-white">Selected / joined: {placed}</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          {stages.map((st) => (
            <div key={st} className="min-w-0 rounded-2xl bg-white p-2.5 ring-1 ring-slate-200">
              <p className="mb-2 flex items-center justify-between px-1 text-[11px] font-black uppercase tracking-wider text-slate-500">{st}<span>{apps.filter((x) => x.st === st).length}</span></p>
              <div className="grid min-h-[60px] gap-2">
                {apps.filter((x) => x.st === st).map((x) => (
                  <motion.div key={x.name} layoutId={x.name} className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                    <b className="block truncate text-xs font-black text-slate-900">{x.name}</b>
                    <small className="block truncate text-[10px] font-semibold text-slate-500">{x.sub}</small>
                    {next(st) && (
                      <div className="mt-2 flex gap-1">
                        <button type="button" onClick={() => move(x.name, next(st))} className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-indigo-600 px-2 py-1 text-[10px] font-black capitalize text-white hover:bg-indigo-700">{next(st)} <ArrowRight size={11} /></button>
                        <button type="button" onClick={() => move(x.name, 'rejected')} aria-label={`Reject ${x.name}`} className="rounded-lg bg-white px-1.5 text-slate-600 ring-1 ring-slate-200 hover:text-red-600"><X size={12} /></button>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
        {apps.some((x) => x.st === 'rejected') && (
          <p className="mt-3 text-xs text-slate-500">Not selected: {apps.filter((x) => x.st === 'rejected').map((x) => x.name).join(', ')} <button type="button" onClick={() => setApps(start.map(([name, sub, st]) => ({ name, sub, st })))} className="ml-1 font-bold text-indigo-700 hover:underline">Reset</button></p>
        )}
      </div>
    </div>
  );
}
