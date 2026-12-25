import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeftRight, ArrowRight, Bell, CalendarCheck, Check, Expand, ImageUp, Moon, Play, RotateCcw, ScanLine, Smartphone, Sun, X } from 'lucide-react';
import Portrait from '../reportcard/Portrait';
import { Truth, field, line } from '../tasks/ui';
import { ai, alerts, branding, kinds, launch, links, published, roles, status } from '../../data/brandedApp';
import { nameOf, samples, shortName, start, tones } from './brand';
import Phone, { Icon, Tag, roleOf } from './Phone';
import s from '../../styles/BrandedApp.module.css';

const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const pill = (on) => `min-h-[44px] rounded-full px-4 text-sm font-bold ${on ? 'bg-[var(--p)] text-[var(--on)] ring-2 ring-[var(--p)]' : 'bg-white text-slate-900 ring-1 ring-inset ring-slate-400 hover:bg-slate-50'}`;
const H3 = ({ children }) => <h3 className="text-2xl font-black leading-tight text-slate-950">{children}</h3>;
export function Feats({ role, only, cols = 'sm:grid-cols-2' }) {
  const list = roleOf[role].feats.filter((f) => !only || only.includes(f[2]));
  return <ul className={`grid grid-cols-1 gap-x-10 ${cols}`}>{list.map(([n, x, k]) => <li key={n} className="border-t border-slate-300 py-3"><span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1"><b className="text-slate-950">{n}</b>{k !== 'app' && <Tag k={k} />}</span><span className="block leading-6 text-slate-700">{x}</span></li>)}</ul>;
}
export const Legend = () => <ul className="flex flex-wrap gap-2" aria-label="What the labels mean">{Object.keys(status).slice(0, 3).map((k) => <li key={k}><Tag k={k} /></li>)}</ul>;

/* ---------- Hero ---------- */
const show = [['teacher', 1], ['principal', 5], ['driver', null], ['parent', 2], ['student', 3]];
export function Hero({ b, set, onDemo, onTry }) {
  const [i, setI] = useState(0); const [first, setFirst] = useState('icon');
  // One quiet loop: the icon opens, then roles take turns. It stops as soon as the visitor touches a phone, and never starts for reduced motion.
  const still = useRef(false);
  useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setFirst('app'); return undefined; } const t = setTimeout(() => setFirst('splash'), 2400); const u = setTimeout(() => setFirst('app'), 4300); const v = setInterval(() => { if (!still.current && !document.hidden) setI((x) => (x + 1) % show.length); }, 5200); return () => { clearTimeout(t); clearTimeout(u); clearInterval(v); }; }, []);
  const [role, a] = show[i];
  return (
    <section className={`${s.brand} ${s.hero}`} aria-labelledby="page-title">
      <div className={`${wrap} relative z-10 grid grid-cols-1 items-center gap-10 pt-8 lg:grid-cols-[1fr_1.06fr]`}>
        <div className="pb-2 lg:pb-20">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap gap-2 text-sm"><Link href="/" className="hover:underline">Home</Link><span aria-hidden="true">/</span><Link href="/modules" className="hover:underline">Modules</Link><span aria-hidden="true">/</span><span aria-current="page" className="font-bold">Branded Mobile Apps</span></nav>
          <h1 id="page-title" className="text-[2.7rem] font-black leading-[1] tracking-tight sm:text-6xl xl:text-[4.4rem]">Your School. Your College. <span className="block">Your Own Branded Mobile App.</span></h1>
          <p className="mt-6 text-balance text-xl font-bold leading-8">Institution-Branded iOS &amp; Android Mobile Apps for Schools and Colleges</p>
          <p className="mt-3 max-w-xl text-lg leading-8">Give your institution its own digital identity with beautifully branded mobile apps, connected directly to EduBridge ERP and designed for parents, students, teachers and management.</p>
          <label className="mt-7 block max-w-md font-bold">Type your institution’s name<input value={b.name} maxLength={44} onChange={(e) => set({ name: e.target.value })} onFocus={(e) => e.target.select()} className="mt-2 h-14 w-full rounded-2xl bg-white px-4 text-lg font-semibold text-slate-950 shadow-lg" autoComplete="off" /></label>
          <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="App colours">{samples.map(([n, p, x]) => <button key={n} type="button" aria-label={n} aria-pressed={b.p === p} onClick={() => set({ p, s: x })} className={`h-11 w-11 rounded-full border-[3px] ${b.p === p ? 'border-white ring-2 ring-slate-950' : 'border-white/80'}`} style={{ background: `linear-gradient(135deg, ${p} 50%, ${x} 50.5%)` }} />)}</div>
          <div className="mt-7 flex flex-wrap gap-3"><a href="#studio" onClick={onTry} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#12161c] px-6 font-bold text-white hover:bg-black"><Smartphone size={18} aria-hidden="true" /> Preview Your Own School App</a><button type="button" onClick={onDemo} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-6 font-bold text-slate-950 hover:bg-slate-100"><CalendarCheck size={18} aria-hidden="true" /> Book a Personalized Demo</button></div>
        </div>
        <div className="relative mx-auto h-[600px] w-full max-w-[340px] overflow-hidden sm:max-w-[620px] lg:h-[740px] lg:overflow-visible" data-nosnippet="" onPointerDown={() => { still.current = true; }} onFocus={() => { still.current = true; }}>
          <div className={`${s.float} absolute left-0 top-10 sm:left-2`}><Phone b={b} os="ios" stage={first} role="parent" zoom={0.98} label="Sample iPhone app, opening on the parent’s page" /></div>
          <div className={`${s.float} ${s.two} absolute left-[290px] top-28 hidden sm:block`}><Phone b={{ ...b, dark: true }} os="android" role={role} alert={a === null ? undefined : alerts.find((x) => x[3] === role)} zoom={0.98} label={`Sample Android app, ${roleOf[role].name}`} /></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Branding studio ---------- */
const icons = [['letters', 'Letters'], ['crest', 'Crest'], ['cap', 'Graduation cap'], ['split', 'Two colours'], ['light', 'White']];
const stages = [['icon', 'App icon'], ['splash', 'Splash'], ['login', 'Sign in'], ['app', 'Dashboard']];
export function Studio({ b, set, reset, onDemo, onUse }) {
  const [stage, setStage] = useState('app'); const [role, setRole] = useState('parent'); const [bad, setBad] = useState(''); const [k, setK] = useState(0); const [full, setFull] = useState(false); const box = useRef(null);
  const logo = (f) => { if (!f) return; if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(f.type) || f.size > 2e6) { setBad('Choose a PNG, JPG, WebP or SVG file under 2 MB.'); return; } setBad(''); const r = new FileReader(); r.onload = () => { set({ logo: r.result }); onUse?.('logo'); }; r.readAsDataURL(f); };
  const choose = (x) => { setStage(x); setK(k + 1); }; const phone = (os, zoom) => <Phone key={`${k}${os}`} b={b} os={os} stage={stage} role={role} zoom={zoom} label={`Your app on ${os === 'ios' ? 'iPhone' : 'Android'}`} />;
  const colour = (id, t) => <label className="block font-bold">{t}<span className="mt-1.5 flex items-center gap-2"><input type="color" value={b[id]} onChange={(e) => set({ [id]: e.target.value })} className="h-12 w-16 cursor-pointer rounded-xl border border-slate-400 bg-white p-1" /><span className="text-sm font-semibold uppercase tabular-nums text-slate-700">{b[id]}</span></span></label>;
  const steps = <div className="flex flex-wrap gap-2" role="group" aria-label="Screen">{stages.map(([id, n]) => <button key={id} type="button" aria-pressed={stage === id} onClick={() => choose(id)} className={pill(stage === id)}>{n}</button>)}</div>;
  return (
    <div data-nosnippet="" data-studio>
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[370px_1fr] xl:gap-16">
        <div className="space-y-6 rounded-3xl bg-white p-5 ring-1 ring-slate-200 sm:p-7">
          <label className="block font-bold">School or college name<input value={b.name} maxLength={44} onChange={(e) => set({ name: e.target.value })} className={field} autoComplete="off" /></label>
          <div><label className={`${line} w-full cursor-pointer focus-within:ring-2 focus-within:ring-slate-950`}><ImageUp size={18} aria-hidden="true" /> {b.logo ? 'Change logo' : 'Upload your logo'}<input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={(e) => { logo(e.target.files[0]); e.target.value = ''; }} className="sr-only" /></label><p role={bad ? 'alert' : undefined} className={`mt-2 text-sm ${bad ? 'font-bold text-red-700' : 'text-slate-600'}`}>{bad || 'The logo stays in your browser. It is not uploaded to us.'}</p></div>
          <div className="grid grid-cols-2 gap-4">{colour('p', 'Main colour')}{colour('s', 'Second colour')}</div>
          <div><p className="font-bold">Or start from a pair</p><div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Colour pairs">{samples.map(([n, p, x]) => <button key={n} type="button" aria-label={n} aria-pressed={b.p === p && b.s === x} onClick={() => set({ p, s: x })} className={`h-11 w-11 rounded-full ring-offset-2 ${b.p === p && b.s === x ? 'ring-[3px] ring-slate-950' : 'ring-1 ring-slate-400'}`} style={{ background: `linear-gradient(135deg, ${p} 50%, ${x} 50.5%)` }} />)}</div></div>
          <div><p className="font-bold">App icon</p><div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="App icon style">{icons.map(([id, n]) => <button key={id} type="button" aria-label={n} aria-pressed={!b.logo && b.icon === id} onClick={() => set({ icon: id, logo: '' })} className={`rounded-2xl p-1 ${!b.logo && b.icon === id ? 'ring-[3px] ring-slate-950' : 'ring-1 ring-slate-300'}`} style={tones(b)}><Icon b={{ ...b, logo: '' }} style={id} size={40} /></button>)}</div></div>
          <button type="button" role="switch" aria-checked={b.dark} onClick={() => set({ dark: !b.dark })} className={`${line} w-full`}>{b.dark ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />} Dark theme: {b.dark ? 'on' : 'off'}</button>
          <div className="grid gap-2 border-t border-slate-200 pt-5"><button type="button" onClick={() => { onUse?.('demo'); onDemo(); }} className="btn-primary justify-center"><CalendarCheck size={18} aria-hidden="true" /> Request a Branded App Demo</button><div className="grid grid-cols-2 gap-2"><button type="button" onClick={() => { reset(); setBad(''); setRole('parent'); choose('app'); }} className={`${line} !px-2`}><RotateCcw size={16} aria-hidden="true" /> Reset Preview</button><button type="button" onClick={() => { onUse?.('fullscreen'); setFull(true); box.current.showModal(); }} className={`${line} !px-2`}><Expand size={16} aria-hidden="true" /> Full Screen</button></div></div>
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-end justify-between gap-4">{steps}<label className="block min-w-[190px] text-sm font-bold">Signed in as<select value={role} onChange={(e) => { setRole(e.target.value); choose('app'); }} className={field}>{roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select></label></div>
          <div className="mt-8 flex flex-wrap justify-center gap-10 xl:gap-16" style={tones(b)}>{[['ios', 'iPhone'], ['android', 'Android']].map(([os, n]) => <div key={os}>{phone(os)}<p className="mt-4 text-center font-bold text-slate-950">{n}</p></div>)}</div>
        </div>
      </div>
      <dialog ref={box} onClose={() => setFull(false)} className={`${s.viewer} ${s.brand}`} style={tones(b)} aria-label="Your app, full screen"><div className="flex min-h-full flex-col"><div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"><p className="min-w-0 break-words text-xl font-black">{nameOf(b)}</p><div className="flex flex-wrap items-center gap-2">{steps}<button type="button" onClick={() => box.current.close()} aria-label="Close full screen" className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-950"><X aria-hidden="true" /></button></div></div><div className="flex flex-1 flex-wrap items-center justify-center gap-12 p-5 pb-10">{full && phone('ios', 1.08)}{full && phone('android', 1.08)}</div></div></dialog>
    </div>
  );
}
export function Branding({ b }) {
  return <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.15fr]"><div className="grid grid-cols-3 items-end justify-items-center gap-5" data-nosnippet="" style={tones(b)}><Icon b={{ ...b, logo: '' }} style="crest" size={84} /><Icon b={b} size={128} /><Icon b={{ ...b, logo: '' }} style="light" size={84} round /><p className="col-span-3 max-w-full break-words text-center text-2xl font-black text-slate-950">{shortName(b)}</p></div><ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">{branding.map(([a, x]) => <li key={a} className="border-t border-slate-300 py-3.5"><h3 className="text-lg font-black text-slate-950">{a}</h3><p className="leading-7">{x}</p></li>)}</ul></div>;
}

/* ---------- Role explorer ---------- */
export function RoleExplorer({ b, role, setRole, os, setOs }) {
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a role">{roles.map((r) => <button key={r.id} type="button" aria-pressed={role === r.id} onClick={() => setRole(r.id)} className={pill(role === r.id)}>{r.name}</button>)}</div>
      <div className="mt-9 grid grid-cols-1 items-start gap-10 lg:grid-cols-[340px_1fr] lg:gap-16">
        <div data-nosnippet="" className="mx-auto lg:sticky lg:top-24"><Phone b={b} role={role} os={os} /><div className="mt-5 flex justify-center gap-2" role="group" aria-label="Phone">{[['ios', 'iPhone'], ['android', 'Android']].map(([k, n]) => <button key={k} type="button" aria-pressed={os === k} onClick={() => setOs(k)} className={pill(os === k)}>{n}</button>)}</div></div>
        <div>{roles.map((r) => <div key={r.id} hidden={role !== r.id} data-role={r.id}><div className="flex items-center gap-4"><span aria-hidden="true"><Portrait look={r.look} name={r.user} className="h-16 w-16 rounded-full" /></span><H3>{r.name}</H3></div><p className="mt-4 max-w-2xl text-xl leading-8 text-slate-900">{r.line}</p>{r.note && <p className="mt-2 font-semibold">{r.note}</p>}<div className="mt-6"><Feats role={r.id} /></div></div>)}<div className="mt-7"><Legend /></div></div>
      </div>
    </div>
  );
}

/* ---------- Management ---------- */
export function Management({ b }) {
  return <div><div className="grid grid-cols-1 justify-items-center gap-8 md:grid-cols-2 xl:grid-cols-[312px_312px_1fr] xl:gap-12" data-nosnippet=""><Phone b={b} role="principal" os="ios" /><Phone b={{ ...b, dark: true }} role="director" os="android" /><div className="w-full text-white md:col-span-2 xl:col-span-1"><h3 className="text-2xl font-black">In the phone</h3><ul className="mt-2">{[['Approve leave and requests', 'app'], ['Collection, dues and transactions', 'app'], ['Class and final results', 'app'], ['Teacher performance with evidence', 'app'], ['Department tasks and events', 'app'], ['Running buses', 'app'], ['Student and staff attendance on one page', 'v11'], ['Exam progress', 'v11'], ['Admission enquiries', 'v11']].map(([x, k]) => <li key={x} className="flex flex-wrap items-center justify-between gap-2 border-t border-white/25 py-2.5"><span className="font-semibold">{x}</span><Tag k={k} /></li>)}</ul><h3 className="mt-8 text-2xl font-black">Better at a desk</h3><p className="mt-2 leading-7 text-white/90">Fee structures, refunds, report card design, timetable generation, budgets and role set-up are done in the web ERP.</p></div></div></div>;
}

/* ---------- Operations: one line each, opens in the phone ---------- */
export function Operations({ b }) {
  const ids = ['accounts', 'exam', 'transport', 'driver', 'hod', 'hr', 'front']; const [on, setOn] = useState('driver');
  return <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_340px] lg:gap-16"><ul>{ids.map((id) => { const r = roleOf[id]; const x = on === id; return <li key={id} className="border-t border-slate-400"><button type="button" aria-expanded={x} onClick={() => setOn(id)} className="flex min-h-[64px] w-full items-center gap-4 py-2 text-left"><span aria-hidden="true"><Portrait look={r.look} name={r.user} className="h-12 w-12 rounded-full" /></span><span className="flex-1"><span className="block text-xl font-black text-slate-950">{r.name}</span><span className="leading-6">{r.line}</span></span><ArrowRight size={20} aria-hidden="true" className={x ? 'rotate-90 lg:rotate-0' : ''} /></button><p hidden={!x} className="pb-4 pl-16 leading-7 text-slate-800"><b>In the app: </b>{r.feats.filter((f) => f[2] === 'app').map((f) => f[0].toLowerCase()).join(', ')}.{r.feats.some((f) => f[2] === 'v11') && <> <b>With version 1.1: </b>{r.feats.filter((f) => f[2] === 'v11').map((f) => f[0].toLowerCase()).join(', ')}.</>}</p></li>; })}</ul><div className="mx-auto" data-nosnippet=""><Phone b={b} role={on} os="android" /></div></div>;
}

/* ---------- QR ---------- */
const who = { teacher: ['Teacher', ['Marks in subjects they teach', 'Attendance in their class', 'Earlier remarks'], 'Write a remark', 'Remark saved for approval before the family sees it.'], office: ['Front office', ['Name, class and photo', 'Guardian contact', 'Bus route'], 'Look up the class', 'Class 7 B, Room 12.'], canteen: ['Canteen counter', ['Name and photo', 'Balance and daily limit'], 'Charge ₹45', 'Sample sale made. Balance ₹205.'], guest: ['Someone without a login', [], '', ''] };
export function Qr({ b }) {
  const [n, setN] = useState(0); const [k, setK] = useState('teacher'); const [act, setAct] = useState(false); const w = who[k]; const no = k === 'guest'; const names = ['Scan the card', 'Identify the student', 'Check the role', 'Open what is allowed', 'Take an action']; const reset = () => { setN(0); setAct(false); };
  const cells = Array.from({ length: 121 }, (_, i) => { const x = i % 11; const y = Math.floor(i / 11); const e = (a, c) => a < 3 && c < 3; const eye = e(x, y) || e(10 - x, y) || e(x, 10 - y); return eye ? !((x === 1 || x === 9) && (y === 1 || y === 9)) : (i * 7 + x * y * 3) % 5 < 2; });
  return (
    <div data-nosnippet="" data-qr>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Who is scanning?">{Object.entries(who).map(([x, v]) => <button key={x} type="button" aria-pressed={k === x} onClick={() => { setK(x); reset(); }} className={pill(k === x)}>{v[0]}</button>)}</div>
      <ol className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">{names.map((x, i) => <li key={x} aria-current={n === i ? 'step' : undefined} className={`border-t-[6px] pt-2 text-sm font-bold ${i < n ? 'border-emerald-700' : i === n ? 'border-[var(--link)]' : 'border-slate-300'}`}>{i + 1}. {x}</li>)}</ol>
      <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-3xl bg-white p-5 ring-1 ring-slate-200 md:grid-cols-[300px_1fr] md:p-8" style={tones({ ...b, dark: false })}>
        <div className="relative mx-auto w-full max-w-[280px] overflow-hidden rounded-3xl border border-slate-300 bg-white text-center text-slate-950 shadow-xl"><div className={`${s.fill} flex items-center gap-2 px-4 py-3 text-left`}><Icon b={b} size={34} /><b className="text-sm leading-tight">{nameOf(b)}</b></div><Portrait look={roleOf.student.look} name="Aarav Verma, sample student" className="mx-auto mt-4 h-20 w-20 rounded-xl" /><p className="mt-2 text-lg font-black">Aarav Verma</p><p className="text-sm">Class 7 B, sample card</p><svg viewBox="0 0 11 11" className="mx-auto my-4 w-28" role="img" aria-label="Sample pattern, not a working code" shapeRendering="crispEdges">{cells.map((c, i) => c && <rect key={i} x={i % 11} y={Math.floor(i / 11)} width="1" height="1" fill="#12161c" />)}</svg>{n === 0 && <span aria-hidden="true" className={`${s.scan} absolute inset-x-4 h-0.5 bg-[var(--link)]`} />}</div>
        <div className="min-h-[230px]" aria-live="polite">
          {n === 0 && <><p className="text-xl leading-8">The card holds a random code, not the student’s details. The server decides what the code opens, and for whom.</p><button type="button" className={`${s.btn} mt-5 !min-h-[52px] !px-6`} onClick={() => setN(no ? 2 : 1)}><ScanLine size={19} aria-hidden="true" /> Scan the sample card</button></>}
          {n === 1 && <div className={s.in}><H3>Aarav Verma, Class 7 B</H3><p className="mt-2 text-lg">The code belongs to an active card.</p><button type="button" className={`${s.btn} mt-5`} onClick={() => setN(2)}>Check {w[0].toLowerCase()} rights</button></div>}
          {n === 2 && no && <div className={s.in}><H3>Nothing opens</H3><p className="mt-2 text-lg leading-8">Without a school login and the right to scan, the code is just a picture. No name is shown.</p><button type="button" className={`${s.soft} mt-5`} onClick={reset}>Try again</button></div>}
          {n === 2 && !no && <div className={s.in}><H3>{w[0]}: allowed</H3><p className="mt-2 text-lg leading-8">This login can open {w[1].length} parts of the record. The rest stays closed.</p><button type="button" className={`${s.btn} mt-5`} onClick={() => setN(3)}>Open the record</button></div>}
          {n >= 3 && <div className={s.in}><H3>What this login sees</H3><ul className="mt-3">{w[1].map((x) => <li key={x} className="flex items-center gap-2 border-t border-slate-200 py-2.5 text-lg"><Check size={18} aria-hidden="true" className="text-emerald-700" />{x}</li>)}</ul>{act ? <p className="mt-4 text-lg font-bold text-emerald-900">{w[3]}</p> : <button type="button" className={`${s.btn} mt-4`} onClick={() => { setAct(true); setN(5); }}>{w[2]}</button>}{act && <button type="button" className={`${s.soft} mt-4`} onClick={reset}>Scan again</button>}</div>}
        </div>
      </div>
      <div className="mt-8"><Truth>QR student cards, remarks by scan and the cashless canteen are delivered as a scoped implementation, confirmed with your institution. They are not switched on in the published apps. <Link href="/smart-campus" className="font-bold text-[var(--link)] underline underline-offset-4">More about Smart Campus</Link></Truth></div>
    </div>
  );
}

/* ---------- AI ---------- */
export function Ai() {
  const col = (t, list) => <div><h3 className="text-2xl font-black">{t}</h3><ul className="mt-4">{list.map(([a, x, href]) => <li key={a} className="border-t border-white/30 py-3.5">{href ? <Link href={href} className="font-bold underline underline-offset-4">{a}</Link> : <b>{a}</b>}<span className="block leading-7 text-white/90">{x}</span></li>)}</ul></div>;
  return <div><div className="grid grid-cols-1 gap-12 lg:grid-cols-3">{col('On the phone today', ai.app)}{col('In app version 1.1', ai.v11)}{col('At a desk, on the web', ai.web)}</div><p className="mt-10 max-w-3xl border-l-4 border-[var(--s)] pl-4 leading-7">AI prepares a draft or a suggestion. A teacher or a leader reads it, changes it and decides. AI features need to be switched on for your institution.</p></div>;
}

/* ---------- Notifications ---------- */
export function Alerts({ b, os }) {
  const [i, setI] = useState(5); const [k, setK] = useState(0); const a = alerts[i];
  return <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_340px] lg:gap-20"><div><ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">{alerts.map((x, n) => <li key={x[0]}><button type="button" aria-pressed={i === n} onClick={() => { setI(n); setK(k + 1); }} className={`flex min-h-[72px] w-full items-center gap-3 rounded-2xl p-3.5 text-left ${i === n ? 'bg-[var(--p)] text-[var(--on)]' : 'bg-white text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50'}`}><Bell size={20} aria-hidden="true" className="shrink-0" /><span><b className="block leading-tight">{x[1]}</b><span className="text-sm">{roleOf[x[3]].name}. Opens {x[4].toLowerCase()}.</span></span></button></li>)}</ul><div className="mt-7"><Truth>Sample content. No real notification is sent from this page. In the app, tapping an alert opens the page it is about. Bus alerts need GPS trips, and people must allow notifications on their phone.</Truth></div></div><div className="mx-auto" data-nosnippet=""><Phone key={k} b={b} os={os} stage="icon" role={a[3]} alert={a} label={`Sample notification: ${a[1]}. Select it to open the page`} /></div></div>;
}

/* ---------- Platforms ---------- */
export function Platforms({ b, os, setOs }) {
  return <div data-nosnippet=""><div className="flex flex-wrap gap-2" role="group" aria-label="Platform">{[['ios', 'Apple iOS'], ['android', 'Google Android']].map(([k, n]) => <button key={k} type="button" aria-pressed={os === k} onClick={() => setOs(k)} className={`min-h-[52px] rounded-full px-6 font-bold ${os === k ? 'bg-white text-slate-950' : 'text-white ring-1 ring-inset ring-white/60 hover:bg-white/10'}`}>{n}</button>)}</div>
    <ol className="-mx-5 mt-9 flex snap-x gap-6 overflow-x-auto px-5 pb-6 md:-mx-8 md:px-8" tabIndex={0} aria-label="From icon to notification">{[['icon', 'Your icon'], ['splash', 'Your splash screen'], ['login', 'Your sign-in page'], ['app', 'Your dashboard'], ['alert', 'Your notification']].map(([k, n]) => <li key={k} className="shrink-0 snap-center"><Phone b={b} os={os} stage={k === 'alert' ? 'icon' : k} role="parent" alert={k === 'alert' ? alerts[0] : undefined} zoom={0.8} still /><p className="mt-4 text-center font-bold">{n}</p></li>)}</ol>
    <p className="max-w-3xl leading-7 text-white/90">{os === 'ios' ? 'Rounded square icons, centred titles and the home bar. The iPhone app also runs on iPad. The version of iOS needed is shown in each store listing.' : 'Round icons, titles on the left and the system navigation bar. The app follows the phone’s light or dark setting from version 1.1.'}</p></div>;
}

/* ---------- Published apps ---------- */
export function Published() {
  return <div><ul className="grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-3">{published.map((x) => <li key={x.icon}><div className="flex items-end justify-center gap-5 overflow-hidden rounded-3xl px-5 pt-8" style={{ background: x.p }} data-nosnippet=""><div className="h-[330px] overflow-hidden"><Phone b={{ ...start, name: x.name, p: x.p, s: x.s, logo: `/images/branded-apps/${x.icon}.webp`, full: true }} role="parent" stage="login" zoom={0.72} still /></div></div><div className="mt-5 flex items-start gap-4"><img src={`/images/branded-apps/${x.icon}.webp`} alt={`${x.app} icon`} width="160" height="160" loading="lazy" className="h-16 w-16 rounded-2xl ring-1 ring-slate-200" /><div><h3 className="text-xl font-black leading-tight text-slate-950">{x.app}</h3><p className="mt-1 leading-6">{x.name}</p></div></div><p className="mt-4 flex flex-wrap gap-2"><a href={x.play} target="_blank" rel="noopener noreferrer" className={line} aria-label={`${x.app} on Google Play`}><Play size={16} aria-hidden="true" /> Google Play</a><a href={x.ios} target="_blank" rel="noopener noreferrer" className={line} aria-label={`${x.app} on the App Store`}><Smartphone size={16} aria-hidden="true" /> App Store</a></p></li>)}</ul><div className="mt-10"><Truth>The phones above are sample sign-in screens drawn in each institution’s colours, not screenshots. The links open the real store listings.</Truth></div></div>;
}

/* ---------- School and college ---------- */
export function Kinds({ b }) {
  const [k, setK] = useState('school');
  return <div><div className="flex gap-2" role="group" aria-label="School or college app">{[['school', 'School app'], ['college', 'College app']].map(([x, n]) => <button key={x} type="button" aria-pressed={k === x} onClick={() => setK(x)} className={pill(k === x)}>{n}</button>)}</div><div className="mt-9 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_340px] lg:gap-20"><div>{Object.entries(kinds).map(([x, v]) => <div key={x} hidden={x !== k}><h3 className="text-3xl font-black leading-tight text-slate-950">{v.title}</h3><ul className="mt-5">{v.list.map(([a, t]) => <li key={a} className="grid gap-x-6 border-t border-slate-300 py-3.5 text-lg sm:grid-cols-[12rem_1fr]"><b className="text-slate-950">{a}</b><span>{t}</span></li>)}</ul>{v.web && <div className="mt-6"><Truth>{v.web}</Truth></div>}</div>)}</div><div className="mx-auto" data-nosnippet="">{k === 'school' ? <Phone b={b} role="parent" os="ios" /> : <CollegePhone b={b} />}</div></div></div>;
}
function CollegePhone({ b }) {
  const [tab, setTab] = useState('Lectures'); const data = { Lectures: [['9:00', 'Data Structures', 'Room 204, present'], ['10:00', 'Discrete Mathematics', 'Room 204, present'], ['11:30', 'DBMS Practical', 'Laboratory 3, next']], Notices: [['Today', 'Seminar on cloud security', 'Auditorium, 2 pm'], ['Mon', 'Mid-semester dates', 'All departments'], ['Tue', 'Library stock check', 'Closed after 1 pm']], Fees: [['Paid', 'Semester 3 tuition', '₹42,000'], ['Due', 'Examination fee', '₹1,850'], ['Paid', 'Library deposit', '₹2,000']] };
  return <div className={`${s.phone} ${s.android}`} style={tones(b)} role="group" aria-label="Sample college student app"><div className={s.screen}><div className={`${s.fill} shrink-0 px-4 pb-5 pt-9`}><div className="flex items-center gap-2.5"><Icon b={b} size={34} round className="ring-2 ring-white/70" /><p className="text-[13px] font-extrabold">{shortName(b)} College</p></div><p className="mt-4 text-[22px] font-black leading-tight">Simran Gill</p><p className="text-[13px]">BCA, Semester 3</p></div><div className={`${s.scroll} space-y-3 p-3.5`} tabIndex={0} role="region" aria-label="College student page"><div className={s.card}><p className="font-extrabold">Lecture attendance</p>{[['Data Structures', 88], ['Discrete Mathematics', 81], ['DBMS', 76]].map(([n, v]) => <p key={n} className="mt-2 text-[13px]"><span className="flex justify-between"><span>{n}</span><b>{v}%</b></span><span aria-hidden="true" className="mt-1 block h-2 rounded-full bg-[var(--line)]"><span className="block h-full rounded-full bg-[var(--link)]" style={{ width: `${v}%` }} /></span></p>)}</div><div className="flex gap-1.5" role="group" aria-label="College app page">{Object.keys(data).map((t) => <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className={`${tab === t ? s.btn : s.soft} flex-1 !px-1 text-[13px]`}>{t}</button>)}</div><ul className={s.card} aria-live="polite">{data[tab].map(([a, x, y]) => <li key={x} className="flex gap-3 border-t border-[var(--line)] py-2.5 text-[13px] first:border-0"><b className="w-11 shrink-0">{a}</b><span><b className="block">{x}</b><span className="text-[var(--sub)]">{y}</span></span></li>)}</ul><div className={s.card}><p className="font-extrabold">Library</p><p className="mt-1 text-[13px]">Operating System Concepts, due 16 January</p></div></div></div></div>;
}

/* ---------- ERP, app, people ---------- */
export function Ecosystem({ b }) {
  const [i, setI] = useState(0); const x = links[i]; const r = roleOf[x[3]];
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="What happened?">{links.map((l, n) => <button key={l[0]} type="button" aria-pressed={i === n} onClick={() => setI(n)} className={`${pill(i === n)} text-left`}>{l[0]}</button>)}</div>
      <div className="mt-9 grid grid-cols-1 items-center gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr]" aria-live="polite">
        {[['EduBridge ERP', x[2], <span key="a" className="text-lg">Done in: <b>{x[1]}</b></span>], ['Your branded app', x[4], <span key="b" className="flex items-center gap-3"><Icon b={b} size={44} /><b className="leading-tight">{nameOf(b)}</b></span>], [`${r.name}’s login`, x[5], <span key="c" className="flex items-center gap-3"><Portrait look={r.look} name={r.user} className="h-14 w-14 rounded-full" /><b>{r.user}</b></span>]].flatMap(([t, d, el], n) => [n ? <span key={`l${n}`} aria-hidden="true" className="mx-auto"><ArrowLeftRight size={30} className="rotate-90 text-[var(--link)] lg:rotate-0" /></span> : null, <div key={`${t}${i}`} className={`${s.in} flex min-h-[210px] flex-col justify-between rounded-3xl p-6 ${n === 1 ? 'bg-[var(--p)] text-[var(--on)]' : 'bg-white text-slate-900 ring-1 ring-slate-300'}`} style={{ animationDelay: `${n * 0.15}s` }}><div><h3 className="text-xl font-black">{t}</h3><p className="mt-2 text-lg leading-7">{d}</p></div><div className="mt-5">{el}</div></div>])}
      </div>
      <ul className="mt-10 grid grid-cols-1 gap-x-10 md:grid-cols-3">{[['One record', 'The web and the app read the same data. Nothing is typed twice.'], ['One set of rights', 'Change what a role may open, and both follow.'], ['Shown when opened', 'A page loads the latest saved record. Only some events send an alert, so not every screen changes while you look at it.']].map(([a, t]) => <li key={a} className="border-t border-slate-400 py-4"><h3 className="text-lg font-black text-slate-950">{a}</h3><p className="mt-1 leading-7">{t}</p></li>)}</ul>
    </div>
  );
}
export const Launch = () => <div><ol className="grid grid-cols-1 gap-8 md:grid-cols-5 md:gap-6">{launch.map(([a, t], i) => <li key={a}><span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--p)] text-xl font-black text-[var(--on)]">{i + 1}</span><h3 className="mt-4 text-xl font-black leading-tight text-slate-950">{a}</h3><p className="mt-1.5 leading-7">{t}</p></li>)}</ol><p className="mt-9 max-w-3xl leading-7">Approval and timing are decided by Google and Apple, so we do not promise a launch date. A change of icon, name or colours later goes out as a new version of the app.</p></div>;
