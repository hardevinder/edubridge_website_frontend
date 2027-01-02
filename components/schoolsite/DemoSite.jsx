import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, CalendarDays, Check, Download, FileText, LockKeyhole, Mail, MapPin, Menu, Pause, Phone, Play, RotateCcw, Trophy, X } from 'lucide-react';
import Frame from './Frame';
import { Campus, Crest } from './Art';
import Portrait from '../reportcard/Portrait';
import { classes, disclosureRows, events, facilities, nav, notices, photos, principal, programmes, school, slides, wins } from '../../data/schoolWebsiteDemo';
import { track } from '../../utils/track';
import d from '../../styles/SchoolDemo.module.css';

const Pic = ({ src, alt = '', sizes = '(max-width: 700px) 90vw, 420px' }) => <span className={d.pic}><Image src={src} alt={alt} fill sizes={sizes} /></span>;
const Chips = ({ list, on, set, label }) => <div role="group" aria-label={label} className={d.chips}>{list.map((x) => <button key={x} type="button" aria-pressed={on === x} onClick={() => set(x)}>{x}</button>)}</div>;
const Title = ({ h, t, as: H = 'h4' }) => <div className={d.title}><H>{h}</H>{t && <p>{t}</p>}</div>;
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Slider({ go }) {
  const [i, setI] = useState(0); const [run, setRun] = useState(false);
  useEffect(() => { setRun(!still()); }, []);
  useEffect(() => { if (!run) return undefined; const t = setInterval(() => !document.hidden && setI((x) => (x + 1) % slides.length), 6000); return () => clearInterval(t); }, [run]);
  const pick = (n) => { setRun(false); setI((n + slides.length) % slides.length); };
  return (
    <section className={d.hero} aria-roledescription="carousel" aria-label="School highlights">
      {slides.map((x, n) => <div key={x.h} className={d.slide} data-on={n === i} aria-hidden={n !== i} inert={n !== i}>
        {x.img ? <Image src={x.img} alt="" fill sizes="(max-width: 700px) 100vw, 1200px" /> : <Campus />}
        <div className={d.slideText}><p className={d.h1}>{x.h}</p><p>{x.t}</p><button type="button" className={d.gold} onClick={() => go(x.go)}>{x.cta} <ArrowRight size={17} aria-hidden="true" /></button></div>
      </div>)}
      <div className={d.sliderNav}><button type="button" aria-label="Previous slide" onClick={() => pick(i - 1)}><ArrowLeft size={18} /></button><span>{i + 1} / {slides.length}</span><button type="button" aria-label="Next slide" onClick={() => pick(i + 1)}><ArrowRight size={18} /></button><button type="button" aria-label={run ? 'Pause slides' : 'Play slides'} onClick={() => setRun(!run)}>{run ? <Pause size={16} /> : <Play size={16} />}</button></div>
    </section>
  );
}

function Ticker({ go }) {
  const [run, setRun] = useState(true);
  return <div className={d.ticker}><b>Notices</b><div><ul data-run={run}>{[0, 1].map((k) => notices.map((n) => <li key={k + n[2]} aria-hidden={k === 1 || undefined}><button type="button" tabIndex={k ? -1 : 0} onClick={() => go('news')}>{n[2]}</button></li>))}</ul></div><button type="button" aria-label={run ? 'Pause notices' : 'Play notices'} onClick={() => setRun(!run)}>{run ? <Pause size={15} /> : <Play size={15} />}</button></div>;
}

const empty = { child: '', cls: '', parent: '', phone: '', ok: false };
function Enquiry({ onSent }) {
  const [f, setF] = useState(empty); const [err, setErr] = useState({}); const [done, setDone] = useState(false); const form = useRef(null); const box = useRef(null);
  const set = (k) => (e) => { const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value; setF((x) => ({ ...x, [k]: v })); setErr((x) => ({ ...x, [k]: undefined })); };
  const send = (e) => {
    e.preventDefault();
    const x = {};
    if (!f.child.trim()) x.child = 'Enter a name for the child'; if (!f.cls) x.cls = 'Choose a class'; if (!f.parent.trim()) x.parent = 'Enter a parent name';
    if (f.phone.replace(/\D/g, '').length < 10) x.phone = 'Enter a 10-digit number'; if (!f.ok) x.ok = 'Consent is needed before the school may call';
    setErr(x);
    if (Object.keys(x).length) { form.current.elements[Object.keys(x)[0]].focus({ preventScroll: false }); return; }
    setDone(true); onSent?.(); // Nothing leaves this page: the values live only in this component.
  };
  useEffect(() => { if (done) box.current?.focus({ preventScroll: true }); }, [done]);
  if (done) return <div ref={box} tabIndex={-1} role="status" className={d.sent}><Check size={30} aria-hidden="true" /><p className={d.h3}>Thank you, {f.parent.split(' ')[0]}.</p><p>On a live website the school now has this enquiry for {f.cls}. In this demo nothing was sent or saved.</p><button type="button" className={d.line} onClick={() => { setDone(false); setF(empty); }}><RotateCcw size={16} aria-hidden="true" /> Try again</button></div>;
  const field = (k, label, props) => <label><span>{label}</span><input name={k} value={f[k]} onChange={set(k)} autoComplete="off" maxLength={60} aria-invalid={!!err[k]} aria-describedby={err[k] ? `nps-${k}` : undefined} {...props} />{err[k] && <em id={`nps-${k}`}>{err[k]}</em>}</label>;
  return (
    <form ref={form} noValidate onSubmit={send} className={d.form} autoComplete="off">
      <p className={d.warn}>Demonstration form. Please do not enter a real child’s details. Nothing is sent. <button type="button" onClick={() => { setErr({}); setF({ child: 'Sample Child', cls: 'Class VI', parent: 'Sample Parent', phone: '00000 00000', ok: true }); }}>Fill with sample details</button></p>
      {field('child', 'Child’s name')}
      <label><span>Class applying for</span><select name="cls" value={f.cls} onChange={set('cls')} aria-invalid={!!err.cls} aria-describedby={err.cls ? 'nps-cls' : undefined}><option value="">Choose</option>{classes.map((c) => <option key={c}>{c}</option>)}</select>{err.cls && <em id="nps-cls">{err.cls}</em>}</label>
      {field('parent', 'Parent’s name')}{field('phone', 'Mobile number', { type: 'tel', inputMode: 'tel' })}
      <label className={d.check}><input type="checkbox" name="ok" checked={f.ok} onChange={set('ok')} aria-invalid={!!err.ok} aria-describedby={err.ok ? 'nps-ok' : undefined} /><span>The school may contact me about this enquiry.{err.ok && <em id="nps-ok">{err.ok}</em>}</span></label>
      <button type="submit" className={d.gold}>Send enquiry</button>
    </form>
  );
}

const People = () => <div className={d.people}><Portrait look={principal.look} name={principal.name} className={d.portrait} /><div><p className={d.quote}>“{principal.short}”</p><p><b>{principal.name}</b><br />{principal.role}</p></div></div>;
const EventList = ({ list }) => <ul className={d.events}>{list.map(([k, date, t, w]) => <li key={t}><b>{date.split(' ')[0]}<small>{date.split(' ')[1]}</small></b><span><strong>{t}</strong>{w}</span><i>{k}</i></li>)}</ul>;

function Home({ go }) {
  return <>
    <Slider go={go} />
    <Ticker go={go} />
    <section className={d.open}><div><p className={d.h2}>Admissions open, 2027–28</p><p>Nursery to Class IX. Registration closes on 28 February.</p></div><button type="button" className={d.dark} onClick={() => go('admissions')}>Start an enquiry <ArrowRight size={17} aria-hidden="true" /></button><button type="button" className={d.text} onClick={() => go('contact')}>Visit on a Saturday</button></section>
    <section className={d.sec}><People /><button type="button" className={d.text} onClick={() => go('about')}>Read the principal’s letter <ArrowRight size={16} aria-hidden="true" /></button></section>
    <section className={`${d.sec} ${d.tint}`}><Title h="Four stages, one school" t="Choose a stage to see what a week looks like." /><Stages /></section>
    <section className={d.sec}><Title h="Around the campus" /><div className={d.mosaic}>{facilities.slice(0, 5).map((x) => <button key={x.n} type="button" onClick={() => go('campus')}><Pic src={x.img} sizes="(max-width: 700px) 90vw, 560px" /><b>{x.n}</b></button>)}</div></section>
    <section className={`${d.sec} ${d.deep}`}><Title h="This year, so far" /><dl className={d.wins}>{wins.map(([a, b, c, t]) => <div key={b}><dt><Trophy size={16} aria-hidden="true" /> {a}: {b}</dt><dd>{c}</dd><dd>{t}</dd></div>)}</dl></section>
    <section className={d.sec}><Title h="Coming up" /><EventList list={events.slice(0, 3)} /><button type="button" className={d.text} onClick={() => go('news')}>All events <ArrowRight size={16} aria-hidden="true" /></button></section>
  </>;
}
function Stages() {
  const [i, setI] = useState(0); const p = programmes[i];
  return <div className={d.stages}><div role="group" aria-label="Stage of school">{programmes.map((x, n) => <button key={x.k} type="button" aria-pressed={n === i} onClick={() => setI(n)}><b>{x.k}</b>{x.c}</button>)}</div><div className={d.stage} aria-live="polite"><Pic src={p.img} /><div><p className={d.h3}>{p.c}</p><p>{p.t}</p><ul>{p.x.map((x) => <li key={x}><Check size={16} aria-hidden="true" /> {x}</li>)}</ul></div></div></div>;
}
const Top = ({ h, t }) => <header className={d.top}><h3>{h}</h3><p>{t}</p></header>;
const About = () => <><Top h="About Navdhara" t="A co-educational day school. Founded on a simple idea: know every child." /><section className={d.sec}><div className={d.letter}><Portrait look={principal.look} name={principal.name} className={d.portrait} /><div>{principal.letter.map((x) => <p key={x}>{x}</p>)}<p><b>{principal.name}</b>, {principal.role}</p></div></div></section></>;
const Academics = () => <><Top h="Academics" t="From the first story circle to the board examination." /><section className={d.sec}><Stages /></section></>;
function CampusPage() {
  const [n, setN] = useState(0); const f = facilities[n];
  return <><Top h="Campus and facilities" t="Choose a place to step inside." /><section className={d.sec}><div className={d.big} aria-live="polite"><Pic src={f.img} alt={f.n} sizes="(max-width: 700px) 100vw, 1000px" /><p><b>{f.n}</b>{f.t}</p></div><div className={d.thumbs} role="group" aria-label="Facilities">{facilities.map((x, k) => <button key={x.n} type="button" aria-pressed={k === n} onClick={() => setN(k)}><Pic src={x.img} sizes="160px" /><span>{x.n}</span></button>)}</div></section></>;
}
function News() {
  const [a, setA] = useState('All'); const [b, setB] = useState('All');
  const N = notices.filter((x) => a === 'All' || x[0] === a); const E = events.filter((x) => b === 'All' || x[0] === b);
  return <><Top h="News and events" t="Notices from the office, and dates for your diary." /><section className={`${d.sec} ${d.two}`}><div><Title h="Notice board" /><Chips label="Filter notices" list={['All', 'Admission', 'Academic', 'General']} on={a} set={setA} /><ul className={d.notices} aria-live="polite">{N.map((x) => <li key={x[2]}><small>{x[1]}</small>{x[2]}</li>)}</ul></div><div><Title h="Events and activities" /><Chips label="Filter events" list={['All', 'Academic', 'Sport', 'Festival', 'Parents']} on={b} set={setB} /><div aria-live="polite"><EventList list={E} /></div></div></section></>;
}
function Gallery({ open }) {
  const [k, setK] = useState('All'); const L = photos.filter((x) => k === 'All' || x[0] === k);
  return <><Top h="Photo gallery" t="Places and things only. A live school site shows students with their parents’ consent." /><section className={d.sec}><Chips label="Album" list={['All', 'Campus', 'Learning', 'Sport', 'Arts']} on={k} set={setK} /><div className={d.grid}>{L.map((x, i) => <button key={x[2]} type="button" aria-label={`Open photo: ${x[2]}`} onClick={() => open(L, i)}><Pic src={x[1]} alt={x[2]} sizes="(max-width: 700px) 45vw, 280px" /></button>)}</div></section></>;
}
function Light({ list, start, close }) {
  const [i, setI] = useState(start); const x = list[i]; const ref = useRef(null); const closeRef = useRef(close); closeRef.current = close;
  useEffect(() => { const from = document.activeElement; ref.current.focus({ preventScroll: true }); return () => from?.focus?.({ preventScroll: true }); }, []);
  const move = (n) => setI((v) => (v + n + list.length) % list.length);
  const key = (e) => {
    if (e.key === 'Escape') closeRef.current(); if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'Tab') { const b = [...ref.current.querySelectorAll('button')]; const edge = e.shiftKey ? b[0] : b.at(-1); if (document.activeElement === edge || document.activeElement === ref.current) { e.preventDefault(); (e.shiftKey ? b.at(-1) : b[0]).focus(); } }
  };
  return <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={x[2]} className={d.light} onKeyDown={key}><button type="button" aria-label="Close photo" onClick={close}><X size={22} /></button><div><Image src={x[1]} alt={x[2]} fill sizes="(max-width: 700px) 100vw, 1100px" /></div><p><button type="button" aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft size={20} /></button><span aria-live="polite">{x[2]}, {i + 1} of {list.length}</span><button type="button" aria-label="Next photo" onClick={() => move(1)}><ArrowRight size={20} /></button></p></div>;
}
function Admissions({ onSent }) {
  return <><Top h="Admissions 2027–28" t="Nursery to Class IX. Class XI opens after the board results." /><section className={`${d.sec} ${d.two}`}><div><Title h="How it works" /><ol className={d.steps}>{[['Enquire', 'Use the form, or call the office.'], ['Visit', 'Saturdays, 10 AM to 1 PM.'], ['Register', 'With a birth certificate and two photographs.'], ['Meet us', 'A short conversation, not a test, up to Class II.'], ['Join', 'Fees and documents, then the first day.']].map(([a, b]) => <li key={a}><b>{a}</b>{b}</li>)}</ol><Prospectus /></div><div><Title h="Admission enquiry" /><Enquiry onSent={onSent} /></div></section></>;
}
function Prospectus() { const [x, setX] = useState(false); return <p><button type="button" className={d.line} onClick={() => setX(true)}><Download size={17} aria-hidden="true" /> Download prospectus</button>{x && <span role="status" className={d.hint}>Here a live website downloads the school’s PDF.</span>}</p>; }
function Disclosure() {
  const [n, setN] = useState(''); return <><Top h="Mandatory public disclosure" t="Sample entries in the five groups CBSE asks for. They are not real records." /><section className={d.sec}>{disclosureRows.map(([h, rows], i) => <details key={h} className={d.disc} open={i === 0}><summary>{h}</summary><table><tbody>{rows.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{/PDF|table/.test(b) ? <button type="button" onClick={() => setN(a)}><FileText size={16} aria-hidden="true" /> {b}</button> : b}</td></tr>)}</tbody></table></details>)}<p role="status" className={d.hint}>{n && `“${n}” would open here as the school’s own document.`}</p></section></>;
}
function Portal() {
  const [who, setWho] = useState('Parent'); const [inside, setIn] = useState(false);
  return <><Top h="Parent and student portal" t="One button on the website. The records stay in the school’s ERP." /><section className={`${d.sec} ${d.two}`}><div className={d.login}><Chips label="Who is signing in" list={['Parent', 'Student', 'Staff']} on={who} set={(x) => { setWho(x); setIn(false); }} /><p className={d.h3}>{who} login</p><p>On a live website this button opens the login page of the school’s ERP. No password is asked for here.</p><button type="button" className={d.dark} onClick={() => setIn(true)}><LockKeyhole size={17} aria-hidden="true" /> Continue as a sample {who.toLowerCase()}</button></div><div className={d.portal} aria-live="polite">{inside ? <><p><b>After login: sample {who.toLowerCase()} view</b></p><ul>{({ Parent: [['Attendance', 'Present today'], ['Diary', 'Maths, exercise 7.2'], ['Next fee', 'Due 10 February'], ['Bus', 'Route 4, trip not started']], Student: [['Next period', 'Chemistry laboratory'], ['Assignment', 'Due tomorrow'], ['Test', 'Online, opens at 4 PM'], ['Library', 'One book to return']], Staff: [['Class teacher', 'VIII B register pending'], ['Substitution', 'Period 5, VII A'], ['Marks entry', 'Open until Friday'], ['Leave', 'No requests']] })[who].map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ul></> : <p><LockKeyhole size={26} aria-hidden="true" /><br />Choose “Continue” to see what comes next.</p>}</div></section></>;
}
const Contact = ({ go }) => <><Top h="Contact and visit" t="The office answers from 8 AM to 3 PM, Monday to Saturday." /><section className={`${d.sec} ${d.two}`}><div><ul className={d.contact}><li><MapPin size={20} aria-hidden="true" /> {school.place}</li><li><Phone size={20} aria-hidden="true" /> {school.phone}</li><li><Mail size={20} aria-hidden="true" /> {school.mail}</li><li><CalendarDays size={20} aria-hidden="true" /> Campus visits: Saturdays, 10 AM to 1 PM</li></ul><button type="button" className={d.gold} onClick={() => go('admissions')}>Ask about admission</button></div><svg viewBox="0 0 480 300" role="img" aria-label="Illustrated sample map with the school marked" className={d.map}><rect width="480" height="300" fill="#e8e4d8" /><path d="M0 210 C120 180 200 250 480 190 V300 H0Z" fill="#bcd6cf" /><path d="M-10 90 L490 130 M110 -10 L150 310 M330 -10 L300 310 M150 200 L310 60" stroke="#fff" strokeWidth="16" fill="none" /><rect x="180" y="20" width="90" height="56" rx="6" fill="#c8dbb4" /><rect x="350" y="150" width="70" height="40" rx="5" fill="#d9d2c1" /><path d="M232 96c-22 0-38 16-38 36 0 26 38 58 38 58s38-32 38-58c0-20-16-36-38-36z" fill="#0f4a3e" /><circle cx="232" cy="131" r="13" fill="#e7a526" /></svg></section></>;

const views = { home: Home, about: About, academics: Academics, campus: CampusPage, news: News, gallery: Gallery, admissions: Admissions, disclosure: Disclosure, portal: Portal, contact: Contact };

export default function DemoSite() {
  const [page, setPage] = useState('home'); const [menu, setMenu] = useState(false); const [shot, setShot] = useState(null); const scroll = useRef(null); const head = useRef(null);
  const View = views[page];
  const go = (x) => { setPage(x); setMenu(false); if (scroll.current) scroll.current.scrollTop = 0; track('sw_demo', { action: `page_${x}` }); requestAnimationFrame(() => head.current?.focus({ preventScroll: true })); };
  return (
    <Frame tall url={`${school.url}${page === 'home' ? '' : `/${page}`}`} label={`Working sample website of ${school.name}`} onDevice={(x) => track('sw_demo', { action: `device_${x}` })} tools={<p className={d.tag}>Demonstration. The school, people and figures are fictional.</p>}>
      <div ref={scroll} className={d.site} tabIndex={0} role="region" aria-label="Sample website page, scrollable" inert={!!shot}>
        <div className={d.util}><span><Phone size={14} aria-hidden="true" /> {school.phone}</span><button type="button" onClick={() => go('portal')}><LockKeyhole size={14} aria-hidden="true" /> Parent portal</button></div>
        <div className={d.head}>
          <button type="button" className={d.brand} onClick={() => go('home')} aria-label={`${school.name}, home`}><Crest /><span><b>{school.name}</b>{school.motto}</span></button>
          <button type="button" className={d.burger} aria-expanded={menu} aria-controls="nps-nav" onClick={() => setMenu(!menu)}>{menu ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}<span className="sr-only">Sample site menu</span></button>
          <nav id="nps-nav" aria-label="Sample website" data-open={menu}>{nav.map(([k, t]) => <button key={k} type="button" aria-current={page === k ? 'page' : undefined} onClick={() => go(k)}>{t}</button>)}<button type="button" className={d.gold} aria-current={page === 'admissions' ? 'page' : undefined} onClick={() => go('admissions')}>Admissions</button></nav>
        </div>
        <div ref={head} tabIndex={-1} key={page} className={d.page} role="group" aria-label={`${page} page`}><View go={go} open={(list, start) => setShot({ list, start })} onSent={() => track('sw_demo', { action: 'sample_enquiry' })} /></div>
        <footer className={d.foot}><Crest size={34} a="#0b372e" /><p><b>{school.name}</b><br />{school.place}</p><p><button type="button" onClick={() => go('disclosure')}>Mandatory public disclosure</button><button type="button" onClick={() => go('portal')}>Parent portal</button><button type="button" onClick={() => go('contact')}>Contact</button></p><small>Fictional school. Sample website by EduBridge.</small></footer>
      </div>
      {shot && <Light {...shot} close={() => setShot(null)} />}
    </Frame>
  );
}
