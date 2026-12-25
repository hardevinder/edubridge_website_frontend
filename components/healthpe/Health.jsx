import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useInView, useReducedMotion } from 'framer-motion';
import { Activity, BellRing, CalendarCheck, Check, HeartPulse, LayoutDashboard, Lock, Pause, Play, RotateCcw, Search, Send } from 'lucide-react';
import Portrait from '../reportcard/Portrait';
import { access, camps, classes, examOptions, examParts, sessions } from '../../data/healthPe';
import { Truth, field, line, panel, pick, solid } from '../tasks/ui';
import { KidPicker, examTone } from './Card';
import { day, health, pct, reached, stageText, steps } from './store';
import s from '../../styles/HealthPe.module.css';

const H = ({ children }) => <h3 className="text-lg font-black text-slate-950">{children}</h3>;
const stageTone = { pending: 'text-slate-700', recorded: 'text-slate-700', submitted: 'text-[#8a4b00]', verified: 'text-emerald-800', published: 'text-emerald-800' };

/* ---------- Hero ---------- */
const acts = ['Check-up recorded', 'Record verified', 'Health card ready', 'Family alerted'];
function Showcase({ st }) {
  const box = useRef(null); const seen = useInView(box, { amount: 0.3 }); const reduce = useReducedMotion(); const [i, setI] = useState(3); const [paused, setPaused] = useState(false); const run = seen && !paused && !reduce;
  useEffect(() => { if (!run) return undefined; const t = setInterval(() => setI((x) => (x + 1) % 4), 2400); return () => clearInterval(t); }, [run]);
  const h = health(st); const kid = st.students[5]; const dim = (k) => `${s.step} ${i >= k ? '' : 'opacity-40'}`;
  return (
    <div ref={box}>
      <div role="img" aria-label="Preview: check-up progress for each class drawn as running lanes, a student health card that becomes verified, today’s sports activities, and the alert a parent receives on the phone." >
        <div aria-hidden="true" className="relative pb-6 sm:pr-14">
          <div className="overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl shadow-black/50">
            <div className="flex items-baseline justify-between px-5 pb-3 pt-4"><p className="text-lg font-black">Check-ups this session</p><p><b className="text-2xl tabular-nums">{h.done}</b> <span className="text-slate-600">of {h.total}</span></p></div>
            <div className="bg-[var(--track)] text-white">{h.byClass.slice(0, 4).map(([c, x]) => <div key={c} className="relative flex h-11 items-center border-t-2 border-white/70"><span className={s.fill} style={{ width: `calc((100% - 84px) * ${pct(x.done, x.total) / 100})` }} /><span className="relative flex w-full justify-between px-5 font-bold"><span>{c}</span><span className="tabular-nums">{pct(x.done, x.total)}%</span></span></div>)}</div>
            <div className="flex items-center gap-4 px-5 pb-10 pt-4 sm:pb-5"><Activity size={26} className="shrink-0 text-[var(--track)]" /><p><b className="block">Inter-House Football, 16 Jan</b><span className="text-sm text-slate-600">Class 8 A, 8 students on the roster</span></p></div>
          </div>
          <div className="-mt-7 ml-4 flex items-end gap-4 sm:ml-10">
            <div className={`${dim(0)} min-w-0 flex-1 rounded-2xl bg-white p-4 text-slate-900 shadow-2xl shadow-black/50`}><div className="-mx-4 -mt-4 mb-3 h-3 rounded-t-2xl bg-[var(--main)]" /><div className="flex gap-3"><Portrait look={kid.look} name={kid.name} className="h-[74px] w-[60px] shrink-0 rounded-md" /><div className="min-w-0"><p className="font-black leading-tight">{kid.name}</p><p className="text-sm text-slate-600">{kid.cls} {kid.sec}</p><p className={`mt-1.5 text-sm font-bold ${i >= 1 ? 'text-emerald-800' : 'text-[#8a4b00]'}`}>{i >= 1 ? 'Verified' : 'To verify'}</p></div></div><p className={`${dim(2)} mt-3 border-t border-slate-200 pt-2 text-sm font-bold`}>Student Health Card</p></div>
            <div className="w-[132px] shrink-0 rounded-[1.7rem] border-[6px] border-slate-950 bg-slate-100 p-2 text-slate-900 shadow-2xl shadow-black/50 sm:w-[150px]"><p className="pb-1 text-center text-sm font-black">8:12</p><div className={`${dim(3)} rounded-xl bg-white p-2.5 shadow`}><BellRing size={16} className="text-[var(--track)]" /><p className="mt-1 text-sm font-black leading-tight">Health Record Updated</p></div><div className="mt-2 h-10 rounded-xl bg-slate-200" /></div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-4"><button type="button" onClick={() => setPaused(!paused)} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-black/45 px-4 text-sm font-bold hover:bg-black/60 motion-reduce:hidden">{paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}{paused ? 'Play preview' : 'Pause preview'}</button><p className="py-2 text-sm font-semibold">{acts[i]}. Fictional school, sample data.</p></div>
    </div>
  );
}

export function Hero({ st, onDemo, onTry }) {
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <img src="/images/health-pe/track-1920.webp" srcSet="/images/health-pe/track-900.webp 900w, /images/health-pe/track-1920.webp 1920w" sizes="100vw" alt="Numbered lanes at the start line of a red running track" width="1920" height="1280" fetchPriority="high" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-16 pt-8 md:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pb-20">
        <div>
          <nav aria-label="Breadcrumb" className="mb-7 text-sm"><ol className="flex flex-wrap gap-x-2"><li><Link href="/" className="hover:underline">Home</Link> /</li><li><Link href="/modules" className="hover:underline">Modules</Link> /</li><li aria-current="page" className="font-bold">Health and Physical Education</li></ol></nav>
          <h1 id="hero-title" className="text-balance text-4xl font-black leading-[1.06] tracking-tight sm:text-5xl xl:text-[3.6rem]">Student Health &amp; Physical Education Management Software for Schools</h1>
          <p className="mt-6 text-balance text-2xl font-black text-[var(--mark)]">Healthy Students. Active Campuses. Connected Care.</p>
          <p className="mt-4 max-w-xl text-lg leading-8">Bring student health records, verified health cards, school health check-ups, physical education activities and sports participation together in one connected platform.</p>
          <div className="mt-8 flex flex-wrap gap-3"><button type="button" onClick={onDemo} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Demo</button><a href="#dashboard" onClick={onTry} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-black/35 px-6 font-bold ring-1 ring-inset ring-white/70 hover:bg-black/55"><LayoutDashboard size={18} aria-hidden="true" /> Explore Interactive Dashboard</a></div>
        </div>
        <Showcase st={st} />
      </div>
    </section>
  );
}

/* ---------- Dashboard ---------- */
export function Lanes({ rows, on, onPick }) {
  return <ol className={s.track}>{rows.map(([c, x], i) => { const body = <><span aria-hidden="true" className={s.fill} style={{ width: `calc((100% - var(--gap)) * ${pct(x.done, x.total) / 100})` }} /><span className="relative flex min-h-[52px] items-center gap-4 px-4 md:px-6"><span aria-hidden="true" className="w-5 text-2xl font-black text-white/90">{i + 1}</span><b className="flex-1">{c}</b><span className="tabular-nums"><b className="text-lg">{pct(x.done, x.total)}%</b><span className="ml-3 hidden w-[4.6rem] text-right sm:inline-block">{x.done} of {x.total}</span></span></span></>; return <li key={c}>{onPick ? <button type="button" aria-pressed={on === c} onClick={() => onPick(on === c ? '' : c)} className={`${s.lane} ${on === c ? s.on : ''}`}>{body}</button> : <div className={s.lane}>{body}</div>}</li>; })}</ol>;
}

export function Dashboard({ st, onOpen }) {
  const [f, setF] = useState({ session: '2026-27', cls: '', sec: '', upto: 9 }); const [q, setQ] = useState('');
  const h = health(st, f); const put = (k, v) => setF((x) => ({ ...x, [k]: v })); const now = f.session === '2026-27' && f.upto === 9;
  const school = health(st, { session: f.session, upto: f.upto, sec: f.sec }); const top = Math.max(1, ...h.months.map((x) => x[1]));
  const found = st.students.filter((x) => (!f.cls || x.cls === f.cls) && (!f.sec || x.sec === f.sec) && `${x.name} ${x.adm}`.toLowerCase().includes(q.trim().toLowerCase()));
  const next = camps.filter((c) => !f.cls || c[2].includes(f.cls));
  const big = [['Students with a health profile', h.profiles, `of ${h.total} students`], ['Completed check-ups', h.done, `${pct(h.done, h.total)}% of students`], ['Pending check-ups', h.pending, 'still to be seen'], ['Waiting for verification', h.awaiting, 'records'], ['Verified health cards', h.cards, `${h.sent} with families`]];
  const sel = (label, key, options, all) => <label className="block text-sm font-bold">{label}<select value={f[key]} onChange={(e) => put(key, key === 'upto' ? Number(e.target.value) : e.target.value)} className={field}>{all && <option value="">{all}</option>}{options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></label>;
  return (
    <div data-nosnippet="">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:max-w-4xl">
        <label className="block text-sm font-bold">Academic session<select value={f.session} onChange={(e) => setF((x) => ({ ...x, session: e.target.value, upto: sessions[e.target.value].length - 1 }))} className={field}>{Object.keys(sessions).map((x) => <option key={x}>{x}</option>)}</select></label>
        {sel('Class', 'cls', classes.map((x) => [x, x]), 'All classes')}{sel('Section', 'sec', [['A', 'A'], ['B', 'B']], 'All sections')}{sel('Up to the end of', 'upto', sessions[f.session].map((m, i) => [i, m === 'Jan' && f.session === '2026-27' ? 'January (today)' : m]))}
      </div>
      <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-slate-300 py-6 lg:grid-cols-5" data-figures aria-live="polite">{big.map(([k, v, x], i) => <div key={k} className={i === 0 ? 'col-span-2 lg:col-span-1' : ''}><dt className="font-bold leading-snug text-slate-800">{k}</dt><dd className="mt-1"><span className="text-5xl font-black tabular-nums tracking-tight text-slate-950">{v}</span> <span className="text-sm text-slate-600">{x}</span></dd></div>)}</dl>
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.45fr_1fr]">
        <div><H>Check-ups completed by class</H><p className="mb-4 mt-1 text-slate-700">Choose a lane to filter the dashboard. Students go at their own pace; this shows how far the school has got.</p><Lanes rows={school.byClass} on={f.cls} onPick={(c) => put('cls', c)} />
          <figure className="mt-9"><figcaption><H>Check-ups in each month{f.cls ? `, ${f.cls}${f.sec ? ` ${f.sec}` : ''}` : ''}</H></figcaption><ol className="mt-3 flex h-40 items-end gap-1.5 border-b border-slate-400 md:gap-3">{h.months.map(([m, n]) => <li key={m} className="flex h-full flex-1 flex-col justify-end text-center"><span className="text-sm font-bold tabular-nums">{n || ''}<span className="sr-only">{n ? '' : '0'} in {m}</span></span><span aria-hidden="true" className={`${s.bar} block rounded-t bg-[var(--main)]`} style={{ height: `${(n / top) * 80}%` }} /></li>)}</ol><div aria-hidden="true" className="mt-1 flex gap-1.5 text-center text-sm text-slate-600 md:gap-3">{h.months.map(([m]) => <span key={m} className="flex-1">{m}</span>)}</div></figure></div>
        <div className="space-y-6">
          <div className={panel}><label className="block font-black text-lg text-slate-950">Find a student<span className="relative mt-1.5 block"><Search size={18} aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600" /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name or admission number" className={`${field} !mt-0 pl-10`} /></span></label>
            <ul className="mt-3" aria-live="polite">{found.map((x) => <li key={x.id} className="border-t border-slate-200 first:border-0"><a href="#profile" onClick={() => onOpen(x.id)} className="flex min-h-[54px] items-center justify-between gap-3 hover:bg-slate-50"><span><b className="block text-slate-950 underline underline-offset-4">{x.name}</b><span className="text-sm text-slate-600">{x.cls} {x.sec}, {x.adm}</span></span>{now && <span className={`text-right text-sm font-bold ${stageTone[x.stage]}`}>{stageText[x.stage]}</span>}</a></li>)}{!found.length && <li className="py-3 text-slate-700">No sample student matches. Try “Kabir”.</li>}</ul></div>
          {now && <div className={`${panel} !bg-[var(--ink)] !text-white`}><h3 className="text-lg font-black">Upcoming screening sessions</h3><ul className="mt-2">{next.map(([d, t, c]) => <li key={d} className="flex gap-4 border-t border-white/20 py-2.5 first:border-0"><b className="w-14 shrink-0 text-[var(--mark)]">{day(d)}</b><span><b className="block">{t}</b><span className="text-sm">{c.length === classes.length ? 'All classes' : c.join(', ')}</span></span></li>)}</ul></div>}
        </div>
      </div>
      <div className="mt-10"><Truth>In the ERP, health staff see total students, how many were measured this quarter, measurements and screenings still pending, and open follow-ups. They filter by class and section and search by name or admission number. Class-by-class charts, past sessions, date filters and scheduled screening sessions are shown here as a demo.</Truth></div>
    </div>
  );
}

/* ---------- Student profile ---------- */
export function Profile({ st, act, id, setId }) {
  const x = st.students.find((k) => k.id === id); const [open, setOpen] = useState(true); const seen = reached(x, 'recorded');
  return (
    <div data-nosnippet="">
      <KidPicker kids={st.students} id={id} onPick={setId} />
      <div className="mt-7 grid grid-cols-1 overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200 lg:grid-cols-[290px_1fr]" data-profile>
        <div className="bg-[var(--ink)] p-6 text-white"><Portrait look={x.look} name={x.name} className="h-[190px] w-[152px] rounded-2xl" /><h3 className="mt-4 text-3xl font-black">{x.name}</h3><p>{x.cls} {x.sec}, {x.house} House</p><p className="text-white/85">Admission no. {x.adm}</p><p className="mt-5 border-t border-white/25 pt-4 text-sm text-white/85">This period</p><p className="text-xl font-black text-[var(--mark)]" aria-live="polite">{stageText[x.stage]}</p></div>
        <div className="p-5 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3"><H>Latest check-up</H><button type="button" aria-pressed={open} onClick={() => setOpen(!open)} className={line}><Lock size={16} aria-hidden="true" /> {open ? 'See it as a class teacher' : 'See it as health staff'}</button></div>
          {!open ? <div className="mt-5 rounded-2xl bg-slate-100 p-8 text-center"><Lock size={30} aria-hidden="true" className="mx-auto text-slate-700" /><p className="mt-3 text-xl font-black">This record is closed to class teachers</p><p className="mx-auto mt-2 max-w-md text-slate-700">Only health staff, the principal and administrators can open the health module. A parent sees their own child’s record in the app.</p></div> : <>
            {seen ? <><dl className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">{examParts.map((p, i) => <div key={p} className="border-l-4 border-slate-300 pl-3"><dt className="text-sm text-slate-600">{p}</dt><dd className={`font-black ${examTone[x.exam[i]]}`}>{x.exam[i]}</dd></div>)}</dl><p className="mt-5 text-lg leading-8 text-slate-900">“{x.note || 'No observation written.'}”</p><p className="text-sm text-slate-600">School health professional, {day(x.date, true)}</p></> : <p className="mt-4 text-lg text-slate-700">No check-up yet this session. <a href="#workflow" className="font-bold text-[var(--main)] underline underline-offset-4">Record one</a></p>}
            <div className="mt-7 grid gap-7 md:grid-cols-2"><div><H>Record history</H><ol className="mt-2">{x.history.map(([d, t]) => <li key={d} className="flex justify-between gap-4 border-t border-slate-200 py-2.5"><span>{t}</span><b className="shrink-0">{day(d, true)}</b></li>)}</ol></div>
              <div><H>What happens next</H><dl className="mt-2">{[['Follow-up', x.follow && seen ? `${x.follow[1]}, by ${day(x.follow[0])}` : 'None advised'], ['Health card', reached(x, 'published') ? 'With the family' : reached(x, 'verified') ? 'Ready to publish' : 'After verification'], ['Emergency details', x.family === 'waiting' ? 'Family sent an update' : x.family ? 'Update verified' : 'School verified']].map(([k, v]) => <div key={k} className="flex justify-between gap-5 border-t border-slate-200 py-2.5"><dt className="shrink-0 text-slate-600">{k}</dt><dd className="text-right font-bold">{v}</dd></div>)}</dl>{x.family === 'waiting' && <button type="button" className={`${solid} mt-2`} onClick={() => act({ type: 'confirm', id })}><Check size={16} aria-hidden="true" /> Verify family update</button>}</div></div></>}
        </div>
      </div>
      <div className="mt-8"><Truth>The ERP uses the same three screening results: Normal, Review advised and Not checked. It also stores height, weight and BMI for health staff, and a school can hide BMI and the weight chart from families. EduBridge gives no body rating, ranking or diagnosis. Follow-ups are flagged with a note; the dated reminder shown here is a demo.</Truth></div>
    </div>
  );
}

/* ---------- Five-step workflow ---------- */
const words = [['Select student', 'Choose who is being seen today'], ['Record check-up', 'A health professional enters what they observed'], ['Submit', 'The entry is locked and waits for a second look'], ['Verify record', 'An authorised person confirms it'], ['Publish health card', 'The family can open it']];
export function Workflow({ st, act, id, setId, onStep, onCard }) {
  const x = st.students.find((k) => k.id === id); const at = steps.indexOf(x.stage); const [exam, setExam] = useState({}); const [note, setNote] = useState({});
  const mine = exam[id] || (at > 0 ? x.exam : Array(4).fill('Not checked')); const text = note[id] ?? x.note; const [err, setErr] = useState(''); const h = health(st, { cls: x.cls }); const all = health(st);
  const go = (type) => { if (type === 'record' && (mine.every((v) => v === 'Not checked') || !text.trim())) { setErr('Enter at least one result and an observation.'); return; } setErr(''); onStep?.(type === 'record' ? 'record' : steps[at + 1]); act(type === 'record' ? { type, id, exam: mine, note: text.trim() } : { type, id }); };
  return (
    <div data-nosnippet="">
      <ol className="grid grid-cols-1 gap-x-3 gap-y-2 sm:grid-cols-5">{words.map(([t, d], i) => { const done = i <= at; const now = i === at + 1; return <li key={t} aria-current={now ? 'step' : undefined} className={`border-t-[6px] pt-2 ${done ? 'border-[var(--mark)]' : now ? 'border-white' : 'border-white/25'}`}><p className="font-black">{i + 1}. {t}{done && <span className="sr-only"> (done)</span>}</p><p className="hidden text-sm text-white/85 sm:block">{d}</p></li>; })}</ol>
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_1fr]">
        <div className="rounded-3xl bg-white p-5 text-slate-900 md:p-8" data-flow>
          <label className="block font-bold">Student<select value={id} onChange={(e) => { setErr(''); setId(e.target.value); }} className={field}>{st.students.map((k) => <option key={k.id} value={k.id}>{k.name}, {k.cls} {k.sec} ({stageText[k.stage].toLowerCase()})</option>)}</select></label>
          {at < 2 ? <><div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">{examParts.map((p, i) => <label key={p} className="block text-sm font-bold">{p}<select value={mine[i]} onChange={(e) => setExam({ ...exam, [id]: mine.map((v, k) => (k === i ? e.target.value : v)) })} className={field}>{examOptions.map((o) => <option key={o}>{o}</option>)}</select></label>)}</div><label className="mt-5 block font-bold">Observation by the health professional<textarea rows={2} maxLength={160} value={text} onChange={(e) => setNote({ ...note, [id]: e.target.value })} className={field} /></label>{err && <p role="alert" className="mt-2 font-bold text-red-700">{err}</p>}</> : <div className={`mt-5 rounded-2xl bg-slate-50 p-5 ${s.pop}`} key={x.stage}><p className="text-lg font-black">{stageText[x.stage]}</p><p className="mt-1 leading-7">“{x.note}” Checked on {day(x.date, true)}{x.checked ? `, verified on ${day(x.checked, true)}` : ''}.</p></div>}
          <div className="mt-6 flex flex-wrap gap-2">
            {at < 2 && <button type="button" onClick={() => go('record')} className={at === 0 ? solid : line}>{at === 0 ? 'Record check-up' : 'Save changes'}</button>}
            {at === 0 && <button type="button" onClick={() => { setErr(''); setExam({ ...exam, [id]: ['Normal', 'Review advised', 'Normal', 'Normal'] }); setNote({ ...note, [id]: 'Finds small print hard to read. An eye check is suggested.' }); }} className={line}>Fill a sample entry</button>}
            {at === 1 && <button type="button" onClick={() => go('next')} className={solid}><Send size={16} aria-hidden="true" /> Submit for verification</button>}
            {at === 2 && <button type="button" onClick={() => go('next')} className={solid}><Check size={16} aria-hidden="true" /> Verify record</button>}
            {at === 3 && <button type="button" onClick={() => go('next')} className={solid}><HeartPulse size={16} aria-hidden="true" /> Publish health card</button>}
            {at === 4 && <><a href="#health-card" onClick={() => onCard(id)} className={solid}>See the card</a><button type="button" onClick={() => { act({ type: 'again', id }); setExam({ ...exam, [id]: undefined }); setNote({ ...note, [id]: undefined }); }} className={line}><RotateCcw size={16} aria-hidden="true" /> Start again for {x.name.split(' ')[0]}</button></>}
          </div>
        </div>
        <div><h3 className="text-xl font-black">The dashboard follows each step</h3><dl className="mt-3" aria-live="polite" data-follow>{[[`Completed in ${x.cls}`, `${h.done} of ${h.total}`], ['Waiting for verification', all.awaiting], ['Verified health cards', all.cards], ['Cards with families', all.sent], ['Still pending in the school', all.pending]].map(([k, v]) => <div key={k} className="flex items-baseline justify-between gap-4 border-t border-white/25 py-3"><dt>{k}</dt><dd className="text-3xl font-black tabular-nums text-[var(--mark)]">{v}</dd></div>)}</dl><p className="mt-4 leading-7 text-white/90">Software cannot examine a child. A qualified health professional should do the check-up, write the observation and review the record before it is relied on.</p></div>
      </div>
      <div className="mt-9"><Truth dark>All entries here are demonstration data and disappear when you leave. In the ERP, a check-up entered by health staff is saved as verified in their name, and the family is alerted and can see it straight away. Updates sent by a family do wait for the school to verify them. The separate submit and publish steps are not in the current version.</Truth></div>
    </div>
  );
}

/* ---------- Parent phone ---------- */
export function ParentPhone({ st, act, id, brand, small, place }) {
  const x = st.students.find((k) => k.id === id); const [tab, setTab] = useState('record'); const out = reached(x, 'published'); const card = 'rounded-2xl bg-white p-3.5 ring-1 ring-slate-200';
  const past = out ? x.history : x.history.filter((h) => h[0] !== x.date);
  return (
    <div role="group" aria-label={`Parent app preview for ${x.name}, ${place}`} className="mx-auto w-full max-w-[290px] overflow-hidden rounded-[2.4rem] border-[9px] border-slate-950 bg-slate-100 text-slate-900 shadow-2xl shadow-slate-950/30" data-phone={small ? 'small' : 'main'}>
      <div className="bg-[#143c86] px-4 pb-3 pt-4 text-white"><p className="truncate text-sm">{brand.school || 'Your School'}</p><p className="text-lg font-black">My Health &amp; Growth</p></div>
      {!small && <div className="grid grid-cols-3 bg-white text-sm" role="group" aria-label="Phone sections">{[['record', 'Record'], ['past', 'History'], ['news', 'Alerts']].map(([k, t]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={`min-h-[44px] border-b-[3px] font-bold ${tab === k ? 'border-[#143c86] text-[#143c86]' : 'border-transparent text-slate-700'}`}>{t}</button>)}</div>}
      <div className={`${small ? 'h-[330px]' : 'h-[420px]'} space-y-3 overflow-y-auto p-3`} tabIndex={0} role="region" aria-label={`Phone screen, ${place}`}>
        <div className="flex items-center gap-3"><Portrait look={x.look} name={x.name} className="h-12 w-12 rounded-full" /><p><b className="block">{x.name}</b><span className="text-sm text-slate-600">{x.cls} {x.sec}</span></p></div>
        {(small || tab === 'record') && (out ? <><div className={card}><p className="font-black">Health screening</p><p className="text-sm text-slate-600">{day(x.date, true)}</p><dl className="mt-1">{examParts.map((p, i) => <div key={p} className="flex justify-between py-1 text-sm"><dt>{p}</dt><dd className={`font-bold ${examTone[x.exam[i]]}`}>{x.exam[i]}</dd></div>)}</dl></div><div className={card}><p className="font-black">Observation</p><p className="text-sm leading-6">{x.note}</p>{x.follow && <p className="mt-1 text-sm font-bold text-[#8a4b00]">Follow-up advised</p>}</div></> : <div className={card}><p className="font-black">Nothing new yet</p><p className="mt-1 text-sm leading-6">The school will share this session’s check-up when it is ready.</p></div>)}
        {!small && tab === 'record' && <div className={card}><p className="font-black">Emergency details</p><p className="text-sm leading-6">{x.family === 'waiting' ? 'Sent. The school will verify it.' : x.family ? 'Your update is verified by the school.' : 'Has a phone number or allergy changed?'}</p>{!x.family && <button type="button" onClick={() => act({ type: 'family', id })} className="mt-2 min-h-[44px] w-full rounded-xl bg-[#143c86] text-sm font-bold text-white">Send an update</button>}</div>}
        {!small && tab === 'past' && <ul className="space-y-2.5">{past.map(([d, t]) => <li key={d} className={card}><b className="block">{t}</b><span className="text-sm text-slate-600">{day(d, true)}</span></li>)}</ul>}
        {!small && tab === 'news' && (out ? <div className={card}><p className="font-black">Health Record Updated</p><p className="text-sm leading-6">A new health screening record is available in My Health &amp; Growth.</p></div> : <p className={card}>No health alert.</p>)}
      </div>
    </div>
  );
}

/* ---------- Privacy ---------- */
export function Privacy({ st }) {
  const [who, setWho] = useState('teacher'); const a = access.find((x) => x[0] === who); const kid = st.students.find((x) => x.id === 'arjun');
  const sees = { health: true, principal: true, parent: reached(kid, 'published') }[who];
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Who is asking?">{access.map(([k, t]) => <button key={k} type="button" aria-pressed={who === k} onClick={() => setWho(k)} className={pick(who === k)}>{t}</button>)}</div>
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]" aria-live="polite" data-privacy>
        <div className={`rounded-3xl p-6 md:p-8 ${sees ? 'bg-white ring-1 ring-slate-200' : 'bg-slate-900 text-white'}`}><p className={`text-sm ${sees ? 'text-slate-600' : 'text-white/85'}`}>Arjun Pillai’s check-up, opened by {a[1].toLowerCase()}</p>{sees ? <><p className="mt-2 text-2xl font-black text-slate-950">Record open</p><dl className="mt-3">{examParts.map((p, i) => <div key={p} className="flex justify-between border-t border-slate-200 py-2"><dt>{p}</dt><dd className={`font-bold ${examTone[kid.exam[i]]}`}>{kid.exam[i]}</dd></div>)}</dl></> : <><Lock size={34} aria-hidden="true" className="mt-5 text-[var(--mark)]" /><p className="mt-3 text-2xl font-black">{who === 'parent' ? 'Not published yet' : 'No access'}</p><p className="mt-2 leading-7">{who === 'parent' ? 'In this demo the family sees the record after it is verified and published. Take Arjun through the steps above, then look again.' : 'The name on a roster or class list gives no way into the health record.'}</p></>}</div>
        <div><h3 className="text-2xl font-black text-slate-950">{a[1]}</h3><p className="text-slate-700">{a[2]}</p><div className="mt-5 grid gap-6 sm:grid-cols-2">{[['Can open', a[3], 'border-[var(--main)]'], ['Stays closed', a[4], 'border-slate-400']].map(([t, list, c]) => <div key={t} className={`border-l-4 pl-4 ${c}`}><h4 className="font-black">{t}</h4><ul className="mt-1 space-y-1.5 leading-6">{list.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div></div>
      </div>
      <ul className="mt-12 grid gap-x-12 md:grid-cols-2">{[['Changes are logged', 'Each new check-up, profile edit and verification is stored with the person who made it.'], ['Families see one child', 'The app opens the record linked to the parent’s login. Family updates can be switched off by the school.'], ['The AI assistant leaves details out', 'It can say that follow-ups are open, but not what they are about.'], ['Report cards are separate', 'Teachers enter the health details printed on a report card on another screen. That does not open the health module.']].map(([t, x]) => <li key={t} className="border-t border-slate-300 py-4"><h3 className="text-lg font-black text-slate-950">{t}</h3><p className="leading-7 text-slate-700">{x}</p></li>)}</ul>
    </div>
  );
}
