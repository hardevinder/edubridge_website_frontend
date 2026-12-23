import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, BellRing, Check, Sparkles } from 'lucide-react';
import { Phone, SampleTag } from './ui';

const stats = [
  ['Examination halls', 12], ['Invigilators required', 16], ['Assigned', 14], ['Teachers free', 23], ['In reserve', 3], ['Papers this week', 9],
];
const halls = [
  ['Hall A', 'Mathematics', 'Ms. Fernandes', 'Accepted', 100],
  ['Hall B', 'Mathematics', 'Mr. Reddy', 'Accepted', 100],
  ['Room 204', 'Physics', 'Ms. Rao', 'Waiting', 60],
  ['Room 207', 'Accountancy', null, 'Unassigned', 0],
];
const statusTone = { Accepted: 'bg-emerald-100 text-emerald-900', Waiting: 'bg-amber-100 text-amber-900', Unassigned: 'bg-rose-100 text-rose-900' };

// Hero preview. The one open hall can be filled, so the first thing a visitor does is assign a duty.
export default function HeroConsole() {
  const [filled, setFilled] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const rows = halls.map((h) => (h[2] ? h : filled ? ['Room 207', 'Accountancy', 'Mr. Sethi', 'Waiting', 60] : h));

  return (
    <div className="relative min-w-0 pb-6 lg:pb-36">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-4 py-3">
          <p className="mr-auto text-sm font-black text-slate-950">Examination control</p><SampleTag />
        </div>
        <dl className="grid grid-cols-3 gap-px bg-slate-200 sm:grid-cols-6">
          {stats.map(([k, v]) => (
            <div key={k} className="flex flex-col justify-between bg-white px-3 py-2.5">
              <dt className="text-[11px] font-semibold leading-4 text-slate-500">{k}</dt>
              <dd className="mt-1 text-xl font-black tabular-nums text-slate-950">{k === 'Assigned' && filled ? 15 : k === 'Teachers free' && filled ? 22 : v}</dd>
            </div>
          ))}
        </dl>
        <div className="p-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600"><span>Duty coverage</span><span className="tabular-nums">{filled ? 15 : 14} of 16</span></div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100"><motion.div className="h-full rounded-full bg-orange-600" initial={{ width: '40%' }} animate={{ width: filled ? '93.75%' : '87.5%' }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} /></div>
          <ul className="mt-4 divide-y divide-slate-100">
            {rows.map(([hall, paper, who, st]) => (
              <li key={hall} className="grid grid-cols-[1fr_auto] items-center gap-x-3 py-2 sm:grid-cols-[6rem_1fr_auto]">
                <p className="text-sm font-black text-slate-950">{hall}</p>
                <p className="order-3 col-span-2 text-xs text-slate-600 sm:order-none sm:col-span-1 sm:text-sm">{paper}{who ? `, ${who}` : ''}</p>
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${statusTone[st]}`}>{st}</span>
              </li>
            ))}
          </ul>
          <div aria-live="polite" className={`mt-3 rounded-2xl p-3 lg:mr-[13.5rem] ${filled ? 'bg-emerald-50' : 'bg-orange-50'}`}>
            {filled ? (
              <p className="flex items-start gap-2 text-sm font-semibold leading-5 text-emerald-900"><Check size={16} className="mt-0.5 shrink-0" /> Mr. Sethi assigned to Room 207. No conflicts, one hall still open elsewhere.</p>
            ) : (
              <>
                <p className="flex items-start gap-2 text-sm font-semibold leading-5 text-orange-950"><AlertTriangle size={16} className="mt-0.5 shrink-0 text-orange-700" /> Room 207 has no invigilator.</p>
                <p className="mt-1 text-xs leading-5 text-slate-700"><Sparkles size={12} className="mr-1 inline text-orange-700" />Suggested: Mr. Sethi. Teaches History, no overlapping duty, 2 earlier duties.</p>
                <button type="button" onClick={() => setFilled(true)} className="mt-2 min-h-[36px] rounded-full bg-slate-950 px-4 text-xs font-bold text-white transition hover:bg-slate-800">Assign Mr. Sethi</button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 lg:absolute lg:-right-3 lg:bottom-0 lg:mt-0 lg:w-[220px]">
        <Phone label="Teacher app preview, sample data">
          <p className="flex items-center gap-1.5 text-[11px] font-bold text-orange-800"><BellRing size={12} /> Invigilation Duty Assigned</p>
          <div className="mt-2 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-black text-slate-950">Physics</p>
            <p className="text-xs leading-5 text-slate-600">Room 204, main invigilator<br />Tomorrow, 9:00 AM – 12:00 PM</p>
            <button type="button" onClick={() => setAccepted(true)} disabled={accepted} className={`mt-2 min-h-[36px] w-full rounded-xl text-xs font-bold text-white ${accepted ? 'bg-emerald-700' : 'bg-[#cc4a10] hover:bg-[#b8400c]'}`}>{accepted ? 'Duty accepted' : 'Accept duty'}</button>
          </div>
          <p className="mt-2 text-center text-[11px] font-semibold text-slate-500">Sample data</p>
        </Phone>
      </div>
    </div>
  );
}
