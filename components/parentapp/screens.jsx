import { useState } from 'react';
import { AlertTriangle, Award, Bell, BookOpenCheck, Bus, CalendarCheck, CalendarDays, CalendarOff, CalendarRange, Check, CheckCircle2, ChevronRight, ClipboardList, Download, FileText, GraduationCap, HeartPulse, IndianRupee, LayoutGrid, Library, LineChart, Megaphone, MessagesSquare, NotebookPen, PartyPopper, Receipt, ScrollText, Send, UserRound, Users, Utensils } from 'lucide-react';
import { useApp } from './context';
import { Crest } from './Crest';
import { TODAY, attendance, calendar, children, dateSheet, dayStatus, groups, inr, months, notices, screens, seniorSheet, statusText, total } from '../../data/parentApp';
import { RouteMap } from './RouteMap';
import s from '../../styles/ParentApp.module.css';

export const icons = { home: LayoutGrid, profile: UserRound, children: Users, alerts: Bell, attendance: CalendarCheck, leave: CalendarOff, homework: NotebookPen, diary: ScrollText, timetable: CalendarRange, lms: GraduationCap, assignments: ClipboardList, library: Library, exams: CalendarDays, results: BookOpenCheck, report: FileText, performance: LineChart, fees: IndianRupee, payments: Receipt, receipt: Download, bus: Bus, notices: Megaphone, holidays: CalendarOff, events: PartyPopper, chat: MessagesSquare, remarks: Award, health: HeartPulse, canteen: Utensils };

const Pad = ({ children: c }) => <div className="space-y-3 p-3.5 text-[13px] leading-5">{c}</div>;
const Card = ({ children: c, className = '' }) => <div className={`rounded-2xl bg-white p-3.5 shadow-sm shadow-slate-900/5 ${className}`}>{c}</div>;
const Title = ({ children: c }) => <p className="px-0.5 pt-1 text-[13px] font-extrabold text-slate-900">{c}</p>;
const tones = { good: 'bg-emerald-100 text-emerald-900', warn: 'bg-amber-100 text-amber-900', bad: 'bg-red-100 text-red-800', plain: 'bg-slate-100 text-slate-700' };
const Pill = ({ tone = 'plain', children: c }) => <span className={`inline-block shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-bold ${tones[tone]}`}>{c}</span>;
const Row = ({ t, sub, end, children: c }) => <div className="flex items-start justify-between gap-3 border-b border-slate-100 py-2.5 last:border-0 last:pb-0 first:pt-0"><div className="min-w-0"><p className="font-bold text-slate-900">{t}</p>{sub && <p className="text-slate-600">{sub}</p>}{c}</div>{end}</div>;
const Main = ({ className = '', ...p }) => <button type="button" {...p} className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--b2)] px-4 font-bold text-white transition hover:bg-[var(--b1)] ${className}`} />;
const Quiet = ({ className = '', ...p }) => <button type="button" {...p} className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[var(--tint)] px-3 text-xs font-bold text-[var(--b1)] ${className}`} />;
const Tip = ({ status }) => <p className="rounded-xl bg-amber-50 p-3 text-xs font-semibold leading-5 text-amber-950">{statusText[status][1]}</p>;
const Avatar = ({ c, big }) => <span aria-hidden="true" className={`flex shrink-0 items-center justify-center rounded-full bg-[var(--tint)] font-black text-[var(--b1)] ${big ? 'h-16 w-16 text-xl' : 'h-10 w-10 text-sm'}`}>{c.first[0]}B</span>;

function ChildChips() {
  const { child, setChild } = useApp();
  return <div className="flex gap-1.5" role="group" aria-label="Choose a child">{children.map((c) => <button key={c.id} type="button" aria-pressed={c.id === child.id} onClick={() => setChild(c.id)} className={`min-h-[36px] flex-1 rounded-full px-2 text-xs font-bold ${c.id === child.id ? 'bg-white text-[var(--b1)]' : 'bg-white/15 text-white'}`}>{c.first}</button>)}</div>;
}

function HomeScreen({ go }) {
  const { child, brand, paid } = useApp();
  const at = attendance(child, TODAY.m);
  const tiles = [['attendance', `${at.pct}%`, 'Attendance this month'], ['homework', child.homework.length, 'Homework to do'], ['fees', paid ? 'All paid' : inr(total(child)), paid ? 'No dues' : 'Due 30 Nov'], ['bus', 'Bus 7', 'Open live map']];
  return (
    <>
      <div className={`${s.head} rounded-b-3xl px-4 pb-4 pt-2 text-white`}>
        <div className="flex items-center gap-3"><Crest size={40} /><div className="min-w-0 flex-1"><p className="truncate text-xs">{brand.name}</p><p className="text-[17px] font-extrabold leading-6">Hello, Ritika</p></div><button type="button" onClick={() => go('alerts')} aria-label="Notifications, 3 new" className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/15"><Bell size={18} aria-hidden="true" /><span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-amber-300" /></button></div>
        <div className="mt-3.5"><ChildChips /></div>
      </div>
      <Pad>
        <button type="button" onClick={() => go('profile')} className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm"><Avatar c={child} /><span className="min-w-0 flex-1"><b className="block text-slate-950">{child.name}</b><span className="text-slate-600">{child.cls}, roll {child.roll}</span></span><Pill tone="good">Present</Pill></button>
        <div className="grid grid-cols-2 gap-2.5">{tiles.map(([id, v, t]) => { const I = icons[id]; return <button key={id} type="button" onClick={() => go(id)} className="rounded-2xl bg-white p-3 text-left shadow-sm transition hover:shadow-md"><I size={18} className="text-[var(--b2)]" aria-hidden="true" /><b className="mt-2 block text-[17px] leading-6 text-slate-950">{v}</b><span className="text-xs text-slate-600">{t}</span></button>; })}</div>
        <Title>Next up</Title>
        <Card><Row t={`${child.assignments[0][0]}`} sub={`${child.assignments[0][1]}, due ${child.assignments[0][2]}`} end={<Pill tone="warn">Pending</Pill>} /><Row t={notices[1][0]} sub="Saturday, 28 November" end={<Pill>PTM</Pill>} /></Card>
        <Quiet className="w-full" onClick={() => go('modules')}>All modules <ChevronRight size={14} aria-hidden="true" /></Quiet>
      </Pad>
    </>
  );
}

const Modules = ({ go }) => <Pad>{groups.map((g) => <div key={g}><Title>{g}</Title><div className="mt-2 grid grid-cols-3 gap-2">{screens.filter((x) => x.group === g && x.id !== 'home').map((x) => { const I = icons[x.id]; return <button key={x.id} type="button" onClick={() => go(x.id)} className="flex min-h-[74px] flex-col items-center justify-center gap-1.5 rounded-xl bg-white px-1 text-center text-[11px] font-bold leading-[14px] text-slate-800 shadow-sm hover:shadow-md"><I size={19} className="text-[var(--b2)]" aria-hidden="true" />{x.label}</button>; })}</div></div>)}</Pad>;

function Profile({ go }) {
  const { child } = useApp();
  return <Pad><Card className="flex items-center gap-3.5"><Avatar c={child} big /><div><p className="text-base font-extrabold text-slate-950">{child.name}</p><p className="text-slate-600">{child.cls}</p><p className="text-slate-600">Admission {child.adm}</p></div></Card><Card>{[['Roll number', child.roll], ['Class teacher', child.teacher], ['House', child.house], ['Date of birth', child.dob], ['Blood group', child.blood], ['Parent', 'Ritika Bansal'], ['Bus route', 'Route 7, Lake Road']].map(([a, b]) => <div key={a} className="flex justify-between gap-3 border-b border-slate-100 py-2 first:pt-0 last:border-0 last:pb-0"><span className="text-slate-600">{a}</span><b className="text-right text-slate-900">{b}</b></div>)}</Card><Quiet className="w-full" onClick={() => go('children')}>Switch child</Quiet></Pad>;
}

function Children({ go }) {
  const { child, setChild, isPaid } = useApp();
  return <Pad><p className="text-slate-600">Linked to this account by the school.</p>{children.map((c) => { const on = c.id === child.id; return <button key={c.id} type="button" aria-pressed={on} onClick={() => { setChild(c.id); go('home'); }} className={`flex w-full items-center gap-3 rounded-2xl border-2 bg-white p-3 text-left ${on ? 'border-[var(--b2)]' : 'border-transparent'}`}><Avatar c={c} /><span className="min-w-0 flex-1"><b className="block text-slate-950">{c.name}</b><span className="block text-slate-600">{c.cls}</span><span className="text-xs text-slate-600">{isPaid(c.id) ? 'No dues' : `Due ${inr(total(c))}`}</span></span>{on && <CheckCircle2 size={20} className="text-[var(--b2)]" aria-hidden="true" />}</button>; })}</Pad>;
}

function Alerts({ go }) {
  const { child, paid } = useApp();
  const list = [...(paid ? [['payments', 'Fee Payment Received', 'Your payment has been received.', 'Just now']] : []), ['homework', 'New diary entry', `${child.homework[0][0]} homework for tomorrow.`, '1:30 pm'], ['notices', 'New Circular', notices[0][0], '10:30 am'], ['attendance', 'Attendance Marked', 'Attendance for 18 November is present.', '8:05 am'], ['bus', 'School Bus Approaching', 'Within 1500 metres of your pickup stop.', '7:15 am'], ['exams', 'Exam Date Sheet Published', 'The Term 2 date sheet is ready.', 'Yesterday'], ['fees', 'Fee Reminder', 'Quarter 3 fees are due on 30 November.', '16 Nov']];
  return <Pad>{list.map(([id, t, x, w]) => { const I = icons[id]; return <button key={t} type="button" onClick={() => go(id)} className="flex w-full gap-3 rounded-2xl bg-white p-3 text-left shadow-sm"><I size={18} className="mt-0.5 shrink-0 text-[var(--b2)]" aria-hidden="true" /><span className="min-w-0 flex-1"><b className="block text-slate-950">{t}</b><span className="block text-slate-600">{x}</span><span className="text-xs text-slate-500">{w}</span></span></button>; })}</Pad>;
}

const marks = { P: ['Present', 'bg-emerald-100 text-emerald-900'], A: ['Absent', 'bg-red-600 text-white'], L: ['Leave', 'bg-amber-200 text-amber-950'], H: ['Holiday', 'bg-sky-100 text-sky-900'], S: ['Sunday', 'text-slate-500'], '': ['Not marked yet', 'text-slate-500'] };
export function Attendance({ go }) {
  const { child } = useApp();
  const [m, setM] = useState(TODAY.m);
  const [day, setDay] = useState(TODAY.d);
  const mo = months[m];
  const at = attendance(child, m);
  const st = dayStatus(child, m, day);
  return (
    <Pad>
      <div className="grid grid-cols-2 gap-1.5 rounded-full bg-slate-200 p-1">{[10, 11].map((x) => <button key={x} type="button" aria-pressed={x === m} onClick={() => { setM(x); setDay(x === TODAY.m ? TODAY.d : 1); }} className={`min-h-[34px] rounded-full text-xs font-bold ${x === m ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-700'}`}>{months[x].name.split(' ')[0]}</button>)}</div>
      <Card>
        <div className="mb-3"><p><b className="text-[26px] leading-7 text-slate-950">{at.pct}%</b><span className="ml-1.5 text-slate-600">present</span></p><p className="mt-0.5 text-xs text-slate-600">{at.P} present, {at.A} absent, {at.L} leave</p></div>
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-slate-500" aria-hidden="true">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i}>{d}</span>)}</div>
        <div className="mt-1 grid grid-cols-7 gap-1">{Array.from({ length: mo.start }, (_, i) => <span key={`x${i}`} />)}{Array.from({ length: mo.days }, (_, i) => i + 1).map((d) => { const k = dayStatus(child, m, d); return <button key={d} type="button" onClick={() => setDay(d)} aria-pressed={d === day} aria-label={`${d} ${mo.name}, ${marks[k][0]}`} className={`flex h-8 flex-col items-center justify-center rounded-lg text-xs font-bold leading-none ${marks[k][1]} ${d === day ? 'ring-2 ring-slate-900' : ''}`}>{d}{'PAL'.includes(k) && k && <span className="mt-0.5 text-[9px]">{k}</span>}</button>; })}</div>
      </Card>
      <Card><p className="font-bold text-slate-950">{day} {mo.name}</p><p className="text-slate-600">{mo.off[day] || marks[st][0]}{st === 'L' ? ', approved by the class teacher' : ''}</p></Card>
      {go && <Quiet className="w-full" onClick={() => go('leave')}>Apply for leave</Quiet>}
    </Pad>
  );
}

function Leave() {
  const { child } = useApp();
  const [sent, setSent] = useState(null);
  const [why, setWhy] = useState('Family function');
  return <Pad>{sent ? <Card className={s.drop}><CheckCircle2 className="text-emerald-700" aria-hidden="true" /><p className="mt-2 text-base font-extrabold text-slate-950">Request sent</p><p className="text-slate-600">{child.first}, 25 and 26 November</p><p className="text-slate-600">{sent}</p><p className="mt-2"><Pill tone="warn">Pending with the class teacher</Pill></p><Quiet className="mt-3" onClick={() => setSent(null)}>Start again</Quiet></Card> : <Card><p className="font-bold text-slate-950">New leave request</p><p className="mt-1 text-slate-600">25 to 26 November 2026, 2 days</p><fieldset className="mt-3"><legend className="mb-1.5 text-xs font-bold text-slate-700">Reason</legend>{['Family function', 'Not well', 'Travelling'].map((r) => <button key={r} type="button" aria-pressed={why === r} onClick={() => setWhy(r)} className={`mb-1.5 mr-1.5 min-h-[36px] rounded-full px-3 text-xs font-bold ${why === r ? 'bg-[var(--b2)] text-white' : 'bg-slate-100 text-slate-700'}`}>{r}</button>)}</fieldset><Main className="mt-2" onClick={() => setSent(why)}>Send request</Main></Card>}<Title>Earlier requests</Title><Card><Row t="One day" sub="Not well" end={<Pill tone="good">Approved</Pill>} /></Card></Pad>;
}

function Homework() {
  const { child } = useApp();
  const [ack, setAck] = useState({});
  return <Pad><p className="text-slate-600">{TODAY.label}</p>{child.homework.map(([sub, x, due]) => { const k = child.id + sub; return <Card key={k}><div className="flex justify-between gap-2"><b className="text-slate-950">{sub}</b><Pill tone="warn">{due}</Pill></div><p className="mt-1.5 text-slate-700">{x}</p><div className="mt-3">{ack[k] ? <p className="flex min-h-[40px] items-center gap-1.5 font-bold text-emerald-800"><Check size={16} aria-hidden="true" /> Acknowledged</p> : <Quiet onClick={() => setAck({ ...ack, [k]: true })}>Acknowledge</Quiet>}</div></Card>; })}</Pad>;
}
const Diary = () => { const { child } = useApp(); return <Pad><p className="text-slate-600">{TODAY.label}</p>{child.notes.map(([k, x]) => <Card key={k}><Pill tone={k === 'Remark' ? 'good' : 'plain'}>{k}</Pill><p className="mt-2 text-slate-800">{x}</p><p className="mt-1.5 text-xs text-slate-500">{child.teacher}</p></Card>)}</Pad>; };
const Timetable = () => { const { child } = useApp(); return <Pad><p className="text-slate-600">{TODAY.label}</p><Card>{child.timetable.map(([t, sub, who], i) => <div key={t} className="flex gap-3 border-b border-slate-100 py-2.5 first:pt-0 last:border-0 last:pb-0"><span className="w-11 shrink-0 font-bold tabular-nums text-[var(--b2)]">{t}</span><span><b className="block text-slate-950">{sub}</b><span className="text-slate-600">{who}</span>{i === 3 && <span className="block text-xs font-bold text-amber-800">Substitute today</span>}</span></div>)}</Card></Pad>; };
const Lms = ({ go }) => { const { child } = useApp(); return <Pad><Card><p className="text-xs font-bold text-[var(--b2)]">This week’s learning plan</p><p className="mt-1 text-base font-extrabold leading-6 text-slate-950">{child.plan[0]}</p><p className="mt-1 text-slate-700">{child.plan[1]}</p></Card><Title>Study material</Title><Card>{child.resources.map(([t, k]) => <Row key={t} t={t} end={<Pill>{k}</Pill>} />)}</Card><Title>Online class</Title><Card><Row t="Doubt-clearing session" sub="Thursday, 5:00 pm on Zoom" end={<Pill>Upcoming</Pill>} /></Card><Quiet className="w-full" onClick={() => go('assignments')}>See assignments</Quiet></Pad>; };
const Assignments = () => { const { child } = useApp(); return <Pad>{child.assignments.map(([t, sub, due, st]) => <Card key={t}><div className="flex items-start justify-between gap-2"><b className="text-slate-950">{t}</b><Pill tone={{ Pending: 'warn', Graded: 'good' }[st]}>{st}</Pill></div><p className="mt-1 text-slate-600">{sub}, due {due}</p>{st === 'Pending' && <p className="mt-2 text-xs text-slate-600">Submit from the app as photos or a PDF.</p>}</Card>)}</Pad>; };
const LibraryScreen = () => { const { child } = useApp(); return <Pad><Card>{child.books.map(([t, x, st]) => <Row key={t} t={t} sub={x} end={<Pill tone={st === 'Issued' ? 'warn' : 'good'}>{st}</Pill>} />)}</Card><Card><Row t="Fine" sub="No pending fine" end={<Pill tone="good">Clear</Pill>} /></Card></Pad>; };
const Exams = () => { const { child } = useApp(); const sheet = child.id === 'ishaan' ? seniorSheet : dateSheet; return <Pad><p className="font-bold text-slate-950">Term 2 examination</p><Card>{sheet.map(([d, x]) => <Row key={d} t={child.id === 'kabir' && x === 'Science' ? 'EVS' : x} sub={`${d}, 9:00 am`} />)}</Card><Card><p className="font-bold text-slate-950">Exam seat</p><p className="text-slate-600">Room and seat appear here after the school publishes the seating plan.</p></Card></Pad>; };

export function Results() {
  const { child } = useApp();
  const [i, setI] = useState(0);
  const t = child.tests[i];
  return (
    <Pad>
      <div className="flex gap-1.5" role="group" aria-label="Choose a test">{child.tests.map((x, n) => <button key={x.title} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-[36px] flex-1 rounded-full px-2 text-xs font-bold ${n === i ? 'bg-[var(--b2)] text-white' : 'bg-white text-slate-700'}`}>{x.subject}</button>)}</div>
      <Card><p className="text-slate-600">{t.title}, {t.date}</p><p className="mt-1 text-[28px] font-black leading-9 text-slate-950">{t.got}<span className="text-base font-bold text-slate-600"> / {t.max}</span></p></Card>
      <Title>Marks for each question</Title>
      <Card>{t.q.map(([q, g, m], n) => <div key={q} className="border-b border-slate-100 py-2 first:pt-0 last:border-0 last:pb-0"><div className="flex justify-between gap-2"><span className="text-slate-800">{n + 1}. {q}</span><b className="shrink-0 tabular-nums text-slate-950">{g}/{m}</b></div><span className="mt-1.5 block h-1.5 rounded bg-slate-200"><span className="block h-full rounded bg-[var(--b2)]" style={{ width: `${(g / m) * 100}%` }} /></span></div>)}</Card>
      <Card><p className="font-bold text-emerald-800">Going well</p><p className="text-slate-700">{t.good}</p><p className="mt-2.5 font-bold text-amber-800">Work on</p><p className="text-slate-700">{t.improve}</p><p className="mt-2.5 font-bold text-slate-950">Practise</p><p className="text-slate-700">{t.practice}</p></Card>
      <p className="px-1 text-xs text-slate-600">Reviewed and released by the teacher.</p>
    </Pad>
  );
}

export function ReportSheet() {
  const { child, brand } = useApp();
  const sum = child.report.reduce((a, r) => a + r[1], 0);
  return (
    <div className="rounded-md border border-slate-300 bg-white p-4 text-[13px] leading-5 text-slate-800">
      <div className="flex items-center gap-3 border-b-2 border-[var(--b2)] pb-3"><Crest size={38} /><div className="min-w-0"><p className="truncate font-extrabold text-slate-950">{brand.name}</p><p className="text-xs text-slate-600">Progress report, Term 1, 2026-27</p></div></div>
      <p className="py-2.5"><b className="text-slate-950">{child.name}</b>, {child.cls}, roll {child.roll}</p>
      <table className="w-full text-left"><thead><tr className="border-y border-slate-300 text-xs text-slate-600"><th scope="col" className="py-1.5">Subject</th><th scope="col" className="py-1.5 text-right">Marks</th><th scope="col" className="py-1.5 text-right">Grade</th></tr></thead><tbody>{child.report.map(([x, m, g]) => <tr key={x} className="border-b border-slate-200"><th scope="row" className="py-1.5 font-semibold">{x}</th><td className="py-1.5 text-right tabular-nums">{m} / 100</td><td className="py-1.5 text-right font-bold">{g}</td></tr>)}</tbody></table>
      <p className="mt-2.5 flex justify-between font-extrabold text-slate-950"><span>Total</span><span className="tabular-nums">{sum} / {child.report.length * 100}</span></p>
      <p className="mt-2 text-xs text-slate-600">Sample report card. Fictional student and marks.</p>
    </div>
  );
}
const Report = () => <Pad><Tip status="shared" /><ReportSheet /></Pad>;

export function Trend({ subject }) {
  const { child } = useApp();
  const rows = child.trend[subject] || Object.values(child.trend)[0];
  return <div><div className="flex h-36 items-end gap-3" >{rows.map((v, i) => <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1"><b className="text-xs tabular-nums text-slate-950">{v}%</b><span className="w-full max-w-[44px] rounded-t bg-[var(--b2)] transition-[height] duration-500" style={{ height: `${v * 0.8}%` }} aria-hidden="true" /></div>)}</div><div className="flex gap-3 border-t border-slate-300 pt-1.5">{['Test 1', 'Test 2', 'Term 1', 'Test 3'].map((x) => <span key={x} className="flex-1 text-center text-[11px] font-semibold text-slate-600">{x}</span>)}</div></div>;
}
export function SubjectPick({ value, onChange }) {
  const { child } = useApp();
  return <div className="flex flex-wrap gap-1.5" role="group" aria-label="Choose a subject">{Object.keys(child.trend).map((x) => <button key={x} type="button" aria-pressed={x === value} onClick={() => onChange(x)} className={`min-h-[36px] rounded-full px-3 text-xs font-bold ${x === value ? 'bg-[var(--b2)] text-white' : 'bg-slate-100 text-slate-700'}`}>{x}</button>)}</div>;
}
export const useSubject = () => { const { child } = useApp(); const [v, set] = useState('Mathematics'); return [child.trend[v] ? v : 'Mathematics', set]; };
function Performance() { const [v, set] = useSubject(); return <Pad><Tip status="shared" /><Card><SubjectPick value={v} onChange={set} /><div className="mt-4"><Trend subject={v} /></div></Card></Pad>; }

// Nothing here talks to a payment service and there are no card or UPI fields.
export function Fees({ go }) {
  const { child, paid, pay, resetPay } = useApp();
  const [step, setStep] = useState('list');
  const [how, setHow] = useState('UPI');
  const due = total(child);
  if (paid) return <Pad><Card className={`${s.drop} text-center`}><CheckCircle2 size={36} className="mx-auto text-emerald-700" aria-hidden="true" /><p className="mt-2 text-lg font-extrabold text-slate-950">{inr(due)} paid</p><p className="text-slate-600">Quarter 3 for {child.first}. This was a simulation, no money moved.</p><Main className="mt-3" onClick={() => go('receipt')}>View receipt</Main><Quiet className="mt-2 w-full" onClick={() => { resetPay(); setStep('list'); }}>Try again</Quiet></Card></Pad>;
  if (step === 'pay') return <Pad><Card><p className="text-slate-600">Paying for {child.first}</p><p className="text-[26px] font-black leading-9 text-slate-950">{inr(due)}</p><p className="mb-1.5 mt-3 text-xs font-bold text-slate-700">Pay with</p>{['UPI', 'Card', 'Net banking'].map((x) => <button key={x} type="button" aria-pressed={how === x} onClick={() => setHow(x)} className={`mb-2 flex min-h-[44px] w-full items-center justify-between rounded-xl border-2 px-3 font-bold ${how === x ? 'border-[var(--b2)] text-slate-950' : 'border-slate-200 text-slate-700'}`}>{x}{how === x && <Check size={17} className="text-[var(--b2)]" aria-hidden="true" />}</button>)}<Main onClick={pay}>Simulate payment</Main><Quiet className="mt-2 w-full" onClick={() => setStep('list')}>Back</Quiet></Card><p className="rounded-xl bg-amber-50 p-3 text-xs font-semibold leading-5 text-amber-950">Demonstration only. In the real app the school’s payment gateway opens here.</p></Pad>;
  return <Pad><div className={`${s.head} rounded-2xl p-4 text-white`}><p className="text-xs">To pay for {child.first}</p><p className="text-[28px] font-black leading-9">{inr(due)}</p><p className="text-xs">Due 30 November. Previous balance ₹0</p></div><Card>{child.fees.map(([t, a, d]) => <Row key={t} t={t} sub={`Due ${d}`} end={<b className="tabular-nums text-slate-950">{inr(a)}</b>} />)}</Card><Main onClick={() => setStep('pay')}>Pay {inr(due)}</Main><Quiet className="w-full" onClick={() => go('payments')}>Payment history</Quiet></Pad>;
}
const history = (child, paid) => [...(paid ? [['Quarter 3', total(child), '18 Nov 2026', 'DEMO/001']] : []), ...child.paid];
const Payments = ({ go }) => { const { child, paid } = useApp(); return <Pad>{history(child, paid).map(([t, a, d, no]) => <Card key={no}><div className="flex justify-between"><b className="text-slate-950">{t}</b><b className="tabular-nums text-slate-950">{inr(a)}</b></div><p className="text-slate-600">{d}, receipt {no}</p><Quiet className="mt-2.5" onClick={() => go('receipt')}><Receipt size={14} aria-hidden="true" /> Receipt</Quiet></Card>)}</Pad>; };
function ReceiptScreen() {
  const { child, brand, paid } = useApp();
  const [t, a, d, no] = history(child, paid)[0];
  const [saved, setSaved] = useState(false);
  return <Pad><div className="rounded-md border border-slate-300 bg-white p-4"><div className="flex items-center gap-2.5 border-b-2 border-[var(--b2)] pb-3"><Crest size={34} /><div className="min-w-0"><p className="truncate font-extrabold text-slate-950">{brand.name}</p><p className="text-xs text-slate-600">Fee receipt</p></div></div>{[['Receipt', no], ['Date', d], ['Student', child.name], ['Class', child.cls], ['For', t]].map(([x, y]) => <p key={x} className="flex justify-between gap-3 border-b border-slate-100 py-1.5"><span className="text-slate-600">{x}</span><b className="text-right text-slate-900">{y}</b></p>)}<p className="flex justify-between pt-2.5 text-base font-extrabold text-slate-950"><span>Paid</span><span>{inr(a)}</span></p><p className="mt-2 text-xs text-slate-600">Sample, not a valid receipt.</p></div>{saved ? <p role="status" className="rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-900">In the real app, the PDF is now saved on your phone.</p> : <Main onClick={() => setSaved(true)}><Download size={16} aria-hidden="true" /> Download PDF</Main>}</Pad>;
}

const BusScreen = () => <><RouteMap t={0.42} className="h-60 w-full" /><Pad><Card><div className="flex items-center justify-between"><b className="text-base text-slate-950">Bus 7, Lake Road</b><Pill tone="good">Live</Pill></div><p className="text-slate-600">Morning trip, updated 10 seconds ago</p></Card><Card><Row t="Pickup: Lake Road Gate 2" sub="Alert within 1500 metres" /><Row t="Drop: Lake Road Gate 2" sub="Alert within 1500 metres" /></Card><p className="px-1 text-xs text-slate-600">Simulated position. Live location depends on the school’s GPS setup.</p></Pad></>;
const Notices = () => <Pad>{notices.map(([t, x, d, file]) => <Card key={t}><p className="text-xs text-slate-500">{d}</p><b className="block text-slate-950">{t}</b><p className="mt-1 text-slate-700">{x}</p>{file && <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-[var(--b2)]"><FileText size={14} aria-hidden="true" /> Attachment, PDF</p>}</Card>)}</Pad>;
const Cal = ({ holiday }) => <Pad><Card>{calendar.filter((e) => (e[2] === 'Holiday') === holiday).map(([d, t, k]) => <Row key={t} t={t} sub={d} end={<Pill tone={k === 'Exam' ? 'warn' : 'plain'}>{k}</Pill>} />)}</Card><p className="px-1 text-xs text-slate-600">From the school’s published academic calendar.</p></Pad>;

function Chat() {
  const { child } = useApp();
  const [sent, setSent] = useState([]);
  const quick = ['Thank you, ma’am.', 'Can we talk at the PTM?'];
  return <Pad><p className="text-center text-xs text-slate-600">{child.teacher}, class teacher</p><p className="max-w-[85%] rounded-2xl rounded-bl-md bg-white p-3 text-slate-800">Hello! {child.first} is doing well. Please help with {child.assignments[0][0].toLowerCase()} this week.</p>{sent.map((x) => <p key={x} className={`${s.drop} ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[var(--b2)] p-3 text-white`}>{x}</p>)}{sent.length === 2 && <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-white p-3 text-slate-800">Of course. See you on the 28th.</p>}<div className="flex flex-col items-end gap-2 pt-1">{quick.filter((x) => !sent.includes(x)).map((x) => <Quiet key={x} onClick={() => setSent([...sent, x])}><Send size={13} aria-hidden="true" /> {x}</Quiet>)}</div></Pad>;
}
const Remarks = () => { const { child } = useApp(); return <Pad>{child.remarks.map(([k, cat, x, who, d]) => <Card key={x}><div className="flex justify-between gap-2"><Pill tone={k === 'Positive' ? 'good' : 'warn'}>{k}</Pill><span className="text-xs text-slate-500">{d}</span></div><p className="mt-2 text-xs font-bold text-slate-700">{cat}</p><p className="text-slate-800">{x}</p><p className="mt-1.5 text-xs text-slate-500">{who}</p></Card>)}<p className="px-1 text-xs text-slate-600">Only observations shared by the school are visible here.</p></Pad>; };
const Health = () => { const { child: { health: h } } = useApp(); return <Pad><div className="grid grid-cols-2 gap-2.5">{[['Height', `${h.height} cm`], ['Weight', `${h.weight} kg`]].map(([a, b]) => <Card key={a}><span className="text-slate-600">{a}</span><b className="block text-xl text-slate-950">{b}</b></Card>)}</div><Card><Row t="Last screening" sub={h.note} end={<Pill tone="good">Recorded</Pill>} /><Row t="Food allergies" sub={h.allergy} end={h.allergy === 'Peanuts' ? <AlertTriangle size={17} className="text-amber-700" aria-hidden="true" /> : null} /></Card><p className="px-1 text-xs text-slate-600">Family updates stay marked as family-reported until the school verifies them.</p></Pad>; };
const Canteen = () => { const { child: { canteen: [bal, buys] } } = useApp(); return <Pad><Tip status="scoped" /><div className={`${s.head} rounded-2xl p-4 text-white`}><p className="text-xs">Canteen balance</p><p className="text-[28px] font-black leading-9">{inr(bal)}</p></div><Title>Bought today</Title><Card>{buys.map(([t, a]) => <Row key={t} t={t} end={<b className="tabular-nums text-slate-950">{inr(a)}</b>} />)}</Card></Pad>; };

const map = { home: HomeScreen, modules: Modules, profile: Profile, children: Children, alerts: Alerts, attendance: Attendance, leave: Leave, homework: Homework, diary: Diary, timetable: Timetable, lms: Lms, assignments: Assignments, library: LibraryScreen, exams: Exams, results: Results, report: Report, performance: Performance, fees: Fees, payments: Payments, receipt: ReceiptScreen, bus: BusScreen, notices: Notices, holidays: () => <Cal holiday />, events: () => <Cal holiday={false} />, chat: Chat, remarks: Remarks, health: Health, canteen: Canteen };
export function Screen({ id, go }) {
  const { child } = useApp();
  const C = map[id];
  return <C key={`${id}-${['home', 'children'].includes(id) ? '' : child.id}`} go={go} />;
}
