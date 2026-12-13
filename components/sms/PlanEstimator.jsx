import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { openDemo } from '../../utils/track';

const included = ['Admissions & CRM', 'Attendance', 'Timetable & substitution', 'LMS', 'Exams & report cards', 'Fees & online payment', 'Transport & GPS', 'HR & payroll', 'Inventory & library', 'Circulars & secure chat', 'AI tools', 'Branded iOS & Android apps'];

export default function PlanEstimator() {
  const [students, setStudents] = useState(800);
  const fits = students <= 1000;
  const perStudent = Math.round(10000 / students);

  return (
    <div className="grid gap-6 rounded-[2rem] border border-orange-200 bg-gradient-to-br from-orange-50 to-white p-6 md:p-10 lg:grid-cols-[1fr_1fr]">
      <div>
        <label htmlFor="students" className="text-sm font-black uppercase tracking-[.14em] text-orange-700">How many students?</label>
        <p className="mt-3 text-5xl font-black tabular-nums text-slate-950">{students.toLocaleString('en-IN')}{students >= 3000 ? '+' : ''}</p>
        <input id="students" type="range" min="100" max="3000" step="50" value={students} onChange={(e) => setStudents(Number(e.target.value))} className="mt-5 w-full accent-orange-600" />
        <div className="mt-1 flex justify-between text-xs font-bold text-slate-500"><span>100</span><span>1,000</span><span>3,000+</span></div>

        <div className="mt-7 rounded-3xl bg-slate-950 p-6 text-white">
          {fits ? (
            <>
              <p className="text-sm font-bold text-slate-400">Your plan</p>
              <p className="mt-1 text-4xl font-black">₹10,000<span className="text-lg text-slate-400"> / month</span></p>
              <p className="mt-2 text-sm text-slate-300">About ₹{perStudent} per student per month. Every module and your branded apps included.</p>
            </>
          ) : (
            <>
              <p className="text-sm font-bold text-slate-400">More than 1,000 students</p>
              <p className="mt-1 text-3xl font-black">Custom quote</p>
              <p className="mt-2 text-sm text-slate-300">Larger schools and groups get a quote for their size, with the same complete set of modules.</p>
            </>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" onClick={() => openDemo('plan-estimator')} className="btn-primary">{fits ? 'Book a free demo' : 'Get my quote'} <ArrowRight size={16} /></button>
            <Link href="/pricing" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold hover:bg-white/10">See pricing</Link>
          </div>
        </div>
      </div>
      <div>
        <p className="text-sm font-black uppercase tracking-[.14em] text-orange-700">Included, no per-module charges</p>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {included.map((x) => (
            <li key={x} className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-slate-800 ring-1 ring-orange-100"><CheckCircle2 size={17} className="shrink-0 text-orange-500" /> {x}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
