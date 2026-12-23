import { useState } from 'react';
import { CalendarDays, ClipboardCheck, DoorOpen, FileStack, UserRound } from 'lucide-react';
import { Phone, SampleTag } from './ui';

const upcoming = [['Tomorrow', 'Physics', 'Room 204', '9:00 AM – 12:00 PM', 'Main'], ['Friday', 'Hindi', 'Hall B', '1:00 PM – 4:00 PM', 'Main'], ['Tuesday', 'Economics', 'Hall A', '9:00 AM – 12:00 PM', 'Reserve']];

export default function TeacherDuty() {
  const [status, setStatus] = useState('assigned');
  const [reason, setReason] = useState('');
  const text = { assigned: 'Waiting for your reply', declining: 'Waiting for your reply', accepted: 'Accepted', declined: 'Declined' }[status];
  return (
    <div className="grid min-w-0 items-center gap-8 md:grid-cols-[1fr_290px]">
      <div className="order-2 min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 md:order-1">
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-5 py-4"><p className="mr-auto font-black text-slate-950">Ms. Rao, on desktop</p><SampleTag concept /></div>
        <ul className="divide-y divide-slate-100 px-5">
          {upcoming.map(([d, p, h, t, r], i) => (
            <li key={d} className="grid gap-x-3 gap-y-0.5 py-3.5 sm:grid-cols-[5rem_1fr_auto] sm:items-center text-sm">
              <b className="text-slate-950">{d}</b><span className="leading-5 text-slate-700"><b className="block text-slate-950">{p}</b>{h}, {t}</span>
              <span className="text-xs font-bold text-slate-600">{i === 0 ? text : `${r} duty`}</span>
            </li>
          ))}
        </ul>
        <p className="border-t border-slate-200 bg-slate-50 px-5 py-3 text-sm leading-6 text-slate-600">Teachers use the mobile app for duties today. A desktop duty page like this one is planned. The examination team already works on the web.</p>
      </div>
      <div className="order-1 md:order-2">
        <Phone label="My Invigilation Duties in the teacher app, sample data">
          <p className="px-1 text-base font-black text-slate-950">My Invigilation Duties</p>
          <div className="mt-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <p className="text-xs font-bold text-orange-800">Half-Yearly Examination</p>
            <p className="text-xl font-black text-slate-950">Physics</p>
            <ul className="mt-2 grid gap-1.5 text-[13px] font-semibold text-slate-700">
              {[[CalendarDays, 'Tomorrow, 9:00 AM – 12:00 PM'], [DoorOpen, 'Room 204, 22 students'], [UserRound, 'Main invigilator']].map(([Icon, t]) => <li key={t} className="flex items-center gap-2"><Icon size={15} className="text-slate-500" /> {t}</li>)}
            </ul>
            <div aria-live="polite">
              {status === 'assigned' && <div className="mt-3 grid gap-2"><button type="button" onClick={() => setStatus('accepted')} className="min-h-[44px] rounded-xl bg-[#cc4a10] text-sm font-bold text-white">Accept duty</button><button type="button" onClick={() => setStatus('declining')} className="min-h-[44px] rounded-xl bg-slate-100 text-sm font-bold text-slate-800">Unable to attend</button></div>}
              {status === 'declining' && <div className="mt-3 grid gap-2"><label className="text-xs font-bold text-slate-700">Reason (required)<select value={reason} onChange={(e) => setReason(e.target.value)} className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-2 text-sm"><option value="">Choose a reason</option><option>Medical appointment</option><option>Family emergency</option><option>Other official duty</option></select></label><button type="button" disabled={!reason} onClick={() => setStatus('declined')} className="min-h-[44px] rounded-xl bg-slate-950 text-sm font-bold text-white disabled:bg-slate-200 disabled:text-slate-600">Send to examination team</button></div>}
              {status === 'accepted' && <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm font-bold leading-5 text-emerald-900">Duty accepted. Hall attendance opens on exam day.</p>}
              {status === 'declined' && <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm font-bold leading-5 text-amber-950">Declined: {reason.toLowerCase()}. The examination team can now pick a replacement.</p>}
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs font-bold text-slate-700">{[[ClipboardCheck, 'Hall attendance'], [FileStack, 'Script handover']].map(([Icon, t]) => <span key={t} className={`rounded-xl bg-white p-3 ring-1 ring-slate-200 ${status === 'accepted' ? '' : 'opacity-60'}`}><Icon size={18} className="mx-auto mb-1 text-slate-600" />{t}</span>)}</div>
          {(status === 'accepted' || status === 'declined') && <button type="button" onClick={() => { setStatus('assigned'); setReason(''); }} className="mt-2 min-h-[36px] w-full text-xs font-bold text-slate-600 underline">Try again</button>}
          <p className="mt-2 text-center text-[11px] font-semibold text-slate-500">Sample data</p>
        </Phone>
      </div>
    </div>
  );
}
