import { useState } from 'react';
import { Bot, Building2, CheckCheck, ChartNoAxesColumn, Search } from 'lucide-react';
import { SampleTag, Tabs, panelProps } from '../invigilation/ui';
import { approvalQueue, askAi, department, tracker } from '../../data/lessonPlan';
import s from '../../styles/LessonPlan.module.css';

const views = [{ id: 'progress', label: 'Syllabus progress', icon: ChartNoAxesColumn }, { id: 'approve', label: 'Approvals', icon: CheckCheck }, { id: 'dept', label: 'Department', icon: Building2 }, { id: 'ask', label: 'Ask AI', icon: Bot }];
const Bar = ({ v, max }) => <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-slate-200"><div className={`${s.bar} h-full bg-[#cc4a10]`} style={{ width: `${(v / max) * 100}%` }} /></div>;
const th = 'pb-3 pr-4 text-left text-sm font-bold text-slate-600';
const td = 'py-3 pr-4 align-middle';

function Progress() {
  const [subject, setSubject] = useState('');
  const [teacher, setTeacher] = useState('');
  const rows = tracker.filter((r) => (!subject || r[1] === subject) && (!teacher || r[2] === teacher));
  const sum = (i) => rows.reduce((a, r) => a + r[i], 0);
  const pick = (label, v, set, col) => <label className="text-sm font-bold text-slate-800">{label}<select aria-label={label} value={v} onChange={(e) => set(e.target.value)} className={`${s.field} mt-1 block min-w-[170px]`}><option value="">All</option>{[...new Set(tracker.map((r) => r[col]))].map((o) => <option key={o}>{o}</option>)}</select></label>;
  return (
    <div>
      <div className="flex flex-wrap items-end gap-4">{pick('Subject', subject, setSubject, 1)}{pick('Teacher', teacher, setTeacher, 2)}<p role="status" className="ml-auto text-lg font-black text-slate-950">{rows.length ? `${sum(3)} of ${sum(4)} units completed` : 'No syllabus matches both filters'}</p></div>
      <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Syllabus progress by class">
        <table className="w-full min-w-[640px]"><thead><tr><th scope="col" className={th}>Class and subject</th><th scope="col" className={th}>Teacher</th><th scope="col" className={`${th} w-[30%]`}>Units completed</th><th scope="col" className={th}>Worksheets</th><th scope="col" className={th}>Tests</th><th scope="col" className={th}>Average</th></tr></thead>
          <tbody>{rows.map(([c, sub, t, d, n, w, x, a]) => <tr key={c + sub} className="border-t border-slate-200"><th scope="row" className={`${td} text-left font-bold text-slate-950`}>{c}, {sub}</th><td className={td}>{t}</td><td className={td}><span className="mb-1 block text-sm font-bold tabular-nums text-slate-900">{d} of {n}</span><Bar v={d} max={n} /></td><td className={`${td} tabular-nums`}>{w}</td><td className={`${td} tabular-nums`}>{x}</td><td className={`${td} tabular-nums`}>{a}%</td></tr>)}</tbody></table>
      </div>
    </div>
  );
}

function Approvals() {
  const [res, setRes] = useState({});
  const [asking, setAsking] = useState(null);
  const [why, setWhy] = useState('');
  const answer = (id, v) => { setRes((r) => ({ ...r, [id]: v })); setAsking(null); setWhy(''); };
  return (
    <div>
      <p className="leading-7 text-slate-700">Teachers submit the syllabus breakup before the term begins. Approve it, or send it back with a reason they can act on.</p>
      <ul className="mt-4">
        {approvalQueue.map(({ id, title, who, info }) => (
          <li key={id} className="border-t border-slate-200 py-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="min-w-[13rem] flex-1"><h3 className="font-black text-slate-950">{title}</h3><p className="text-sm text-slate-600">{who}. {info}</p></div>
              {res[id] ? <p role="status" className={`${s.pop} rounded-full px-4 py-1.5 text-sm font-bold ${res[id] === 'ok' ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'}`}>{res[id] === 'ok' ? 'Approved' : `Returned: ${res[id]}`}</p> : asking !== id && <><button type="button" onClick={() => answer(id, 'ok')} aria-label={`Approve ${title}`} className="min-h-[44px] rounded-full bg-[#cc4a10] px-5 text-sm font-bold text-white hover:bg-[#b8400c]">Approve</button><button type="button" onClick={() => { setAsking(id); setWhy('Too few periods for revision'); }} aria-label={`Return ${title}`} className="min-h-[44px] rounded-full border border-slate-300 px-5 text-sm font-bold text-slate-900 hover:bg-slate-50">Return</button></>}
            </div>
            {asking === id && <form className={`${s.pop} mt-3 flex flex-wrap items-end gap-3`} onSubmit={(e) => { e.preventDefault(); if (why.trim()) answer(id, why.trim()); }}><label className="min-w-[220px] flex-1 text-sm font-bold text-slate-800">Reason for the teacher<input autoFocus value={why} maxLength={80} onChange={(e) => setWhy(e.target.value)} className={`${s.field} mt-1`} /></label><button type="submit" className="min-h-[48px] rounded-full bg-slate-950 px-5 text-sm font-bold text-white">Send back</button><button type="button" onClick={() => setAsking(null)} className="min-h-[48px] px-3 text-sm font-bold text-slate-700 underline">Cancel</button></form>}
          </li>
        ))}
      </ul>
      {Object.keys(res).length > 0 && <button type="button" onClick={() => setRes({})} className="min-h-[44px] text-sm font-bold text-orange-800 underline underline-offset-4">Start again</button>}
    </div>
  );
}

const Department = () => (
  <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Science and mathematics department">
    <table className="w-full min-w-[560px]"><thead><tr><th scope="col" className={th}>Teacher</th><th scope="col" className={th}>Teaches</th><th scope="col" className={th}>Plans</th><th scope="col" className={`${th} w-[32%]`}>Taught</th><th scope="col" className={th}>Syllabus breakups</th></tr></thead>
      <tbody>{department.map(([n, c, p, d, b]) => <tr key={n} className="border-t border-slate-200"><th scope="row" className={`${td} text-left font-bold text-slate-950`}>{n}</th><td className={td}>{c}</td><td className={`${td} tabular-nums`}>{p}</td><td className={td}><span className="mb-1 block text-sm font-bold tabular-nums text-slate-900">{d} of {p}</span><Bar v={d} max={p} /></td><td className={`${td} tabular-nums`}>{b}</td></tr>)}</tbody></table>
    <p className="mt-4 text-sm leading-6 text-slate-600">A count shows where help may be needed. It does not say how good a lesson was.</p>
  </div>
);

function Ask() {
  const [i, setI] = useState(0);
  const [, a, rows] = askAi[i];
  return (
    <div>
      <div className="flex flex-wrap gap-2">{askAi.map(([q], n) => <button key={q} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-left text-sm font-bold ${n === i ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}><Search size={15} className="shrink-0" aria-hidden="true" />{q}</button>)}</div>
      <div key={i} aria-live="polite" className={`${s.pop} mt-6 max-w-2xl`}><p className="text-xl font-black leading-8 text-slate-950">{a}</p><ul className="mt-3">{rows.map((r) => <li key={r} className="border-t border-slate-200 py-3 font-semibold">{r}</li>)}</ul><p className="mt-2 text-sm text-slate-600">Answers come from saved lesson plan records, for principals and authorised leaders.</p></div>
    </div>
  );
}

export default function LeadershipBoard() {
  const [v, setV] = useState('progress');
  const View = { progress: Progress, approve: Approvals, dept: Department, ask: Ask }[v];
  return (
    <div className="rounded-3xl bg-white p-4 text-slate-800 shadow-2xl shadow-black/30 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3"><div className="min-w-0"><Tabs tabs={views} value={v} onChange={setV} label="Leadership views" idBase="lp-lead" /></div><SampleTag /></div>
      <div {...panelProps('lp-lead', v)} className="mt-6 min-h-[380px] px-1"><View /></div>
    </div>
  );
}
