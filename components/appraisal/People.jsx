import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Lock, Pause, Play } from 'lucide-react';
import { compare, factors, policies, sources } from '../../data/appraisal';
import { Truth } from '../tasks/ui';
import { Face, H, Rows, Table, Wheel, color, line, panel, pick, show, solid } from './ui';
import { NOW, byId, evidence, factorById, insight, overall, pct, team } from './store';
import s from '../../styles/Appraisal.module.css';

/* ---------- School and college ---------- */
const kinds = {
  school: { text: 'A school looks at the classroom day: teaching, plans, syllabus, examinations, and everything teachers do for assemblies, houses and events.', list: [['Classroom teaching', 'Diary and assessments for each class on the timetable'], ['Lesson planning', 'Weekly plans, class by class'], ['Syllabus completion', 'Units due and finished, month by month'], ['Examination duties', 'Halls, answer scripts and marks, each in its own module'], ['Co-scholastic involvement', 'House, assembly, sports and cultural duties'], ['Student mentoring', 'Added as an approved contribution'], ['Departmental work', 'Tasks and events from the department']] },
  college: { text: 'A college looks at workload first: lectures, practicals and tutorials, then course progress, internal assessment and institutional work.', list: [['Lectures and practicals', 'Counted from the college timetable'], ['Academic workload', 'Weekly hours against the target set for each teacher'], ['Course progress', 'Units due and finished in each course'], ['Examination contribution', 'Internal assessment, duties and marks entry'], ['Departmental work', 'Events, tasks and the annual report'], ['Research and publications', 'Kept in the research module, outside the score'], ['Faculty development', 'A verified record for each teacher is being built']] },
};
export function Kinds({ st, act }) {
  const t = byId[st.id]; const load = t.hours;
  return (
    <div>
      <div className="flex gap-2" role="group" aria-label="School or college appraisal">{[['school', 'School teacher'], ['college', 'College faculty']].map(([x, n]) => <button key={x} type="button" aria-pressed={st.inst === x} onClick={() => act({ type: 'inst', inst: x })} className={pick(st.inst === x)}>{n}</button>)}</div>
      <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>{Object.entries(kinds).map(([x, v]) => <div key={x} hidden={st.inst !== x}><p className="max-w-2xl text-xl leading-8 text-slate-900">{v.text}</p><ul className="mt-5">{v.list.map(([a, b]) => <li key={a} className="grid grid-cols-1 gap-x-6 border-t border-slate-300 py-3 sm:grid-cols-[12rem_1fr]"><b className="text-slate-950">{a}</b><span className="leading-7">{b}</span></li>)}</ul></div>)}</div>
        <div className="space-y-6" data-nosnippet="">
          <img src={`/images/appraisal/${st.inst === 'school' ? 'board' : 'lecture'}-1000.webp`} alt={st.inst === 'school' ? 'A teacher’s chair and desk beside a blackboard in an Indian classroom' : 'Rows of wooden desks in an empty lecture theatre with ceiling fans'} width="1000" height="560" loading="lazy" className="aspect-[16/9] w-full rounded-3xl object-cover" />
          <div className={panel}><div className="flex items-center gap-3"><Face t={t} className="h-12 w-12 rounded-full" /><p className="leading-tight"><b>{t.name}</b><span className="block text-sm text-slate-600">{t.role}</span></p></div>{load ? <><div className="mt-4"><H>Weekly workload, {load[0] + load[1] + load[2]} hours</H><p className="mb-3 text-sm text-slate-600">Target {load[3]} hours</p><Rows max={24} list={[['Lectures', load[0], `${load[0]} h`, '#257de0'], ['Practicals', load[1], `${load[1]} h`, '#00806a'], ['Tutorials', load[2], `${load[2]} h`, '#f2a600']]} /></div></> : <div className="mt-4"><H>This week in class</H><p className="mt-1">{t.classes.length} classes, {t.subjects}, {t.load} class {t.load === 1 ? 'entry' : 'entries'} a day</p><ul className="mt-3 flex flex-wrap gap-2">{t.classes.map((c) => <li key={c} className="rounded-lg bg-slate-100 px-3 py-1.5 font-bold">{c}</li>)}</ul></div>}</div>
        </div>
      </div>
      <div className="mt-9"><Truth>The same nine factors score schools and colleges in the ERP. Workload, research and publications have their own college screens and do not change a performance score.</Truth></div>
    </div>
  );
}

/* ---------- Roles ---------- */
const P = ([a, b]) => (b ? Math.round(pct(a, b)) : 0);
function Director({ st }) {
  const rows = ['school', 'college'].map((inst) => ({ inst, ...team({ ...st, session: NOW, month: -1, inst }) }));
  return <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">{rows.map((d) => <div key={d.inst} className={panel}><H>{d.inst === 'school' ? 'Greenfield Public School' : 'Greenfield College'}</H><p className="mt-3 text-5xl font-black tabular-nums">{d.done} of {d.total}</p><p className="text-slate-600">reviews completed</p><div className="mt-5"><Rows list={[['Lesson plans submitted', P(d.plans), `${P(d.plans)}%`, '#8c1d40'], ['Diary entries', P(d.diary), `${P(d.diary)}%`, '#8c1d40'], ['Evidence coverage', d.coverage, `${d.coverage}%`, '#4b5563']]} /></div><p className="mt-5 border-t border-slate-200 pt-4 font-semibold">Development plans: {d.rows.reduce((a, x) => a + st.goals[x.t.id].length, 0)} goals, {d.rows.reduce((a, x) => a + st.goals[x.t.id].filter((g) => g[1] === 'achieved').length, 0)} achieved</p></div>)}</div>;
}
function Head({ st, act }) {
  const d = team({ ...st, session: NOW, month: -1 }); const open = d.rows.filter((x) => x.ev.ATT.state === 'gap');
  return <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]"><div className={panel}><H>Reviews waiting for you</H><ul className="mt-2">{d.next.map(({ t }) => <li key={t.id} className="flex flex-wrap items-center gap-3 border-t border-slate-200 py-3 first:border-0"><Face t={t} className="h-11 w-11 rounded-full" /><span className="min-w-[9rem] flex-1"><b className="block leading-tight">{t.name}</b><span className="text-sm text-slate-600">Discussion on {st.review[t.id].date}</span></span><a href="#journey" onClick={() => act({ type: 'pick', id: t.id })} className={line}>Open review<span className="sr-only"> of {t.name}</span></a></li>)}{!d.next.length && <li className="py-3">Every review is complete.</li>}</ul></div><div className="space-y-6"><div className={panel}><H>Records to settle first</H>{open.length ? <ul>{open.map(({ t, ev }) => <li key={t.id} className="mt-3"><b>{t.name}</b><p className="text-slate-700">{ev.ATT.gap}</p><button type="button" className={`${solid} mt-2`} onClick={() => act({ type: 'fix', id: t.id, how: 'duty' })}>Mark as official duty<span className="sr-only"> for {t.name}</span></button></li>)}</ul> : <p className="mt-2 flex items-center gap-2 font-bold text-emerald-900"><Check size={18} aria-hidden="true" /> Nothing open</p>}</div><div className={panel}><H>Your controls</H><ul className="mt-2">{['Set the weightage', 'Add a dated exception', 'Rate a duty or a contribution', 'Withdraw an entry, with a reason'].map((x) => <li key={x} className="border-t border-slate-200 py-2 first:border-0">{x}</li>)}</ul></div></div></div>;
}
function Hod({ st }) {
  const dept = st.inst === 'school' ? 'Sciences' : 'Computer Science'; const d = team({ ...st, session: NOW, month: -1 }, { dept }); return <div className={panel}><H>{dept} department</H><div className="mt-4 grid grid-cols-1 gap-8 md:grid-cols-2">{d.rows.map(({ t, ev }) => { const i = insight(t, ev, st.w); return <div key={t.id}><div className="flex items-center gap-3"><Face t={t} className="h-14 w-14 rounded-full" /><p><b className="block text-lg leading-tight">{t.name}</b><span className="text-sm text-slate-600">{t.classes.join(', ')}</span></p></div><div className="mt-4"><Rows list={['PLN', 'SYL', 'DIA'].map((k) => [ev[k].name, ev[k].score, show(ev[k].score), color[factorById[k].group]])} /></div><p className="mt-4 rounded-2xl bg-[var(--tint)] p-3.5 leading-6"><b>Support to offer: </b>{i.steps[0]}</p></div>; })}</div></div>;
}
function Teacher({ st, act }) {
  const t = byId[st.id]; const ev = evidence(t, NOW, -1, st.fix[t.id]); const o = overall(ev, st.w); const [on, setOn] = useState('PLN'); const f = ev[on];
  return <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[300px_1fr]"><div className={panel}><p className="text-center text-lg font-black">My Professional Growth</p><Wheel ev={ev} w={st.w} on={on} size={240}><span className="text-4xl font-black tabular-nums leading-none">{show(o.score)}</span><span className="text-sm text-slate-600">{o.coverage}% evidence</span></Wheel><p className="text-center text-sm text-slate-600">Signed in as {t.name}</p></div><div className="grid gap-6"><div className={panel}><H>How is this calculated?</H><div className="mt-3 flex flex-wrap gap-2">{factors.filter((x) => st.w[x.id] > 0).map((x) => <button key={x.id} type="button" aria-pressed={on === x.id} onClick={() => setOn(x.id)} className={pick(on === x.id)}>{x.name}</button>)}</div><p className="mt-4 text-lg leading-7" aria-live="polite"><b>{show(f.score)}.</b> {f.why} Weight {st.w[on] || 0}%.</p></div><div className="grid grid-cols-1 gap-6 md:grid-cols-2"><div className={panel}><H>My development goals</H><ul className="mt-2">{st.goals[t.id].map(([g, x], i) => <li key={g} className="border-t border-slate-200 py-2.5 first:border-0"><p className="font-semibold leading-snug">{g}</p><button type="button" onClick={() => act({ type: 'goal', id: t.id, i })} className="min-h-[40px] font-bold text-[var(--main)] underline underline-offset-4" aria-label={`${g}: ${x}. Change progress`}>{x[0].toUpperCase() + x.slice(1)}</button></li>)}</ul></div><div className={panel}><H>Feedback shared with me</H><ul className="mt-2">{t.obs.map(([, by, x]) => <li key={x} className="border-t border-slate-200 py-2.5 first:border-0">“{x}” <b className="block text-sm text-slate-600">{by}</b></li>)}</ul></div></div></div></div>;
}
const roles = [
  ['director', 'Director / Management', 'Are reviews happening, and do they lead to development?', Director, 'The ERP gives a team overview for one institution at a time to HR, coordinators, principals and administrators. There is no separate director login for it, and the two-institution view is a demo.'],
  ['principal', 'Principal', 'Set the policy, check the evidence, prepare the report', Head, 'The weightage, dated exceptions, ratings and withdrawals are in the ERP. The review queue is a demo.'],
  ['hod', 'HOD', 'Where does my department need support?', Hod, 'In the ERP, an HOD opens only their own performance record. This department view and HOD observations are a demo of what is being built.'],
  ['teacher', 'Teacher', 'What does my record say, and why?', Teacher, 'Teachers see their own score, factors, trend and AI insight on the web and in the staff app today. Goals and shared feedback are being built.'],
];
export function Roles({ st, act, onPick }) {
  const [on, setOn] = useState('principal');
  return <div><div className="flex flex-wrap gap-2" role="group" aria-label="Choose a role">{roles.map(([k, n]) => <button key={k} type="button" aria-pressed={on === k} onClick={() => { setOn(k); onPick?.(k); }} className={pick(on === k)}>{n}</button>)}</div>{roles.map(([k, , lead, View, note]) => <div key={k} hidden={on !== k} data-role={k}><h3 className="mb-6 mt-9 text-2xl font-black text-slate-950 md:text-3xl">{lead}</h3><div data-nosnippet=""><View st={st} act={act} /></div><div className="mt-7"><Truth>{note}</Truth></div></div>)}</div>;
}

/* ---------- Data flow ---------- */
export function Flow({ st }) {
  const [run, setRun] = useState(true); const live = sources.filter((x) => x[3]); const beside = sources.filter((x) => !x[3]); const L = live.slice(0, 6); const R = live.slice(6); const t = byId[st.id]; const ev = evidence(t, NOW, -1, st.fix[t.id]);
  const Node = ({ x, right }) => <li className="flex flex-1"><Link href={x[2]} className={`flex w-full flex-col justify-center rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-inset ring-white/20 hover:bg-white/20 ${right ? '' : 'lg:text-right'}`}><b className="underline-offset-4 hover:underline">{x[0]}</b><span className="text-[15px] leading-5 text-white/85">{x[1]}</span></Link></li>;
  return (
    <div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_440px_1fr] lg:gap-0">
        <ul className="flex flex-col gap-3">{L.map((x) => <Node key={x[0]} x={x} />)}</ul>
        <div className="relative order-first flex items-center justify-center sm:col-span-2 lg:order-none lg:col-span-1" data-nosnippet="">
          <svg aria-hidden="true" viewBox="0 0 440 600" preserveAspectRatio="none" className={`${s.flow} ${run ? '' : s.stop} absolute inset-0 hidden h-full w-full lg:block`}>{[0, 1, 2, 3, 4, 5].flatMap((i) => [[`M0 ${50 + i * 100}C90 ${50 + i * 100} 60 300 220 300`, i], [`M440 ${50 + i * 100}C350 ${50 + i * 100} 380 300 220 300`, i + 3]]).map(([d, i]) => <g key={d}><path d={d} /><path d={d} pathLength="100" className={s.run} style={{ animationDelay: `${-i * 0.7}s` }} /></g>)}</svg>
          <div className="relative w-full max-w-[290px] rounded-[2rem] bg-white p-5 text-slate-900 shadow-2xl"><Wheel ev={ev} w={policies.erp.w} size={230}><Face t={t} className="h-[74px] w-[74px] rounded-full" /></Wheel><p className="mt-2 text-center text-xl font-black leading-tight">Teacher Performance Profile</p><p className="text-center text-slate-700">Nine factors, no second entry</p></div>
        </div>
        <ul className="flex flex-col gap-3">{R.map((x) => <Node key={x[0]} x={x} right />)}</ul>
      </div>
      <button type="button" onClick={() => setRun(!run)} className="mt-5 hidden min-h-[44px] items-center gap-2 rounded-full px-4 font-bold ring-1 ring-inset ring-white/50 hover:bg-white/10 motion-reduce:!hidden lg:inline-flex">{run ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />} {run ? 'Pause the flow' : 'Play the flow'}</button>
      <h3 className="mt-12 text-2xl font-black">Kept beside the score, in the same ERP</h3><p className="mt-2 max-w-3xl leading-7 text-white/90">These hold useful evidence for a discussion. They do not feed the score automatically; a principal can add an approved rating for such work.</p>
      <ul className="mt-5 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{beside.map(([n, x, href]) => <li key={n} className="border-t border-white/30"><Link href={href} className="group flex min-h-[64px] items-center justify-between gap-3 py-3"><span><b className="group-hover:underline">{n}</b><span className="block text-[15px] text-white/85">{x}</span></span><ArrowRight size={18} aria-hidden="true" className="shrink-0" /></Link></li>)}</ul>
    </div>
  );
}

/* ---------- Before and after ---------- */
export function Compare() {
  return <div className="grid grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-[1fr_1.15fr]"><div className="relative isolate bg-[#2a2320] p-6 text-white md:p-10"><img src="/images/appraisal/pen-1000.webp" alt="A fountain pen writing on lined paper" width="1000" height="750" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" /><h3 className="text-2xl font-black">Traditional appraisal</h3><ul className="mt-5 space-y-4 text-lg leading-7">{compare.map(([a]) => <li key={a} className="border-t border-white/35 pt-4">{a}</li>)}</ul></div><div className="bg-white p-6 md:p-10"><h3 className="text-2xl font-black text-[var(--main)]">With EduBridge ERP</h3><ul className="mt-5 space-y-4 text-lg font-bold leading-7 text-slate-950">{compare.map(([, b]) => <li key={b} className="flex items-start gap-3 border-t border-slate-300 pt-4"><Check aria-hidden="true" size={22} className="mt-0.5 shrink-0 text-emerald-700" />{b}</li>)}</ul></div></div>;
}

/* ---------- Privacy ---------- */
const access = [['Teacher', 'Their own score, factors, records and insight', 'Any colleague’s record'], ['HOD', 'Their own record', 'The department’s scores'], ['HR, coordinator, principal, administrator', 'Teachers of their own school, weightage, exceptions and ratings', 'Staff of another school'], ['Students and parents', 'Nothing in this module', 'Every score and report']];
export function Privacy() {
  return <div><Table label="Who can open what" head={['Login', 'Can open', 'Stays closed']} rows={access} /><ul className="mt-10 grid grid-cols-1 gap-x-12 md:grid-cols-2">{[['Every change leaves a record', 'New weightage, dated exceptions, ratings and withdrawals are stored with the person who made them.'], ['Manual changes have a limit', 'A manual adjustment needs a written reason and cannot move a month by more than 10 points in total.'], ['Nothing is quietly deleted', 'A wrong entry is withdrawn with a reason. The original stays in the audit record.'], ['Support for a decision, not the decision', 'EduBridge does not recommend an increment, a promotion or any action against a teacher.']].map(([a, b]) => <li key={a} className="border-t border-slate-300 py-4"><h3 className="flex items-center gap-2 text-lg font-black text-slate-950"><Lock size={18} aria-hidden="true" className="text-[var(--main)]" />{a}</h3><p className="mt-1 leading-7">{b}</p></li>)}</ul></div>;
}
