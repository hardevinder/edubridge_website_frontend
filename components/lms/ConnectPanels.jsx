import { useState } from 'react';
import Link from 'next/link';
import { BellRing, Check, Paperclip, Video } from 'lucide-react';
import { Phone, SampleTag, Tabs } from '../invigilation/ui';
import { diary, joiners, roles } from '../../data/lms';
import s from '../../styles/Lms.module.css';

const LEN = 40;
// Default rule in the ERP: present at 75% of the class time, partial below that. The school can change it.
export function OnlineClass() {
  const [matched, setMatched] = useState(false);
  const [ended, setEnded] = useState(false);
  const status = (j) => (!j.ok && !matched ? 'Not matched' : j.min / LEN >= 0.75 ? 'Present' : 'Partial');
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/10">
      <div className="flex flex-wrap items-center gap-3 bg-slate-950 p-5 text-white md:px-7"><Video size={22} className="text-orange-300" aria-hidden="true" /><div className="mr-auto"><p className="font-black">Science revision, Class 8 A</p><p className="text-sm text-slate-300">Zoom, 5:00 pm, {LEN} minutes</p></div><SampleTag dark /></div>
      <div className="p-5 md:p-7">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">{joiners.map((j) => <li key={j.id} className="grid aspect-[4/3] place-items-center rounded-xl bg-slate-800 p-2 text-center text-sm font-bold text-white">{j.ok || !matched ? j.name : j.real}</li>)}</ul>
        {!ended ? <div className="mt-5 min-h-[245px]"><p className="leading-7">The class is live. Students joined from the app or the web.</p><button type="button" onClick={() => setEnded(true)} className="btn-primary mt-4">End class and see attendance</button></div> : (
          <div className={`${s.pop} mt-5 min-h-[245px]`} role="status"><ul>{joiners.map((j) => { const st = status(j); return <li key={j.id} className="flex flex-wrap items-center gap-x-4 border-t border-slate-200 py-2.5"><b className="flex-1 text-slate-950">{j.ok || !matched ? j.name : j.real}</b><span className="tabular-nums">{j.min} min</span><b className={`w-28 text-right ${st === 'Present' ? 'text-emerald-800' : 'text-amber-800'}`}>{st}</b></li>; })}</ul>{!matched ? <button type="button" onClick={() => setMatched(true)} className="mt-3 min-h-[44px] rounded-full bg-slate-950 px-5 text-sm font-bold text-white">Match “iPhone (2)” to Zoya Khan</button> : <button type="button" onClick={() => { setMatched(false); setEnded(false); }} className="mt-3 min-h-[44px] font-bold text-orange-800 underline underline-offset-4">Start again</button>}</div>)}
      </div>
    </div>
  );
}

export function DiaryPhone() {
  const [id, setId] = useState('HOMEWORK');
  const [ack, setAck] = useState([]);
  const d = diary.find((x) => x.id === id);
  const on = ack.includes(id);
  return (
    <div className="grid items-center gap-8 sm:grid-cols-[290px_1fr]">
      <Phone label="Diary in the student login, sample data">
        <p className="flex items-center gap-2 rounded-xl bg-slate-950 p-3 text-sm font-bold text-white"><BellRing size={16} className="text-orange-300" aria-hidden="true" /> New diary entry</p>
        <div key={id} className={`${s.pop} mt-3 min-h-[250px] rounded-xl bg-white p-4 ring-1 ring-slate-200`}><p className="text-sm font-bold text-orange-800">{d.label}</p><p className="text-lg font-black text-slate-950">{d.title}</p><p className="mt-1 leading-7">{d.text}</p>{d.file && <p className="mt-3 flex items-center gap-1.5 text-sm font-bold"><Paperclip size={15} aria-hidden="true" /> {d.file}</p>}</div>
        <button type="button" aria-pressed={on} onClick={() => setAck(on ? ack.filter((x) => x !== id) : [...ack, id])} className={`mt-3 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl font-bold ${on ? 'bg-emerald-100 text-emerald-900' : 'bg-[#cc4a10] text-white'}`}>{on && <Check size={18} aria-hidden="true" />} {on ? 'Acknowledged' : 'Acknowledge'}</button>
      </Phone>
      <div><p className="font-black text-slate-950">What the teacher sent</p><ul className="mt-2">{diary.map((x) => <li key={x.id}><button type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)} className={`flex min-h-[60px] w-full items-center justify-between gap-3 rounded-xl px-4 text-left ${x.id === id ? 'bg-orange-200/70' : 'hover:bg-orange-100'}`}><span><b className="block text-slate-950">{x.label}</b><span className="text-sm">{x.to}</span></span><span role="status" className="text-sm font-bold">{ack.includes(x.id) ? 'Read' : 'Waiting'}</span></button></li>)}</ul><p className="mt-3 text-sm leading-6">Acknowledging is done from the web login today.</p></div>
    </div>
  );
}

export function RoleDesk() {
  const [id, setId] = useState('teacher');
  return (
    <div>
      <Tabs tabs={roles} value={id} onChange={setId} label="Choose a role" idBase="lms-role" />
      <div role="tabpanel" id="lms-role-panel" aria-labelledby={`lms-role-tab-${id}`} className="mt-6">
        {roles.map((r) => <div key={r.id} hidden={r.id !== id}><div className="grid overflow-hidden rounded-3xl border border-slate-200 lg:grid-cols-[1.3fr_.7fr]"><div className="p-6 md:p-9"><h3 className="text-2xl font-black text-slate-950 md:text-3xl">{r.head}</h3><p className="mt-1 font-semibold text-orange-800">{r.where}</p><ul className="mt-5 grid gap-x-8 sm:grid-cols-2">{r.does.map((x) => <li key={x} className="flex gap-2.5 border-t border-slate-200 py-3 leading-7"><Check size={18} className="mt-1 shrink-0 text-orange-700" aria-hidden="true" />{x}</li>)}</ul><Link href={r.href} className="mt-3 inline-flex min-h-[44px] items-center font-bold text-orange-800 underline decoration-orange-300 underline-offset-4">{r.link}</Link></div><div className="bg-slate-950 p-6 text-white md:p-9"><div className="flex items-center justify-between gap-3"><p className="font-black">{r.view[0]}</p><SampleTag dark /></div><dl className="mt-3">{r.view[1].map(([k, v]) => <div key={k} className="flex flex-col-reverse border-t border-white/20 py-3.5"><dt className="text-slate-300">{k}</dt><dd className="text-2xl font-black text-orange-300">{v}</dd></div>)}</dl></div></div></div>)}
      </div>
    </div>
  );
}
