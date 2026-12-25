import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BarChart3, CalendarCheck, CalendarClock, Check, Pause, Play, RotateCcw } from 'lucide-react';
import { factors, parameters, sessions, teachers } from '../../data/appraisal';
import { Truth } from '../tasks/ui';
import { Bar, Dot, Face, H, Lines, Table, Tag, TeacherPicker, Wheel, color, field, line, panel, pick, show } from './ui';
import { NOW, byId, evidence, factorById, insight, overall, pct, team, trend } from './store';
import s from '../../styles/Appraisal.module.css';

const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
/* ---------- Hero ---------- */
const cast = [['meera', 'Meera Nair'], ['joseph', 'Joseph Mathew'], ['harleen', 'Harleen Kaur']];
export function Hero({ st, onDemo, onTry }) {
  const [k, setK] = useState(0); const [m, setM] = useState(8); const [run, setRun] = useState(false); const t = byId[cast[k][0]];
  // Starts once, after the page has settled, and stops at the last month. Nothing moves for visitors who prefer less motion.
  useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined; const x = setTimeout(() => { setM(3); setRun(true); }, 2600); return () => clearTimeout(x); }, []);
  useEffect(() => { if (!run) return undefined; const x = setTimeout(() => { if (m >= 9) { setRun(false); return; } setM(m + 1); }, 1300); return () => clearTimeout(x); }, [run, m]);
  const ev = evidence(t, NOW, m); const w = st.w; const o = overall(ev, w); const list = trend(t, NOW, w); const i = insight(t, evidence(t, NOW), w); const names = sessions[NOW].months;
  return (
    <section className={s.hero} aria-labelledby="page-title">
      <img src="/images/appraisal/boards-1920.webp" srcSet="/images/appraisal/boards-900.webp 900w, /images/appraisal/boards-1920.webp 1920w" sizes="100vw" alt="A quiet classroom with equations across two long blackboards" width="1920" height="1440" fetchPriority="high" />
      <div className={`${wrap} grid grid-cols-1 items-center gap-12 pb-16 pt-8 lg:grid-cols-[1fr_1.08fr] lg:pb-20`}>
        <div>
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap gap-2 text-sm"><Link href="/" className="hover:underline">Home</Link><span aria-hidden="true">/</span><Link href="/modules" className="hover:underline">Modules</Link><span aria-hidden="true">/</span><span aria-current="page" className="font-bold">Teacher Performance</span></nav>
          <h1 id="page-title" className="text-balance text-[2.1rem] font-black leading-[1.06] tracking-tight sm:text-5xl xl:text-[3.4rem]">AI-Powered Teacher Performance &amp; Appraisal Software for Schools and Colleges</h1>
          <p className="mt-6 text-balance text-2xl font-black text-[var(--mark)]">Recognize Every Contribution. Empower Every Teacher.</p>
          <p className="mt-4 max-w-xl text-lg leading-8">Transform everyday academic and administrative activities into meaningful, evidence-based performance insights. Build transparent appraisals, recognize achievements and support continuous professional development.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#dashboard" onClick={onTry} className="btn-primary"><BarChart3 size={18} aria-hidden="true" /> Explore Live Performance Dashboard</a><button type="button" onClick={onDemo} className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 font-bold ring-1 ring-inset ring-white/70 hover:bg-white/10"><CalendarCheck size={18} aria-hidden="true" /> Book a Personalized Demo</button></div>
        </div>
        <div className="min-w-0" data-nosnippet="">
          <div className={`${s.sheet} rounded-3xl p-4 sm:p-6`} data-hero>
            <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><Face t={t} className="h-16 w-16 rounded-2xl" /><div><p className="text-xl font-black leading-tight">{t.name}</p><p className="text-sm text-slate-600">{t.role}, {t.subjects.split(',')[0]}</p></div></div>
              <div className="flex gap-1.5" role="group" aria-label="Sample teacher">{cast.map(([id, name], x) => <button key={id} type="button" aria-label={name} aria-pressed={x === k} onClick={() => setK(x)} className={`h-11 w-11 overflow-hidden rounded-full ${x === k ? 'ring-[3px] ring-[var(--main)] ring-offset-2' : 'opacity-75 ring-1 ring-slate-300'}`}><Face t={byId[id]} className="h-full w-full" /></button>)}</div></div>
            <div className="mt-4 grid grid-cols-1 items-center gap-5 sm:grid-cols-[210px_1fr]">
              <Wheel ev={ev} w={w} size={230}><span className="text-sm font-bold text-slate-600">{names[m]}</span><span className="text-4xl font-black tabular-nums leading-none">{show(o.score)}</span><span className="mt-1 text-sm text-slate-600">{o.coverage}% evidence</span></Wheel>
              <ul className="space-y-2 text-[15px]">{[['PLN', 'Lesson plans'], ['DIA', 'Class diary'], ['ASM', 'Assessments'], ['DUT', 'Duties'], ['ACH', 'Contribution']].map(([id, n]) => <li key={id} className="grid grid-cols-[6.6rem_1fr_3rem] items-center gap-2.5"><span className="font-semibold">{n}</span><Bar value={ev[id].score ?? 0} max={100} color={color[factorById[id].group]} /><span className="text-right font-bold tabular-nums">{ev[id].score === null ? '–' : Math.round(ev[id].score)}<span className="sr-only">{ev[id].score === null ? 'no evidence' : ''}</span></span></li>)}</ul>
            </div>
            <div className="mt-4 flex items-center gap-3 border-t border-slate-200 pt-4"><button type="button" onClick={() => { if (!run && m >= 9) setM(3); setRun(!run); }} aria-label={run ? 'Pause the months' : 'Play the months'} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--main)] text-white">{run ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}</button>
              <div className="grid flex-1 grid-cols-10 items-end gap-1" role="group" aria-label="Choose a month">{list.map((x) => <button key={x.name} type="button" aria-pressed={x.m === m} aria-label={`${x.name}, ${show(x.score)}`} onClick={() => { setRun(false); setM(x.m); }} className="flex h-[74px] flex-col items-center justify-end"><span aria-hidden="true" className={`${s.bar} w-full rounded-t ${x.m === m ? 'bg-[var(--main)]' : 'bg-slate-300'}`} style={{ height: `${Math.max(8, (x.score - 40) * 0.8)}px` }} /><span className={`mt-1 text-xs ${x.m === m ? 'font-black' : 'text-slate-600'}`}><span className="sm:hidden">{x.name[0]}</span><span className="hidden sm:inline">{x.name}</span></span></button>)}</div></div>
            <p className="mt-4 rounded-2xl bg-[var(--tint)] p-3.5 text-[15px] leading-6"><b>For the discussion: </b>strong in {i.strong.slice(0, 2).map((f) => f.name.toLowerCase()).join(' and ')}. {i.steps[0]}</p>
          </div>
          <p className="mt-3 text-sm">Fictional teachers and records. Portraits are drawn.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Command centre ---------- */
export function Command({ st, act }) {
  const [dept, setDept] = useState(''); const [role, setRole] = useState(''); const [who, setWho] = useState(''); const pool = teachers.filter((t) => t.inst === st.inst); const uniq = (k) => [...new Set(pool.map((t) => t[k]))].sort();
  const d = team(st, { dept, role, who }); const M = sessions[st.session].months; const clear = () => { setDept(''); setRole(''); setWho(''); };
  const sel = (t, v, set, all, opts) => <label className="block min-w-0 text-sm font-bold">{t}<select value={v} onChange={(e) => set(e.target.value)} className={field}>{all && <option value="">{all}</option>}{opts.map((o) => (Array.isArray(o) ? <option key={o[0]} value={o[0]}>{o[1]}</option> : <option key={o}>{o}</option>))}</select></label>;
  const line3 = M.map((_, m) => { const x = team({ ...st, month: m }, { dept, role, who }); return x.avg; }); const P = ([a, b]) => (b ? Math.round(pct(a, b)) : null); const act3 = M.map((_, m) => P(team({ ...st, month: m }, { dept, role, who }).plans));
  const figures = [['Teaching staff', d.total, st.inst === 'school' ? 'in this sample school' : 'in this sample college'], ['Reviews completed', d.done, `of ${d.total}`], ['Reviews pending', d.pending, d.pending ? 'dates are set' : 'none left'], ['Average indicator', d.avg === null ? '–' : d.avg, `${d.coverage}% evidence coverage`], ['Academic activity', `${P(d.activity) ?? '–'}%`, `${d.activity[0]} of ${d.activity[1]} records`], ['Lesson planning', `${P(d.plans) ?? '–'}%`, `${d.plans[0]} of ${d.plans[1]} plans`]];
  return (
    <div data-nosnippet="">
      <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex gap-2" role="group" aria-label="School or college">{[['school', 'School'], ['college', 'College']].map(([k, t]) => <button key={k} type="button" aria-pressed={st.inst === k} onClick={() => { clear(); act({ type: 'inst', inst: k }); }} className={pick(st.inst === k)}>{t}</button>)}</div><button type="button" onClick={() => { clear(); act({ type: 'reset' }); }} className={line}><RotateCcw size={16} aria-hidden="true" /> Reset Demo</button></div>
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-5">{sel('Academic session', st.session, (v) => act({ type: 'when', session: v }), null, Object.keys(sessions))}{sel('Month', st.month, (v) => act({ type: 'when', month: Number(v) }), null, [[-1, 'Whole session'], ...M.map((x, i) => [i, x])])}{sel('Department', dept, (v) => { setDept(v); setWho(''); }, 'All departments', uniq('dept'))}{sel('Designation', role, (v) => { setRole(v); setWho(''); }, 'All designations', uniq('role'))}<div className="col-span-2 md:col-span-1">{sel('Teacher', who, setWho, 'All teachers', pool.filter((t) => (!dept || t.dept === dept) && (!role || t.role === role)).map((t) => [t.id, t.name]))}</div></div>
      {!d.total ? <p className={`${panel} mt-6`}>No sample teacher matches these filters. <button type="button" onClick={clear} className="font-bold text-[var(--main)] underline underline-offset-4">Clear filters</button></p> : <>
        <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-slate-300 py-6 md:grid-cols-3 xl:grid-cols-6" data-figures aria-live="polite">{figures.map(([k, v, x]) => <div key={k}><dt className="font-bold leading-snug text-slate-800">{k}</dt><dd className="mt-1"><span className="block text-[2.6rem] font-black leading-none tabular-nums tracking-tight text-slate-950">{v}</span><span className="mt-1 block text-sm text-slate-600">{x}</span></dd></div>)}</dl>
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className={`${panel} lg:col-span-2`}><H>{who ? `${byId[who].name}, month by month` : 'The team, month by month'}</H><Lines label="Average indicator and lesson planning by month" names={M} series={[{ name: 'Average indicator', color: '#8c1d40', data: line3 }, { name: 'Plans submitted, %', color: '#00897b', data: act3 }]} min={40} height={230} /></div>
          <div className={panel}><H>Next appraisal discussions</H>{d.next.length ? <ul className="mt-2">{d.next.slice(0, 5).map(({ t }) => <li key={t.id} className="flex items-center gap-3 border-t border-slate-200 py-2.5 first:border-0"><CalendarClock size={20} aria-hidden="true" className="shrink-0 text-[var(--main)]" /><span className="min-w-0 flex-1"><b className="block leading-tight">{t.name}</b><span className="text-sm text-slate-600">{t.dept}</span></span><b className="shrink-0 text-sm">{st.review[t.id].date}</b></li>)}</ul> : <p className="mt-3 text-slate-700">Every review here is complete.</p>}</div>
          <div className={`${panel} lg:col-span-2`} data-depts><H>Departments</H><p className="mb-3 text-sm text-slate-600">In alphabetical order, to plan support. Departments are not ranked.</p><Table label="Department overview" head={['Department', 'Staff', 'Plans', 'Diary', 'Units done', 'Reviewed']} rows={d.depts.map((x) => [x.name, x.n, `${P(x.plans) ?? '–'}%`, `${P(x.diary) ?? '–'}%`, x.units[1] ? `${x.units[0]} of ${x.units[1]}` : 'Not used', `${x.reviewed} of ${x.n}`])} /></div>
          <div className={panel}><H>Recorded achievements</H>{d.wins.length ? <ul className="mt-2 max-h-[290px] overflow-y-auto" tabIndex={0} aria-label="Recorded achievements">{d.wins.map((x) => <li key={x.t.id + x.title} className="border-t border-slate-200 py-2.5 first:border-0"><b className="block leading-snug">{x.title}</b><span className="text-sm text-slate-600">{x.t.name}, {x.month}</span></li>)}</ul> : <p className="mt-3 text-slate-700">None recorded in this period.</p>}</div>
        </div></>}
      <div className="mt-9"><Truth>The ERP’s Teacher Performance Board opens one teacher and one month at a time, with a team overview for management. Department and designation filters, review dates and the pending count are shown here as a demo. Notes like this one mark the difference across the page.</Truth></div>
    </div>
  );
}

/* ---------- Teacher profile ---------- */
export function Profile({ st, act }) {
  const t = byId[st.id]; const [tab, setTab] = useState('work'); const ev = evidence(t, NOW, -1, st.fix[t.id]); const o = overall(ev, st.w); const list = trend(t, NOW, st.w, st.fix[t.id]); const M = sessions[NOW].months;
  const facts = [['Teaches', t.subjects], ['Classes', t.classes.join(', ')], ['Department', t.dept], ['Employee ID', t.code], ['With us since', t.since]]; const strong = insight(t, ev, st.w).strong;
  return (
    <div data-nosnippet="">
      <TeacherPicker list={teachers.filter((x) => x.inst === st.inst)} id={st.id} onPick={(id) => act({ type: 'pick', id })} />
      <div className="mt-7 grid grid-cols-1 overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200 lg:grid-cols-[300px_1fr]" data-profile>
        <div className="bg-[var(--ink)] p-6 text-white md:p-7"><Face t={t} className="h-[200px] w-[160px] rounded-2xl" /><h3 className="mt-4 text-3xl font-black leading-tight">{t.name}</h3><p className="text-lg text-[var(--mark)]">{t.role}</p><dl className="mt-5 space-y-3">{facts.map(([k, v]) => <div key={k}><dt className="text-sm text-white/80">{k}</dt><dd className="font-bold leading-snug">{v}</dd></div>)}</dl></div>
        <div className="min-w-0 p-5 md:p-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-[1fr_1.3fr]"><div><H>Strongest records this session</H><ul className="mt-3 space-y-2.5">{strong.map((f) => <li key={f.id} className="flex items-start gap-2.5"><Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-emerald-700" /><span><b>{f.name}</b><span className="block text-[15px] leading-6 text-slate-700">{f.why}</span></span></li>)}</ul></div>
            <div><H>Monthly indicator</H><p className="text-sm text-slate-600">{o.score} for the session, {o.coverage}% of the weightage has evidence</p><Lines label={`Monthly indicator for ${t.name}`} names={M} min={40} series={[{ name: 'Indicator', color: '#8c1d40', data: list.map((x) => x.score) }]} height={150} /></div></div>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Profile sections">{[['work', 'Responsibilities'], ['wins', 'Achievements'], ['learn', 'Training'], ['notes', 'Observations']].map(([k, n]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={pick(tab === k)}>{n}</button>)}</div>
          <div className="mt-5 min-h-[170px]" aria-live="polite">
            {tab === 'work' && <div className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2"><ul>{t.areas.map((x) => <li key={x} className="border-t border-slate-200 py-2.5 font-semibold">{x}</li>)}</ul><ul>{t.duty.map(([m, x]) => <li key={x} className="flex justify-between gap-4 border-t border-slate-200 py-2.5"><span>{x}</span><b className="shrink-0">{M[m]}</b></li>)}</ul></div>}
            {tab === 'wins' && <ul>{t.ach.map(([m, x]) => <li key={x} className="flex justify-between gap-4 border-t border-slate-200 py-2.5"><span className="text-lg">{x}</span><b className="shrink-0">{M[m]}</b></li>)}</ul>}
            {tab === 'learn' && <ul>{t.pd.map(([m, x, h, y]) => <li key={x} className="flex flex-wrap justify-between gap-x-4 border-t border-slate-200 py-2.5"><span className="text-lg">{x}</span><span><b>{M[m]}</b>, {h} hours, {y ? 'attended' : 'to be rebooked'}</span></li>)}</ul>}
            {tab === 'notes' && <ul>{t.obs.map(([m, by, x]) => <li key={x} className="border-t border-slate-200 py-3"><p className="text-lg leading-8">“{x}”</p><p className="text-sm font-bold text-slate-600">{by}, {M[m]}</p></li>)}</ul>}
          </div>
        </div>
      </div>
      <div className="mt-8"><Truth>The ERP stores the profile, timetable, attendance, plans, diary, results, duties and achievements today. A training record, classroom observations and development goals for each teacher are being built, so those tabs show where the profile is going. For the everyday view of a teacher’s work, see the <Link href="/teacher-360-view" className="font-bold text-[var(--main)] underline underline-offset-4">Teacher 360° view</Link>.</Truth></div>
    </div>
  );
}

/* ---------- Parameters and evidence ---------- */
const stateText = { score: ['Counts in the score', 'bg-emerald-50 text-emerald-900'], beside: ['Recorded in the ERP, not scored', 'bg-slate-100 text-slate-800'], build: ['Being built', 'bg-amber-50 text-[#7a4200]'] };
export function Evidence({ st, act, on, setOn, onOpen }) {
  const t = byId[st.id]; const [cat, setCat] = useState(0); const ev = evidence(t, st.session, st.month, st.fix[t.id]); const f = ev[on]; const M = sessions[st.session].months; const open = (id) => { setOn(id); onOpen?.(id); };
  return (
    <div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Parameter group">{parameters.map(([n], i) => <button key={n} type="button" aria-pressed={cat === i} onClick={() => setCat(i)} className={pick(cat === i)}>{n}</button>)}</div>
          {parameters.map(([n, list], i) => <div key={n} hidden={cat !== i} className="mt-6"><h3 className="text-xl font-black text-slate-950">{n}</h3><ul className="mt-2">{list.map(([x, how, id]) => <li key={x} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-slate-300 py-2.5"><span>{id ? <button type="button" onClick={() => open(id)} aria-pressed={on === id} className={`min-h-[36px] text-left font-semibold underline underline-offset-4 ${on === id ? 'text-[var(--main)]' : 'text-slate-950'}`}>{x}</button> : <span className="inline-flex min-h-[36px] items-center font-semibold text-slate-950">{x}</span>}</span><span className={`rounded-full px-2.5 py-1 text-sm font-semibold ${stateText[how][1]}`}>{stateText[how][0]}</span></li>)}</ul></div>)}
        </div>
        <div className={`${panel} self-start lg:sticky lg:top-24`} data-nosnippet="" data-evidence aria-live="polite">
          <div className="grid grid-cols-2 gap-3"><label className="block text-sm font-bold">Teacher<select value={st.id} onChange={(e) => act({ type: 'pick', id: e.target.value })} className={field}>{teachers.filter((x) => x.inst === st.inst).map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label><label className="block text-sm font-bold">Period<select value={st.month} onChange={(e) => act({ type: 'when', month: Number(e.target.value) })} className={field}><option value={-1}>Session {st.session}</option>{M.map((m, i) => <option key={m} value={i}>{m}</option>)}</select></label></div>
          <label className="mt-3 block text-sm font-bold">Factor<select value={on} onChange={(e) => open(e.target.value)} className={field}>{factors.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
          <div key={`${on}${st.id}${st.month}${st.session}`} className={s.pop}>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-3"><div><h3 className="flex items-center gap-2 text-2xl font-black"><Dot c={color[f.group]} />{f.name}</h3><p className="mt-1 text-sm text-slate-600">From: {f.from}</p></div><p className="text-right"><span className={`block font-black tabular-nums leading-none ${f.score === null ? 'text-xl text-slate-600' : 'text-5xl'}`}>{show(f.score)}</span><Tag state={f.state} /></p></div>
            <p className="mt-4 rounded-2xl bg-[var(--tint)] p-4 text-lg leading-7">{f.why}</p>
            {f.state === 'gap' && <div className="mt-4 rounded-2xl bg-amber-50 p-4"><p className="font-bold text-[#7a4200]">{f.gap} It is waiting, not marked as absent.</p><div className="mt-2 flex flex-wrap gap-2">{[['present', 'Was present'], ['duty', 'On official duty'], ['leave', 'On approved leave']].map(([k, n]) => <button key={k} type="button" className={line} onClick={() => act({ type: 'fix', id: t.id, how: k })}>{n}</button>)}</div></div>}
            {st.fix[t.id] && on === 'ATT' && <p className="mt-4 rounded-2xl bg-emerald-50 p-4 font-bold text-emerald-900">Corrected: {{ present: 'present', duty: 'on official duty, left out of the score', leave: 'on approved leave, left out of the score' }[st.fix[t.id]]}.</p>}
            {f.nums.length > 0 && <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-3">{f.nums.map(([k, v]) => <div key={k} className="border-l-4 pl-3" style={{ borderColor: color[f.group] }}><dt className="text-sm text-slate-600">{k}</dt><dd className="text-xl font-black tabular-nums">{v}</dd></div>)}</dl>}
            {f.rows?.rows.length > 0 && <div className="mt-6"><H>Records behind it</H><Table label={`${f.name} records`} {...f.rows} /></div>}
            <p className="mt-4 text-[15px] leading-6 text-slate-700"><b>Rule:</b> {f.rule}{!f.live && ' In the ERP this does not change the score yet.'}</p>
          </div>
        </div>
      </div>
      <div className="mt-9"><Truth>“How calculated” and “View records” work like this in the ERP for the nine live factors. One difference to know: the ERP counts a day with no attendance entry as absent until someone corrects it or saves a dated exception. Complete the attendance register before opening a review.</Truth></div>
    </div>
  );
}
