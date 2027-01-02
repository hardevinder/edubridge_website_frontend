import { useState } from 'react';
import { ArrowLeft, ArrowRight, BadgeCheck, Check, PhoneCall, Search } from 'lucide-react';
import { journey } from '../../data/schoolWebsite';
import { track } from '../../utils/track';
import s from '../../styles/SchoolWebsite.module.css';

const Lead = ({ i }) => <div className={s.lead} key={i}><p className="flex flex-wrap items-center justify-between gap-2"><b className="text-xl text-slate-950">Sample Child, Class VI</b><span className={s.pill}>{['New', 'Follow-up set', 'Admitted'][i - 3]}</span></p><dl>{[['Parent', 'Sample Parent'], ['Source', 'School website'], ...(i > 3 ? [['Counsellor', 'Sample Counsellor'], ['Last call', 'Asked about the bus route']] : []), ...(i === 4 ? [['Next', 'Campus visit, Saturday 11 AM']] : []), ...(i === 5 ? [['Visit', 'Completed'], ['Result', 'Admission confirmed']] : [])].map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>;
const phone = [
  <><p className={s.search}><Search size={16} aria-hidden="true" /> school admission class 6 near me</p><p className="mt-4 text-sm">yourschool.example</p><p className="text-lg font-bold leading-snug text-[#1a46a8]">Admissions 2027–28, Class VI | Your School</p><p className="mt-1">Dates, fees guidance and campus visits for Class VI.</p></>,
  <><p className="text-xl font-black text-slate-950">Around the campus</p><div className={s.pics}><i /><i /><i /><i /></div><p className="mt-3 flex items-center gap-2"><Check size={17} aria-hidden="true" /> Science laboratories</p><p className="flex items-center gap-2"><Check size={17} aria-hidden="true" /> School bus routes</p></>,
  <><p className="text-xl font-black text-slate-950">Admission enquiry</p>{['Sample Child', 'Class VI', 'Sample Parent', '00000 00000'].map((x) => <p key={x} className={s.input}>{x}</p>)}<p className="mt-3 flex items-center gap-2"><span className={s.tick}><Check size={14} aria-hidden="true" /></span> The school may contact me</p><p className={s.sendBtn}>Send enquiry</p></>,
  <><BadgeCheck size={44} aria-hidden="true" className="text-emerald-700" /><p className="mt-3 text-xl font-black text-slate-950">Thank you. We have your enquiry.</p><p className="mt-2">Our admission office will call you.</p></>,
  <><PhoneCall size={44} aria-hidden="true" className="text-[#cc4a10]" /><p className="mt-3 text-xl font-black text-slate-950">Your School is calling</p><p className="mt-2">The counsellor already knows the class and the question.</p></>,
  <><BadgeCheck size={44} aria-hidden="true" className="text-emerald-700" /><p className="mt-3 text-xl font-black text-slate-950">Welcome, Class VI.</p><p className="mt-2">Next: the parent app, the uniform list and the first day.</p></>,
];
const Rows = ({ note, rows }) => <div className={s.lead}><p>{note}</p><dl>{rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>;
const desk = [
  <Rows key="0" note="No name yet. The website’s own analytics count the visit." rows={[['Page', 'Admissions'], ['Came from', 'Google search'], ['Enquiries from this visit', 'None']]} />,
  <Rows key="1" note="Still no name. The visitor is looking, and that is their choice." rows={[['Pages opened', '4'], ['Last page', 'Campus'], ['Enquiries from this visit', 'None']]} />,
  <Rows key="2" note="The form is checked before the school receives it." rows={[['Class', 'Valid'], ['Phone number', 'Valid'], ['Consent', 'Given'], ['Repeat enquiry', 'No']]} />,
];

// The steps are server-rendered as text. The two screens are decoration for them.
export default function Journey() {
  const [i, setI] = useState(0); const go = (n) => { setI(n); track('sw_journey', { step: journey[n][0] }); };
  return <div className={s.journey}>
    <ol>{journey.map(([k, t, x], n) => <li key={k} data-on={n === i} data-done={n < i}><button type="button" aria-current={n === i ? 'step' : undefined} onClick={() => go(n)}><span aria-hidden="true">{n < i ? <Check size={18} /> : n + 1}</span>{t}</button><p>{x}</p></li>)}</ol>
    <div className={s.scene} data-nosnippet="">
      <div className={s.screens}><div className={s.handset}><p className={s.who}>The parent’s phone</p><div key={i} className={s.swap}>{phone[i]}</div></div><div className={s.desk}><p className={s.who}>{i < 3 ? 'The school’s desk' : 'EduBridge Admissions CRM'}</p><div className={s.swap} key={i}>{i < 3 ? desk[i] : <Lead i={i} />}</div></div></div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><p className="text-sm">Illustration with sample names. The CRM connection is set up for each school.</p><div className="flex gap-2"><button type="button" aria-label="Previous step" disabled={i === 0} onClick={() => go(i - 1)} className={s.round}><ArrowLeft size={20} aria-hidden="true" /></button><button type="button" disabled={i === journey.length - 1} onClick={() => go(i + 1)} className={`${s.round} ${s.next}`}>Next step <ArrowRight size={20} aria-hidden="true" /></button></div></div>
    </div>
  </div>;
}
