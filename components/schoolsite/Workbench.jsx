import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, CalendarPlus, Check, Clock, Download, Eye, FileText, LockKeyhole, MapPin, MessageCircle, RotateCcw } from 'lucide-react';
import Portrait from '../reportcard/Portrait';
import { Tabs, panelProps } from './tabs';
import { track } from '../../utils/track';
import s from '../../styles/SchoolWebsite.module.css';

const btn = 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 font-bold';
const Live = ({ url, children }) => <div className={s.mini}><div className={s.miniBar} aria-hidden="true">{url}</div><div className="p-5">{children}</div></div>;

function Notice() {
  const first = { t: 'School closed on Friday for the teachers’ workshop', when: 'now', end: false, role: 'Principal' };
  const [d, setD] = useState(first); const [live, setLive] = useState(null); const set = (x) => { setD((v) => ({ ...v, ...x })); };
  const can = d.role === 'Principal';
  return <div className={s.pair}>
    <div><h4>In the CMS</h4>
      <label className={s.field}>Signed in as<select value={d.role} onChange={(e) => set({ role: e.target.value })}><option>Principal</option><option>Office editor</option></select></label>
      <label className={s.field}>Notice<textarea rows={2} maxLength={110} value={d.t} onChange={(e) => set({ t: e.target.value })} /></label>
      <fieldset className="mt-4 flex flex-wrap gap-x-6 gap-y-1"><legend className="font-bold">Publish</legend>{[['now', 'Now'], ['later', 'Tomorrow, 7 AM']].map(([k, t]) => <label key={k} className="inline-flex min-h-[44px] items-center gap-2"><input type="radio" name="sw-when" checked={d.when === k} onChange={() => set({ when: k })} className="h-5 w-5" /> {t}</label>)}<label className="inline-flex min-h-[44px] items-center gap-2"><input type="checkbox" checked={d.end} onChange={(e) => set({ end: e.target.checked })} className="h-5 w-5" /> Take down after Friday</label></fieldset>
      <button type="button" disabled={!d.t.trim()} onClick={() => setLive(d)} className={`${btn} mt-4 bg-[#cc4a10] text-white hover:bg-[#ab3c0b] disabled:opacity-50`}>{!can ? 'Send for approval' : d.when === 'now' ? 'Publish notice' : 'Schedule notice'}</button>
    </div>
    <div><h4>On the website</h4><Live url="yourschool.example/notices"><div aria-live="polite" className="min-h-[132px]">
      {live && live.role !== 'Principal' ? <p className={s.note}><Clock size={18} aria-hidden="true" /> Nothing has changed here. The draft is waiting for the principal to publish it.</p>
        : live?.when === 'later' ? <p className={s.note}><Clock size={18} aria-hidden="true" /> Not visible yet. It will appear tomorrow at 7 AM.</p>
          : live && <p key={live.t} className={s.fresh}><b>New</b> {live.t}{live.end && <small>Removed automatically after Friday</small>}</p>}
      <p className="border-t border-slate-200 py-3">Registration for 2027–28 is open</p><p className="border-t border-slate-200 py-3">Campus visits every Saturday</p></div></Live></div>
  </div>;
}

// January 2027 begins on a Friday.
const cal = [[1, 'Holiday', 'New Year’s Day'], [9, 'Parents', 'Parent-teacher meeting'], [14, 'Holiday', 'Makar Sankranti'], [20, 'Academic', 'Science exhibition'], [23, 'Sport', 'Inter-house football'], [26, 'Holiday', 'Republic Day'], [29, 'Academic', 'Pre-boards end']];
const tone = { Academic: '#1f4fa8', Parents: '#7c3aa0', Sport: '#a34a08', Holiday: '#1b6e4b' };
function Calendar() {
  const [k, setK] = useState('All'); const [on, setOn] = useState(20); const [m, setM] = useState(''); const list = cal.filter((x) => k === 'All' || x[1] === k); const e = list.find((x) => x[0] === on) || list[0];
  return <div className={s.pair}>
    <div><div role="group" aria-label="Calendar filter" className="mb-4 flex flex-wrap gap-2">{['All', ...Object.keys(tone)].map((x) => <button key={x} type="button" aria-pressed={k === x} onClick={() => setK(x)} className={s.chip}>{x}</button>)}</div>
      <p className="mb-2 text-lg font-black text-slate-950">January 2027</p>
      <div className={s.cal}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((x, i) => <span key={i} aria-hidden="true">{x}</span>)}{[...Array(4)].map((_, i) => <i key={i} />)}{[...Array(31)].map((_, i) => { const x = list.find((y) => y[0] === i + 1); return x ? <button key={i} type="button" aria-pressed={x === e} aria-label={`${i + 1} January, ${x[2]}`} onClick={() => { setOn(i + 1); setM(''); }} style={{ '--t': tone[x[1]] }}>{i + 1}</button> : <span key={i}>{i + 1}</span>; })}</div></div>
    <div aria-live="polite"><h4>What the parent sees</h4><Live url="yourschool.example/calendar"><p className="text-sm font-bold" style={{ color: tone[e[1]] }}>{e[1]}</p><p className="mt-1 text-2xl font-black leading-tight text-slate-950">{e[2]}</p><p className="mt-1">{e[0]} January 2027</p><button type="button" onClick={() => setM('On a live site this saves a calendar file that phones and computers can open.')} className={`${btn} mt-4 border border-slate-400`}><CalendarPlus size={18} aria-hidden="true" /> Add to my calendar</button>{m && <p className="mt-3">{m}</p>}</Live></div>
  </div>;
}

const staff = [['Ms. Farah Ali', 'Mathematics', 'Leads the problem-solving club.', { skin: '#e2ab82', hair: 'scarf', color: '#2b1b15', wrap: '#31688a', shirt: '#eef2f5', bg: '#d7e6ee', age: 4 }], ['Mr. Harjit Gill', 'Physical education', 'Coaches athletics, Classes VI to XII.', { skin: '#c68b60', hair: 'turban', color: '#1f1511', wrap: '#c2571b', shirt: '#ffffff', bg: '#f6e2cd', beard: true, age: 4 }], ['Ms. Lena Thomas', 'Chemistry', 'Runs the weekly laboratory for Class IX.', { skin: '#9c6643', hair: 'curly', color: '#1c1210', shirt: '#e8f0ea', blazer: '#23594a', bg: '#dcebdd', glasses: true, age: 4 }]];
function People() {
  const [k, setK] = useState('faculty'); const [i, setI] = useState(0);
  return <div><div role="group" aria-label="Choose a page" className="mb-5 flex flex-wrap gap-2">{[['faculty', 'Faculty directory'], ['wins', 'Achievements page']].map(([x, t]) => <button key={x} type="button" aria-pressed={k === x} onClick={() => setK(x)} className={s.chip}>{t}</button>)}</div>
    {k === 'faculty' ? <div className={s.pair}><ul className="grid grid-cols-3 gap-3">{staff.map((p, n) => <li key={p[0]}><button type="button" aria-pressed={i === n} onClick={() => setI(n)} className={s.person}><Portrait look={p[3]} name={p[0]} className="aspect-[4/5] w-full" /><b>{p[0]}</b></button></li>)}</ul><div aria-live="polite"><Live url="yourschool.example/faculty"><p className="text-2xl font-black text-slate-950">{staff[i][0]}</p><p className="font-bold">{staff[i][1]}</p><p className="mt-3">{staff[i][2]}</p><p className="mt-3 text-sm">Fictional staff, drawn portraits. The school decides which details are public.</p></Live></div></div>
      : <ol className={s.wins}>{[['Science', 'Two teams reach the regional robotics finals', '2026–27'], ['Sport', 'Eleven medals at the district athletics meet', '2026–27'], ['Arts', 'Class IX play wins best script', '2025–26']].map(([a, b, c]) => <li key={b}><span>{a}</span><b>{b}</b><small>{c}</small></li>)}</ol>}
  </div>;
}

const docs = [['Affiliation letter', 720, 2], ['Fire safety certificate', 21, 4], ['Building safety certificate', 160, 3], ['Water and sanitation certificate', -6, 2]];
function Papers() {
  const [done, setDone] = useState([]);
  return <div><p className="mb-4 max-w-2xl">The CMS watches expiry dates, so the office hears about a certificate before a parent or an inspector does. Renew one.</p><ul className={s.docs}>{docs.map(([n, left, v], i) => { const ok = done.includes(i); const bad = left < 0 && !ok; const soon = left < 30 && !ok; return <li key={n}><FileText size={22} aria-hidden="true" /><span><b>{n}</b>Version {ok ? v + 1 : v}</span><em data-k={bad ? 'bad' : soon ? 'soon' : 'ok'}>{bad || soon ? <AlertTriangle size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />} {bad ? 'Expired 6 days ago' : soon ? `Expires in ${left} days` : ok ? 'Renewed just now' : 'Valid'}</em>{soon ? <button type="button" onClick={() => setDone([...done, i])} aria-label={`Add new version of ${n}`} className={`${btn} bg-slate-950 text-white hover:bg-slate-800`}>Add new version</button> : <span />}</li>; })}</ul><p role="status" className="mt-3 min-h-[28px] font-bold">{done.length > 0 && 'The website now shows the new document. The earlier version is kept in the CMS.'}</p>{done.length > 0 && <button type="button" onClick={() => setDone([])} className={`${btn} border border-slate-400`}><RotateCcw size={16} aria-hidden="true" /> Start again</button>}</div>;
}

const camps = [['North Campus', 'north.yourschool.example', '#1f4fa8', 'Senior sports day, 6 February', 'Anu, North office'], ['Lakeside', 'lakeside.yourschool.example', '#17695e', 'Nursery orientation, 30 January', 'Joseph, Lakeside office'], ['City Campus', 'city.yourschool.example', '#a3292f', 'Commerce fair, 12 February', 'Simran, City office']];
function Campuses() {
  const [i, setI] = useState(0); const [n, u, col, news, ed] = camps[i];
  return <div><div role="group" aria-label="Choose a campus" className="mb-5 flex flex-wrap gap-2">{camps.map((x, k) => <button key={x[0]} type="button" aria-pressed={i === k} onClick={() => setI(k)} className={s.chip}>{x[0]}</button>)}</div><div className={s.pair} aria-live="polite"><Live url={u}><p className="-mx-5 -mt-5 mb-4 px-5 py-4 text-xl font-black text-white transition-colors" style={{ background: col }}>Your School, {n}</p><p className="font-bold text-slate-950">{news}</p><p className="mt-2">Its own notices, staff, gallery and contact number.</p></Live><div><h4>Who can edit it</h4><p className="mt-2 text-lg"><b className="text-slate-950">{ed}</b>, and nobody from the other two campuses.</p><p className="mt-3">All three sites share the group’s design. Each keeps its own content and enquiries.</p></div></div></div>;
}

function Connect() {
  const [m, setM] = useState('portal');
  const x = { portal: ['Parent and student portal', LockKeyhole, 'Opens your ERP login in a new step. The website never holds attendance, marks or fees.'], wa: ['WhatsApp', MessageCircle, 'Opens a chat with the school’s number. The parent writes first. No message is sent automatically.'], pdf: ['Prospectus', Download, 'Downloads the PDF you uploaded. Replace the file once and every button gives the new one.'], map: ['Directions', MapPin, 'Shows the school on Google Maps, with links to your social pages beside it.'] }; const [t, I, d] = x[m];
  return <div className={s.pair}><div><h4>Tap a button on the school’s site</h4><ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">{Object.entries(x).map(([k, [a, J]]) => <li key={k}><button type="button" aria-pressed={m === k} onClick={() => setM(k)} className={s.tap}><J size={20} aria-hidden="true" /> {a}</button></li>)}</ul></div><div aria-live="polite"><Live url="What happens next"><I size={34} aria-hidden="true" className="text-[#cc4a10]" /><p className="mt-3 text-2xl font-black text-slate-950">{t}</p><p className="mt-2 text-lg">{d}</p></Live></div></div>;
}

function Access() {
  const [o, setO] = useState({ big: false, alt: false, keys: false }); const t = (k) => () => setO((v) => ({ ...v, [k]: !v[k] }));
  return <div className={s.pair}><div><h4>See the page as others use it</h4>{[['big', 'Larger text', 'The layout gives way and nothing is cut off.'], ['alt', 'Photos described', 'What a screen reader says instead of showing the photo.'], ['keys', 'Keyboard order', 'The path of the Tab key, without a mouse.']].map(([k, a, b]) => <label key={k} className="mt-3 flex cursor-pointer gap-3 border-t border-slate-300 pt-3"><input type="checkbox" checked={o[k]} onChange={t(k)} className="mt-1 h-5 w-5 shrink-0" /><span><b className="block text-slate-950">{a}</b>{b}</span></label>)}</div>
    <Live url="yourschool.example"><div className={s.access} data-big={o.big} data-keys={o.keys}><p data-n="1"><span>Skip to main content</span></p><p className="font-black text-slate-950">Visit us on a Saturday</p>{o.alt ? <div className={s.alt}><Eye size={18} aria-hidden="true" /> “Six red lanes of a running track, numbered in white.”</div> : <div className={s.track} role="img" aria-label="Six red lanes of a running track, numbered in white" />}<p data-n="2"><span>Choose a time <ArrowRight size={15} aria-hidden="true" className="inline" /></span></p></div></Live></div>;
}

const parts = [['notice', 'Post a notice', Notice], ['calendar', 'Events calendar', Calendar], ['people', 'Staff and awards', People], ['papers', 'Disclosure papers', Papers], ['campuses', 'Several campuses', Campuses], ['connect', 'Portal, WhatsApp, map', Connect], ['access', 'Accessibility', Access]];
export default function Workbench() {
  const [k, setK] = useState('notice'); const [, name, Part] = parts.find((x) => x[0] === k); const ref = useRef(null);
  useEffect(() => { ref.current?.scrollTo?.(0, 0); }, [k]);
  return <div className={s.bench}><Tabs id="wb" label="Website features to try" tabs={parts.map(([a, b]) => [a, b])} on={k} set={(x) => { setK(x); track('sw_workbench', { part: x }); }} /><div key={k} ref={ref} {...panelProps('wb', k)} className={s.benchPanel}><h3>{name}</h3><Part /></div></div>;
}
