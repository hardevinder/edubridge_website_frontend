import { useState } from 'react';
import { Search } from 'lucide-react';
import { SampleTag, StatusTag, Tabs, panelProps } from '../invigilation/ui';
import { analytics, campuses, meetingLengths, roles, sampleVisits } from '../../data/visitorManagement';
import { Columns, Pass, Rows, Status } from './parts';
import s from '../../styles/Visitor.module.css';

const choice = (on) => `min-h-[44px] rounded-full px-5 text-sm font-bold ${on ? 'bg-[#cc4a10] text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`;

// What each person sees after the host answers.
export function HostReply() {
  const [r, setR] = useState('Accept');
  const yes = r === 'Accept';
  const cols = [
    ['Reception, on the web', [['10:12', 'Request sent to Mr. Bedi'], ['10:15', yes ? 'Accepted by Mr. Bedi' : 'Declined by Mr. Bedi']], yes ? 'Print the pass and send Meera K. in.' : 'Tell Meera K. and suggest another day.'],
    ['Mr. Bedi, in the staff app', [['10:12', 'Meera K. wants to meet you: admission enquiry'], ['10:15', yes ? 'You accepted' : 'You declined']], yes ? 'Start Meeting is now available.' : 'Nothing more to do.'],
    ['At the gate', [['10:12', 'Status: Checked in'], ['10:15', yes ? 'Status: Inside' : 'Status: Cancelled']], yes ? 'The visit has an accepted host.' : 'No accepted host for this visit.'],
  ];
  return (
    <div className="rounded-3xl bg-white p-5 shadow-xl shadow-slate-900/10 md:p-8">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Host’s answer"><p className="mr-2 font-bold text-slate-800">If Mr. Bedi answers</p>{['Accept', 'Decline'].map((x) => <button key={x} type="button" aria-pressed={r === x} onClick={() => setR(x)} className={choice(r === x)}>{x}</button>)}<span className="ml-auto"><SampleTag /></span></div>
      <div className="mt-7 grid gap-8 md:grid-cols-3" aria-live="polite">{cols.map(([t, ev, next]) => <div key={t}><h3 className="border-b-2 border-slate-950 pb-2 font-black text-slate-950">{t}</h3><ol>{ev.map(([at, x]) => <li key={at + x} className={`${s.pop} grid grid-cols-[3.25rem_1fr] border-b border-slate-200 py-3`}><time className="text-sm font-bold tabular-nums text-orange-800">{at}</time><span className="font-semibold leading-6 text-slate-900">{x}</span></li>)}</ol><p className="mt-3 text-sm leading-6 text-slate-700">{next}</p></div>)}</div>
    </div>
  );
}

export function PassStates() {
  const [st, setSt] = useState('Inside');
  return (
    <div>
      <Pass name="Meera K." no="VST-2026-000418" purpose="Admission enquiry" host="Mr. Bedi, counsellor" date="14 July 2026, 10:15 am" status={st} code className="ring-1 ring-slate-200" />
      <div className="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Pass status">{['Inside', 'Checked out', 'Cancelled'].map((x) => <button key={x} type="button" aria-pressed={st === x} onClick={() => setSt(x)} className={choice(st === x)}>{x}</button>)}</div>
      <p className="mx-auto mt-4 max-w-xs text-center text-sm leading-6 text-slate-700">Concept design with sample data. The code cannot be scanned, and today’s PDF pass does not print one.</p>
    </div>
  );
}

const visitRow = (v, extra) => <li key={v.no} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-200 py-3"><div className="min-w-[9rem] flex-1"><p className="font-bold text-slate-950">{v.name}</p><p className="text-sm text-slate-600">{v.purpose}{extra ? `, ${v.host}` : ''}</p></div><Status>{v.status}</Status></li>;
const tiles = (items) => <dl className="grid grid-cols-3 gap-4 pb-5">{items.map(([k, v]) => <div key={k}><dd className="text-3xl font-black text-slate-950">{v}</dd><dt className="text-sm leading-5 text-slate-600">{k}</dt></div>)}</dl>;
const previews = {
  desk: () => <>{tiles([['Visitors listed', 5], ['Inside', 1], ['Waiting', 1]])}<ul>{sampleVisits.slice(0, 4).map((v) => visitRow(v, true))}</ul></>,
  gate: () => <div className="text-center"><p className="text-sm font-bold text-slate-600">Visit VST-2026-000417</p><p className="mt-3 text-4xl font-black text-emerald-800">Host accepted</p><p className="mt-3 text-lg font-bold text-slate-950">Harpreet S.</p><p className="text-slate-700">To meet Ms. Rao, arrived 10:05 am</p><p className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-slate-950 px-8 font-bold text-white">Check out</p></div>,
  host: () => <><p className="pb-4 text-lg font-black text-slate-950">My Visitors</p><div className="rounded-2xl bg-orange-50 p-4"><p className="font-black text-slate-950">Anil V.</p><p className="text-sm text-slate-700">Interview, physics. ID ending 0000.</p><p className="mt-3 flex gap-2 text-sm font-bold"><span className="rounded-full bg-[#cc4a10] px-5 py-2 text-white">Accept</span><span className="rounded-full border border-slate-400 bg-white px-5 py-2 text-slate-900">Decline</span></p></div><ul className="mt-4">{visitRow({ no: 'a', name: 'Ritu J.', purpose: 'Interview, chemistry', status: 'Meeting done' })}{visitRow({ no: 'b', name: 'Sameer P.', purpose: 'Interview, librarian', status: 'Checked out' })}</ul></>,
  admin: () => <>{tiles([['Main campus', campuses.main.total], ['City campus', campuses.city.total], ['Inside now', campuses.all.inside]])}<ul>{sampleVisits.slice(1, 5).map((v) => visitRow(v, true))}</ul></>,
};
export function RoleTabs() {
  const [id, setId] = useState('desk');
  return (
    <div>
      <Tabs tabs={roles.map((r) => ({ id: r.id, label: r.label }))} value={id} onChange={setId} label="User role" idBase="vrole" />
      <div {...panelProps('vrole', id)} className="mt-6">
        {roles.map((r) => (
          <div key={r.id} hidden={r.id !== id}>
            <div className="grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr]">
              <div><StatusTag status={r.status} /><h3 className="mt-3 text-2xl font-black text-slate-950">{r.label}</h3><p className="mt-3 text-lg leading-8 text-slate-700">{r.intro}</p><ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-slate-800 marker:text-orange-700">{r.does.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div className="rounded-3xl bg-slate-200 p-4 md:p-8"><div className="rounded-2xl bg-white p-5 shadow-lg md:p-7"><div className="mb-4 flex justify-end"><SampleTag concept={r.status === 'planned'} /></div>{previews[r.id]()}</div></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const marks = ['Arrived', 'Meeting started', 'Meeting completed', 'Checked out'];
export function VisitHistory() {
  const [q, setQ] = useState('');
  const [st, setSt] = useState('');
  const [open, setOpen] = useState(sampleVisits[0].no);
  const list = sampleVisits.filter((v) => (!st || v.status === st) && `${v.no} ${v.name} ${v.purpose} ${v.host}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="rounded-3xl bg-white p-5 shadow-xl shadow-slate-900/10 md:p-7">
      <div className="flex flex-wrap items-end gap-3">
        <label className="min-w-[200px] flex-1 text-sm font-bold text-slate-800">Search sample visits<span className="relative mt-1.5 block"><Search size={17} aria-hidden="true" className="absolute left-3.5 top-3.5 text-slate-500" /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try Rao or delivery" autoComplete="off" className="h-12 w-full rounded-xl border border-slate-300 pl-10 pr-3 font-normal placeholder:text-slate-500" /></span></label>
        <label className="text-sm font-bold text-slate-800">Status<select value={st} onChange={(e) => setSt(e.target.value)} className="mt-1.5 block h-12 rounded-xl border border-slate-300 bg-white px-3 font-normal"><option value="">All</option>{['Waiting', 'Inside', 'Checked out', 'Declined'].map((x) => <option key={x}>{x}</option>)}</select></label>
        <SampleTag />
      </div>
      <p className="sr-only" aria-live="polite">{list.length} visits shown</p>
      <ul className="mt-5">
        {list.map((v) => (
          <li key={v.no} className="border-t border-slate-200">
            <button type="button" aria-expanded={open === v.no} onClick={() => setOpen(open === v.no ? '' : v.no)} className="flex min-h-[60px] w-full flex-wrap items-center gap-x-4 gap-y-1 py-3 text-left"><span className="min-w-[9rem] flex-1"><b className="block text-slate-950">{v.name}</b><span className="text-sm text-slate-600">{v.purpose}, {v.host}</span></span><Status>{v.status}</Status></button>
            {open === v.no && <dl className={`${s.pop} grid grid-cols-2 gap-x-3 gap-y-4 pb-5 sm:grid-cols-4`}>{marks.map((m, i) => <div key={m} className={`border-t-4 pt-2 ${v.times[i] ? 'border-[#cc4a10]' : 'border-slate-200'}`}><dt className="text-sm text-slate-600">{m}</dt><dd className="font-black tabular-nums text-slate-950">{v.times[i] ? `${v.times[i]} am` : 'Not yet'}</dd></div>)}</dl>}
          </li>
        ))}
        {!list.length && <li className="border-t border-slate-200 py-6 text-slate-700">No sample visit matches. Clear the search to see all five.</li>}
      </ul>
    </div>
  );
}

const moves = { Issued: ['Issued 12:05 pm', [['Record exit', 'Out'], ['Cancel pass', 'Cancelled']]], Out: ['Left 12:20 pm', [['Record return', 'In']]], In: ['Back 1:10 pm', [['Start again', 'Issued']]], Cancelled: ['Cancelled with a reason', [['Start again', 'Issued']]] };
export function GatePass() {
  const [st, setSt] = useState('Issued');
  const [line, acts] = moves[st];
  return (
    <div className="rounded-3xl bg-white p-6 text-slate-950 md:p-8">
      <div className="flex items-start justify-between gap-3"><div><p className="text-sm font-bold text-orange-800">Student gate pass</p><p className="text-2xl font-black">GP-2026-000107</p></div><SampleTag /></div>
      <p className="mt-4 leading-7 text-slate-700">Kabir A., Class 9-A. Dental appointment, with a parent.</p>
      <ol className="mt-6 grid grid-cols-3 gap-2">{['Issued', 'Out', 'In'].map((x, i) => { const on = st !== 'Cancelled' && i <= ['Issued', 'Out', 'In'].indexOf(st); return <li key={x} className={`border-t-4 pt-2 font-black ${on ? 'border-[#cc4a10]' : 'border-slate-200 text-slate-600'}`}>{x}</li>; })}</ol>
      <p aria-live="polite" className="mt-5 text-lg font-bold">{line}</p>
      <div className="mt-4 flex flex-wrap gap-2">{acts.map(([t, to], i) => <button key={t} type="button" onClick={() => setSt(to)} className={`min-h-[44px] rounded-full px-5 text-sm font-bold ${i ? 'border border-slate-400' : 'bg-slate-950 text-white'}`}>{t}</button>)}</div>
    </div>
  );
}

export function Analytics() {
  const [id, setId] = useState('week');
  const a = analytics[id];
  const total = a.points.reduce((n, p) => n + p[1], 0);
  const top = a.points.reduce((m, p) => (p[1] > m[1] ? p : m));
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/10 md:p-8">
      <div className="flex flex-wrap items-center gap-3"><div className="mr-auto"><Tabs tabs={Object.entries(analytics).map(([k, v]) => ({ id: k, label: v.label }))} value={id} onChange={setId} label="Date range" idBase="range" /></div><SampleTag concept /></div>
      <div {...panelProps('range', id)} className="mt-6">
        <p className="text-xl font-black text-slate-950">{total} visitors. The busiest point was {top[0]}, with {top[1]}.</p>
        <div className="mt-7 grid gap-10 lg:grid-cols-[1.4fr_1fr]"><Columns label={`Visitors ${a.unit}`} points={a.points} /><Rows label="Average meeting length" items={meetingLengths[id]} unit=" min" /></div>
      </div>
    </div>
  );
}
