import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useInView, useReducedMotion } from 'framer-motion';
import { Award, Bell, BookOpenCheck, Bus, CalendarCheck, CalendarDays, Camera, FileText, HeartPulse, IndianRupee, Mail, MapPin, Megaphone, MessagesSquare, NotebookPen, Pause, Play, Receipt, RotateCcw, Signature, TriangleAlert, Users } from 'lucide-react';
import { useApp } from './context';
import { AppPhone, Frame } from './Phone';
import { Crest } from './Crest';
import { Attendance, ReportSheet, SubjectPick, Trend, icons, useSubject } from './screens';
import { ChildPicker, Status } from './Simulator';
import { ROUTE_METRES, RouteMap, STOP } from './RouteMap';
import { TODAY, attendance, brands, children, day, inr, messages, questions, total } from '../../data/parentApp';
import s from '../../styles/ParentApp.module.css';

const pill = (on) => `min-h-[44px] rounded-full px-4 text-sm font-bold transition ${on ? 'bg-[var(--b2)] text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`;
const sample = 'text-sm font-semibold text-slate-600';

function Push({ app, head, body, Icon = Bell }) {
  const { brand } = useApp();
  return <div className={`${s.drop} flex gap-3 rounded-2xl bg-white/95 p-3.5 text-[13px] leading-5 text-slate-800 shadow-xl shadow-slate-950/20`}><Crest size={34} /><div className="min-w-0 flex-1"><p className="flex justify-between gap-2 text-xs text-slate-600"><span className="truncate">{brand.name}</span><span className="flex shrink-0 items-center gap-1"><Icon size={12} aria-hidden="true" />{app}</span></p><b className="block text-slate-950">{head}</b>{body}</div></div>;
}

/* ---------- A day in the life ---------- */
export function DayTimeline({ show }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState('home');
  const refs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setI(Number(e.target.dataset.i)); }), { rootMargin: '-45% 0px -50% 0px' });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const now = day[i];
  useEffect(() => { setOpen(day[i].screen); }, [i]);
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
      <ol className="relative">
        <span className="absolute bottom-8 left-[7px] top-4 w-0.5 bg-slate-200" aria-hidden="true" />
        {day.map((x, n) => (
          <li key={x.time} ref={(el) => { refs.current[n] = el; }} data-i={n} className="relative pb-10 pl-9 last:pb-0 lg:min-h-[150px]">
            <span className={`absolute left-0 top-1.5 h-4 w-4 rounded-full border-[3px] border-white ring-2 transition-colors ${n <= i ? 'bg-[var(--b2)] ring-[var(--b2)]' : 'bg-white ring-slate-300'}`} aria-hidden="true" />
            <p className="font-bold tabular-nums text-[var(--b2)]"><time>{x.time}</time></p>
            <h3 className="mt-1 text-xl font-black text-slate-950 md:text-2xl">{x.title}</h3>
            <p className="mt-2 max-w-lg leading-7 text-slate-700">{x.text}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">{x.status === 'setup' && <Status status="setup" />}<button type="button" onClick={() => show(x.screen)} className="min-h-[40px] font-bold text-slate-900 underline decoration-slate-400 underline-offset-4 hover:decoration-slate-900">{x.head ? 'Open this in the app' : 'Try it in the app'}</button></div>
            {x.head && <div className={`${s.tintBg} mt-4 rounded-3xl p-3 lg:hidden`}><Push {...x} /></div>}
          </li>
        ))}
      </ol>
      <div className="hidden lg:block"><div className="sticky top-24">
        {now.head
          ? <Frame time={now.time.replace(/ [ap]m/, '')} label={`Phone at ${now.time}: ${now.head}`}><div className={`${s.head} flex flex-1 flex-col px-3 pt-8 text-center text-white`}><p className="text-sm font-semibold">{TODAY.label}</p><p className="text-6xl font-bold tabular-nums tracking-tight">{now.time.replace(/ [ap]m/, '')}</p><div key={i} className="mt-9 space-y-2.5 text-left"><Push {...now} />{day.slice(0, i).filter((x) => x.head).slice(-2).reverse().map((x) => <div key={x.time} className="rounded-2xl bg-white/20 px-3.5 py-2.5 text-xs"><b>{x.head}</b><span className="float-right">{x.time}</span></div>)}</div></div></Frame>
          : <AppPhone screen={open} go={setOpen} label="Parent app during the evening, sample data" />}
        <p className={`${sample} mt-5 text-center`}>Simulated notifications, sample data</p>
      </div></div>
    </div>
  );
}

/* ---------- Student 360 ---------- */
const kinds = [['all', 'Everything'], ['learning', 'Learning'], ['recognition', 'Recognition'], ['care', 'Attendance and care'], ['admin', 'Fees and bus']];
const rank = (d) => { const m = /(\d+)?\s*(Jul|Aug|Sep|Oct|Nov)/.exec(d); return m ? ['Jul', 'Aug', 'Sep', 'Oct', 'Nov'].indexOf(m[2]) * 100 + Number(m[1] || 0) : 0; };
export function StudentRecord() {
  const { child, paid } = useApp();
  const [k, setK] = useState('all');
  const at11 = attendance(child, TODAY.m);
  const events = [
    ...child.tests.map((t) => ['learning', t.date, `${t.title}: ${t.got}/${t.max}`, t.good, BookOpenCheck]),
    ...child.assignments.filter((a) => a[3] !== 'Pending').map((a) => ['learning', a[2], `${a[0]} ${a[3].toLowerCase()}`, a[1], NotebookPen]),
    ...child.remarks.map((r) => ['recognition', r[4], `${r[1]}: ${r[0].toLowerCase()} remark`, r[2], MessagesSquare]),
    ...child.awards.map((a) => ['recognition', a[1], a[0], 'Activities and achievements', Award]),
    ...[10, 11].flatMap((m) => child.absent[m].map((d) => ['care', `${d} ${m === 10 ? 'Oct' : 'Nov'}`, 'Marked absent', 'Attendance', CalendarCheck])),
    ['care', '15 Oct', child.health.note, 'Health record', HeartPulse],
    ...(paid ? [['admin', '18 Nov', `Quarter 3 paid: ${inr(total(child))}`, 'Simulated payment', Receipt]] : []),
    ['admin', '10 Aug', `Quarter 2 paid: ${inr(child.paid[0][1])}`, `Receipt ${child.paid[0][3]}`, Receipt],
    ['admin', '1 Jul', 'Assigned to Bus 7, Lake Road', 'Transport', Bus],
  ].filter((e) => k === 'all' || e[0] === k).sort((a, b) => rank(b[1]) - rank(a[1]));
  const stats = [[`${at11.pct}%`, 'attendance this month', at11.pct], [`${child.assignments.filter((a) => a[3] !== 'Pending').length} of ${child.assignments.length}`, 'assignments handed in', (child.assignments.filter((a) => a[3] !== 'Pending').length / child.assignments.length) * 100], [`${Math.round((child.tests.reduce((a, t) => a + t.got, 0) / child.tests.reduce((a, t) => a + t.max, 0)) * 100)}%`, 'across the last two tests', (child.tests.reduce((a, t) => a + t.got, 0) / child.tests.reduce((a, t) => a + t.max, 0)) * 100]];
  return (
    <div className="grid gap-10 rounded-[2rem] bg-white p-5 shadow-xl shadow-slate-900/5 md:p-9 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
      <div>
        <ChildPicker />
        <p className="mt-7 text-2xl font-black text-slate-950">{child.name}</p><p className="text-slate-600">{child.cls}, {child.house}</p>
        <dl className="mt-6 space-y-6">{stats.map(([v, t, w]) => <div key={t} className="flex flex-col-reverse"><dt className="leading-6 text-slate-600">{t}</dt><dd><span className="text-3xl font-black tabular-nums text-slate-950">{v}</span><span className="mb-1.5 mt-2 block h-2 overflow-hidden rounded-full bg-slate-200" aria-hidden="true"><span className="block h-full rounded-full bg-[var(--b2)] transition-[width] duration-700" style={{ width: `${w}%` }} /></span></dd></div>)}</dl>
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter the record">{kinds.map(([id, t]) => <button key={id} type="button" aria-pressed={k === id} onClick={() => setK(id)} className={pill(k === id)}>{t}</button>)}</div>
        <ol key={child.id + k} className={`${s.enter} mt-6 max-h-[460px] overflow-y-auto pr-2`} tabIndex={0} aria-label={`${child.first}’s record, newest first`}>{events.map(([kind, d, t, x, Icon]) => <li key={kind + d + t} className="flex gap-4 border-b border-slate-200 py-4 first:pt-1 last:border-0"><Icon size={20} className="mt-0.5 shrink-0 text-[var(--b2)]" aria-hidden="true" /><div className="min-w-0 flex-1"><p className="font-bold leading-6 text-slate-950">{t}</p><p className="leading-6 text-slate-600">{x}</p></div><span className="shrink-0 text-sm font-semibold text-slate-600">{d}</span></li>)}</ol>
        <p className={`${sample} mt-4`}>Sample record. In the app, these details sit on their own screens.</p>
      </div>
    </div>
  );
}

/* ---------- Attendance ---------- */
export function AttendancePhone() {
  const { child } = useApp();
  return <div><Frame label={`${child.first}’s attendance calendar, sample data`}><div className={`${s.head} flex-none px-4 pb-3.5 pt-2 text-white`}><p className="text-xs">{child.first}, {child.cls}</p><p className="text-lg font-extrabold">Attendance</p></div><div className={s.body} tabIndex={0} role="group" aria-label="Attendance calendar"><Attendance key={child.id} /></div></Frame></div>;
}

/* ---------- Fees ---------- */
export function FeeJourney() {
  const { child, paid } = useApp();
  const [screen, go] = useState('fees');
  return (
    <div className="flex flex-wrap items-start justify-center gap-10 xl:flex-nowrap">
      <div><AppPhone screen={screen} go={go} label="Fee dashboard and simulated payment" /><p className={`${sample} mt-4 max-w-[300px] text-center`} aria-live="polite">{paid ? `${child.first}’s dues are cleared on every phone on this page.` : 'Try paying. No money moves.'}</p></div>
      <figure className="w-[272px]"><Image src="/images/parent-app/fees-iphone.webp" alt="Fees screen on an iPhone from a school app built by EduBridge, showing fee heads and amounts due for a demo student" width={544} height={1178} sizes="272px" className="rounded-[2.4rem] border-[7px] border-slate-950" /><figcaption className={`${sample} mt-4 text-center`}>A real screen on iPhone, from a demo account</figcaption></figure>
    </div>
  );
}

/* ---------- Bus ---------- */
export function BusDemo() {
  const [t, setT] = useState(0.12);
  const [playing, setPlaying] = useState(false);
  const [late, setLate] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const started = useRef(false);
  const reduce = useReducedMotion();
  useEffect(() => { if (inView && !started.current && !reduce) { started.current = true; setPlaying(true); } }, [inView, reduce]);
  useEffect(() => {
    if (!playing || !inView) return undefined;
    const id = setInterval(() => setT((x) => Math.min(1, x + 0.0025)), 60);
    return () => clearInterval(id);
  }, [playing, inView]);
  useEffect(() => { if (t >= 1) setPlaying(false); }, [t]);
  const away = Math.round(((STOP - t) * ROUTE_METRES) / 100) * 100;
  const near = away <= 1500 && away >= 0;
  const state = t >= 1 ? 'Arrived at school. The trip has ended.' : away > 1500 ? `About ${(away / 1000).toFixed(1)} km from your stop` : away > 0 ? 'Close to your stop' : 'Past your stop, on the way to school';
  return (
    <div ref={ref} className="grid overflow-hidden rounded-[2rem] bg-white text-slate-900 shadow-2xl shadow-slate-950/30 lg:grid-cols-[1.75fr_1fr]">
      <div className="relative">
        <RouteMap t={t} className="aspect-[400/240] h-auto w-full lg:h-full" />
        <p className="absolute left-3 top-3 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-bold text-white">Simulated tracking data</p>
      </div>
      <div className="flex flex-col p-5 md:p-7">
        <p className="text-lg font-black">Bus 7, Lake Road, morning trip</p><p className="text-slate-700">{state}</p>
        <label className="mt-4 block text-sm font-bold text-slate-700">Move the bus along its route<input type="range" min="0" max="100" value={Math.round(t * 100)} onChange={(e) => { started.current = true; setPlaying(false); setT(Number(e.target.value) / 100); }} aria-valuetext={state} className="mt-1 block h-8 w-full accent-[var(--b2)]" /></label>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => { started.current = true; if (t >= 1) setT(0); setPlaying(!playing); }} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--b2)] px-5 text-sm font-bold text-white">{playing ? <Pause size={16} aria-hidden="true" /> : t >= 1 ? <RotateCcw size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}{playing ? 'Pause' : t >= 1 ? 'Run again' : 'Run the trip'}</button>
          <button type="button" aria-pressed={late} onClick={() => setLate(!late)} className={pill(late)}>{late ? 'Clear the delay' : 'Report a delay'}</button>
        </div>
        <div className={`${s.tintBg} mt-5 min-h-[236px] flex-1 space-y-2 rounded-2xl p-3`}>
          <p className="px-1 text-sm font-bold text-slate-800">On the parent’s phone</p>
          <div className="space-y-2" aria-live="polite">
            {late && <Push app="Transport" Icon={TriangleAlert} head="School Bus Delay" body="Your school bus is running approximately 10 minutes late due to heavy traffic. Please expect a delayed pickup." />}
            {near && <Push app="Transport" Icon={Bus} head="School Bus Approaching" body="Your school bus is within 1500 metres of your pickup stop. Please be ready." />}
          </div>
          {!near && !late && <p className="px-1 text-sm leading-6 text-slate-700">Nothing yet. The alert arrives when the bus enters the circle around your stop.</p>}
        </div>
      </div>
    </div>
  );
}

/* ---------- Learning: questions parents used to phone in ---------- */
export function LearningQuestions() {
  const [i, setI] = useState(0);
  const [screen, go] = useState(questions[0][0]);
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
      <ul className="border-t border-slate-300">{questions.map(([id, q, a], n) => { const on = n === i; const Icon = icons[id]; return <li key={id} className="border-b border-slate-300"><button type="button" aria-expanded={on} onClick={() => { setI(n); go(id); }} className="flex min-h-[60px] w-full items-center gap-4 py-4 text-left"><Icon size={22} className={on ? 'text-[var(--b2)]' : 'text-slate-500'} aria-hidden="true" /><span className={`text-lg font-black md:text-xl ${on ? 'text-slate-950' : 'text-slate-700'}`}>{q}</span></button><p hidden={!on} className="max-w-xl pb-5 pl-10 leading-7 text-slate-700">{a}</p></li>; })}</ul>
      <AppPhone android screen={screen} go={go} label="Learning screens on an Android phone, sample data" />
    </div>
  );
}

/* ---------- Exams ---------- */
export function ExamPanels() {
  const [v, set] = useSubject();
  const [screen, go] = useState('results');
  const { child } = useApp();
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[300px_1fr] lg:gap-14">
      <div><AppPhone screen={screen} go={go} label="Test results with teacher feedback, sample data" /><p className={`${sample} mt-4 text-center`}>What the family opens</p></div>
      <div className="min-w-0 space-y-10">
        <ChildPicker />
        <div className="grid gap-10 xl:grid-cols-2">
          <div><h3 className="text-xl font-black text-slate-950">The report card</h3><p className="mt-2 leading-7 text-slate-700">Designed in your format and added to the child’s documents as a PDF.</p><p className="my-4"><Status status="shared" /></p><ReportSheet /></div>
          <div><h3 className="text-xl font-black text-slate-950">Progress over time</h3><p className="mt-2 leading-7 text-slate-700">This is the school’s analytics view. Teachers can share {child.first}’s report at a parent-teacher meeting.</p><p className="my-4"><Status status="shared" /></p><div className="rounded-2xl border border-slate-200 p-5"><SubjectPick value={v} onChange={set} /><p className="mb-3 mt-5 font-bold text-slate-950">{v}, marks in the last four exams</p><Trend subject={v} /></div></div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Communication ---------- */
const msgIcons = { circular: Megaphone, fee: IndianRupee, consent: Signature, exam: CalendarDays, chat: MessagesSquare, pay: Receipt };
export function MessageDesk({ show }) {
  const [got, setGot] = useState(['circular']);
  const last = messages.find((m) => m.id === got[0]);
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_340px] lg:gap-16">
      <div>
        <h3 className="text-xl font-black text-slate-950">You are the school. Send something.</h3>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">{messages.map((m) => { const Icon = msgIcons[m.id]; const on = last.id === m.id; return <button key={m.id} type="button" aria-pressed={on} onClick={() => setGot((g) => [m.id, ...g.filter((x) => x !== m.id)])} className={`flex min-h-[84px] flex-col justify-between rounded-2xl border-2 p-3.5 text-left font-bold transition ${on ? 'border-[var(--b2)] bg-[var(--tint)] text-slate-950' : 'border-slate-200 text-slate-800 hover:border-slate-400'}`}><Icon size={20} className="text-[var(--b2)]" aria-hidden="true" />{m.label}</button>; })}</div>
        <div className="mt-6 border-t border-slate-200 pt-5" aria-live="polite"><p className="leading-7 text-slate-700"><b className="text-slate-950">{last.who}</b> sent it. {last.then}</p><button type="button" onClick={() => show(last.screen)} className="mt-1 min-h-[44px] font-bold text-slate-900 underline decoration-slate-400 underline-offset-4 hover:decoration-slate-900">Open that screen in the app</button></div>
      </div>
      <div className={`${s.head} min-h-[420px] rounded-[2rem] p-4 pt-8`}><p className="mb-5 text-center text-sm font-bold text-white">On the parent’s phone</p><div className="space-y-2.5">{got.slice(0, 4).map((id) => { const m = messages.find((x) => x.id === id); return <Push key={id} app={m.label} Icon={msgIcons[id]} head={m.head} body={m.body} />; })}</div></div>
    </div>
  );
}

/* ---------- Children ---------- */
export function Family() {
  const { child, setChild, isPaid } = useApp();
  return <div className="grid gap-4 md:grid-cols-3" role="group" aria-label="Switch child">{children.map((c) => { const on = c.id === child.id; return <button key={c.id} type="button" aria-pressed={on} onClick={() => setChild(c.id)} className={`rounded-3xl p-6 text-left transition ${on ? `${s.head} text-white shadow-2xl shadow-slate-900/25 md:-translate-y-2` : 'bg-white text-slate-900 hover:-translate-y-1 hover:shadow-lg'}`}><span className="flex items-center justify-between"><Users size={22} aria-hidden="true" /><span className="text-sm font-bold">{on ? 'Showing now' : 'Switch'}</span></span><b className="mt-8 block text-2xl font-black">{c.first}</b><span className="block">{c.cls}</span><span className={`mt-5 block space-y-1.5 border-t pt-4 text-[15px] ${on ? 'border-white/30' : 'border-slate-200'}`}><span className="flex justify-between gap-3"><span>First period</span><b>{c.timetable[0][1]}</b></span><span className="flex justify-between gap-3"><span>Homework</span><b>{c.homework.length} subjects</b></span><span className="flex justify-between gap-3"><span>Fees</span><b>{isPaid(c.id) ? 'All paid' : inr(total(c))}</b></span></span></button>; })}</div>;
}

/* ---------- School branding ---------- */
export function BrandStudio() {
  const { brand, setBrand, name, setName } = useApp();
  const [screen, go] = useState('home');
  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-end">
        <label className="block font-bold">Type your school’s name<input value={name} maxLength={34} onChange={(e) => setName(e.target.value)} placeholder="For example, Riverdale School" autoComplete="off" className="mt-2 block h-14 w-full rounded-2xl border-0 bg-white px-5 text-lg font-bold text-slate-950 placeholder:font-medium placeholder:text-slate-500" /></label>
        <div><p className="font-bold" id="brand-look">Or try a fictional school</p><div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby="brand-look">{brands.map((b) => { const on = b.id === brand.id; return <button key={b.id} type="button" aria-pressed={on} onClick={() => { setBrand(b.id); setName(''); }} className={`inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-4 text-sm font-bold ${on ? 'bg-white text-slate-950' : 'bg-white/10 text-white hover:bg-white/20'}`}><span className="h-5 w-5 rounded-full ring-2 ring-white/70" style={{ background: b.b2 }} aria-hidden="true" />{b.name}</button>; })}</div></div>
      </div>
      <p className="mt-4 text-white/85" aria-live="polite">Every phone on this page now shows {brand.name}. The name stays in your browser and is not sent anywhere.</p>
      <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-8 overflow-x-auto px-5 pb-4 lg:mx-0 lg:justify-between lg:overflow-visible lg:px-0" tabIndex={0} role="region" aria-label="App icon, splash screen and home screen in the school’s brand">
        <figure className="w-[300px] shrink-0 snap-center"><Frame label="App icon on a phone’s home screen"><div className="flex-1 bg-gradient-to-b from-slate-700 to-slate-900 px-5 pt-10"><div className="grid grid-cols-4 gap-x-4 gap-y-6">{[Camera, Mail, MapPin, CalendarDays].map((Icon, i) => <span key={i} className="flex aspect-square items-center justify-center rounded-2xl bg-white/15 text-white/80" aria-hidden="true"><Icon size={22} /></span>)}<span className="col-span-4 mt-8 flex flex-col items-center gap-3"><span className={`${s.head} flex h-24 w-24 items-center justify-center rounded-[26px] shadow-2xl`}><Crest size={62} /></span><span className="max-w-full truncate text-sm font-semibold text-white">{brand.name}</span></span></div></div></Frame><figcaption className="mt-4 text-center font-bold">App icon</figcaption></figure>
        <figure className="w-[300px] shrink-0 snap-center"><Frame label="Splash screen"><div className={`${s.head} flex flex-1 flex-col items-center justify-center px-6 text-center text-white`}><Crest size={116} /><p className="mt-6 break-words text-2xl font-black leading-8">{brand.name}</p><p className="mt-2">{brand.motto}</p><p className="mt-16 text-xs">Powered by EduBridge ERP</p></div></Frame><figcaption className="mt-4 text-center font-bold">Splash screen</figcaption></figure>
        <figure className="w-[300px] shrink-0 snap-center"><AppPhone android screen={screen} go={go} label="The parent app in the school’s brand, on Android" /><figcaption className="mt-4 text-center font-bold">Your app on Android and iOS</figcaption></figure>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl bg-white p-4 text-slate-900"><Crest size={40} /><div className="min-w-0 flex-1"><p className="truncate font-extrabold">{brand.name}, EduBridge ERP</p><p className="text-sm leading-6 text-slate-600">The app reads your own ERP. A change made in the office is the change families see.</p></div><span className="flex items-center gap-1.5 text-sm font-bold text-[var(--b2)]"><FileText size={16} aria-hidden="true" /> One record</span></div>
    </div>
  );
}
