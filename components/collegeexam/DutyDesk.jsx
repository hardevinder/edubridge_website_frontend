import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { Phone, SampleTag } from '../invigilation/ui';
import s from '../../styles/CollegeExam.module.css';

const people = [['Prof. Das', 'Computer Science'], ['Dr. Roy', 'Science'], ['Dr. Pillai', 'Commerce'], ['Dr. Khanna', 'Science'], ['Prof. Sen', 'Commerce']];
const slots = [
  { id: 'a1', hall: 'Hall A', shift: 'Morning', time: '9:30 am', paper: 'Data Structures' },
  { id: 'b1', hall: 'Hall B', shift: 'Morning', time: '9:30 am', paper: 'Organic Chemistry' },
  { id: 'a2', hall: 'Hall A', shift: 'Afternoon', time: '2:00 pm', paper: 'Corporate Accounting' },
];
const roll = [['Aanya S.', '01'], ['Dev R.', '02'], ['Fatima N.', '03'], ['Kabir M.', '04']];
const states = ['Present', 'Absent', 'Late'];
const first = { a1: { who: 'Prof. Das', st: 'Accepted' }, b1: { who: 'Dr. Roy', st: 'Waiting' }, a2: { who: '', st: 'Not assigned' } };
const tone = { Accepted: 'bg-emerald-100 text-emerald-900', Waiting: 'bg-amber-100 text-amber-950', Declined: 'bg-rose-100 text-rose-900', 'Not assigned': 'bg-slate-200 text-slate-900' };

export default function DutyDesk() {
  const [duty, setDuty] = useState(first);
  const [cur, setCur] = useState('b1');
  const [msg, setMsg] = useState('Assign Hall A for the afternoon. Try giving two halls to one person in the same shift.');
  const [att, setAtt] = useState({});
  const slot = slots.find((x) => x.id === cur); const d = duty[cur];
  const assign = (id, who) => {
    const me = slots.find((x) => x.id === id);
    const clash = who && slots.find((x) => x.id !== id && x.shift === me.shift && duty[x.id].who === who && duty[x.id].st !== 'Declined');
    if (clash) { setMsg(`${who} already has ${clash.hall} in the ${me.shift.toLowerCase()} shift. The duty was refused.`); return; }
    setDuty((x) => ({ ...x, [id]: { who, st: who ? 'Waiting' : 'Not assigned' } })); setCur(id); setAtt({}); setMsg(who ? `${who} gets an alert for ${me.hall}, ${me.shift.toLowerCase()} shift.` : `${me.hall} has no invigilator.`);
  };
  const reply = (st) => { setDuty((x) => ({ ...x, [cur]: { ...x[cur], st } })); setMsg(st === 'Accepted' ? `${d.who} accepted ${slot.hall}.` : `${d.who} declined ${slot.hall}: “I am at another college that day.” Choose someone else.`); };
  const count = states.map((x) => roll.filter(([n]) => att[n] === x).length);
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_290px]">
      <div className="min-w-0 rounded-3xl bg-white p-4 shadow-xl shadow-slate-900/10 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-black text-slate-950">Duty chart, 23 November</h3><SampleTag /></div>
        <ul className="mt-4">{slots.map((x) => { const y = duty[x.id]; return (
          <li key={x.id} className={`grid items-center gap-x-5 gap-y-2 border-t border-slate-200 px-2 py-4 sm:grid-cols-[1fr_1.2fr_auto] ${x.id === cur ? 'bg-orange-50' : ''}`}>
            <button type="button" aria-pressed={x.id === cur} onClick={() => { setCur(x.id); setAtt({}); }} className="min-h-[44px] text-left"><b className="block text-slate-950 underline decoration-slate-300 underline-offset-4">{x.hall}, {x.shift.toLowerCase()}</b><span className="text-sm">{x.paper}</span></button>
            <label className="text-xs font-bold text-slate-600">Faculty member<select className={`${s.field} mt-1 text-sm`} value={y.who} onChange={(e) => assign(x.id, e.target.value)}><option value="">Choose</option>{people.map(([n, dep]) => <option key={n} value={n}>{n}, {dep}</option>)}</select></label>
            <span className={`w-fit rounded-full px-3 py-1 text-sm font-bold ${tone[y.st]}`}>{y.st}</span>
          </li>); })}</ul>
        <p role="status" className="mt-4 min-h-[3rem] border-t border-slate-200 pt-4 font-bold leading-6 text-slate-950">{msg}</p>
      </div>
      <Phone label="Invigilator screen on a phone"><p className="text-sm">{d.who || 'No one assigned'}</p><h3 className="text-xl font-black text-slate-950">My Duty</h3>
        {!d.who ? <p className="mt-3 border-t border-slate-200 py-8 text-center font-semibold">Assign a faculty member first.</p> : <div key={cur + d.who + d.st} className={s.pop}>
          <div className="mt-3 rounded-2xl bg-slate-950 p-4 text-white"><b className="text-lg">{slot.hall}</b><p>{slot.time}, {slot.paper}</p></div>
          {d.st === 'Waiting' && <div className="mt-3 grid grid-cols-2 gap-2"><button type="button" onClick={() => reply('Accepted')} className="inline-flex min-h-[46px] items-center justify-center gap-1 rounded-full bg-emerald-700 font-bold text-white"><Check size={17} aria-hidden="true" /> Accept</button><button type="button" onClick={() => reply('Declined')} className="inline-flex min-h-[46px] items-center justify-center gap-1 rounded-full bg-slate-200 font-bold text-slate-950"><X size={17} aria-hidden="true" /> Decline</button></div>}
          {d.st === 'Declined' && <p className="mt-3 text-center font-semibold">You declined this duty.</p>}
          {d.st === 'Accepted' && <div className="mt-3"><p className="text-sm font-bold text-slate-950">Hall attendance</p><ul>{roll.map(([n, r]) => <li key={n} className="border-t border-slate-200 py-2"><p className="text-sm"><b className="text-slate-950">{n}</b> Roll {r}</p><div role="group" aria-label={`Attendance for ${n}`} className="mt-1 grid grid-cols-3 gap-1">{states.map((z) => <button key={z} type="button" aria-pressed={att[n] === z} onClick={() => setAtt((q) => ({ ...q, [n]: z }))} className={`min-h-[44px] rounded-md text-xs font-bold ${att[n] === z ? 'bg-slate-950 text-white' : 'bg-slate-200 text-slate-900'}`}>{z}</button>)}</div></li>)}</ul><p role="status" className="border-t border-slate-200 pt-2 text-sm font-bold text-slate-950">{count[0]} present, {count[1]} absent, {count[2]} late</p></div>}
        </div>}
      </Phone>
    </div>
  );
}
