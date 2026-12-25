import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, Expand, HeartPulse, ImageUp, Printer, X } from 'lucide-react';
import Portrait from '../reportcard/Portrait';
import { examParts } from '../../data/healthPe';
import { Truth, field, line, panel, solid } from '../tasks/ui';
import { day, reached, stageText } from './store';
import s from '../../styles/HealthPe.module.css';

export const startBrand = { school: 'Greenfield Public School', color: '#0b6b4f', session: '2026-27', logo: '' };
const colors = [['Pitch green', '#0b6b4f'], ['Navy', '#1e3a6e'], ['Maroon', '#7a1f2b'], ['Sky', '#8ecae6'], ['Marigold', '#f2b632']];
// Black or white, whichever reads better on the school's colour.
const on = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? '#0f172a' : '#ffffff'; };
export const examTone = { Normal: 'text-emerald-800', 'Review advised': 'text-[#8a4b00]', 'Not checked': 'text-slate-600' };

export function HealthCard({ kid, brand }) {
  const ink = on(brand.color); const live = reached(kid, 'verified'); const has = kid.date && reached(kid, 'submitted');
  const H = ({ children }) => <h4 className="border-b-2 pb-1 text-[15px] font-black" style={{ borderColor: brand.color }}>{children}</h4>;
  return (
    <article className={`${s.card} mx-auto w-full max-w-[794px]`} aria-label={`Sample health card of ${kid.name}`} data-card>
      <header className="flex items-center gap-4 px-5 py-4 sm:px-9 sm:py-6" style={{ background: brand.color, color: ink }}>
        <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white sm:h-16 sm:w-16">{brand.logo ? <img src={brand.logo} alt="" className="h-full w-full object-contain p-1.5" /> : <HeartPulse size={30} color="#0f172a" aria-hidden="true" />}</span>
        <div className="min-w-0"><p className="break-words text-xl font-black leading-tight sm:text-3xl">{brand.school || 'Your School'}</p><p className="mt-0.5 font-semibold">Student Health Card, session {brand.session}</p></div>
      </header>
      <div className="px-5 py-6 sm:px-9">
        <div className="flex flex-wrap gap-5 sm:flex-nowrap sm:gap-7"><Portrait look={kid.look} name={kid.name} className="h-[125px] w-[100px] shrink-0 rounded-lg" />
          <div className="min-w-0 flex-1"><p className="text-2xl font-black sm:text-3xl">{kid.name}</p><dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">{[['Class', `${kid.cls} ${kid.sec}`], ['Roll number', kid.roll], ['Admission no.', kid.adm], ['House', kid.house], ['Blood group', kid.blood], ['Emergency contact', 'On record']].map(([k, v]) => <div key={k}><dt className="text-sm text-slate-600">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl></div></div>
        <div className="mt-7 grid gap-7 sm:grid-cols-2">
          <section><H>Check-up summary</H><dl>{examParts.map((p, i) => <div key={p} className="flex justify-between border-b border-slate-200 py-1.5"><dt>{p}</dt><dd className={`font-bold ${examTone[has ? kid.exam[i] : 'Not checked']}`}>{has ? kid.exam[i] : 'Not checked'}</dd></div>)}<div className="flex justify-between border-b border-slate-200 py-1.5"><dt>Growth measurements</dt><dd className="font-bold">{has ? 'Recorded' : 'Pending'}</dd></div></dl></section>
          <section><H>Screening record</H><ul>{(live ? kid.history : kid.history.filter((h) => h[0] !== kid.date)).map(([d, t]) => <li key={d} className="flex justify-between gap-3 border-b border-slate-200 py-1.5"><span>{t}</span><span className="shrink-0 tabular-nums">{day(d, true)}</span></li>)}</ul></section>
        </div>
        <section className="mt-7"><H>Health professional’s observations</H><p className="min-h-[3.25rem] pt-2 leading-7">{has ? kid.note : 'To be written at the next check-up.'}</p>{has && kid.follow && <p className="font-bold text-[#8a4b00]">Follow-up by {day(kid.follow[0], true)}</p>}</section>
        <footer className="mt-7 grid grid-cols-2 items-end gap-x-8 gap-y-5 sm:grid-cols-4">{[['Checked on', has ? day(kid.date, true) : 'Pending'], ['Verified on', live ? day(kid.checked, true) : 'Pending']].map(([k, v]) => <p key={k}><span className="block text-sm text-slate-600">{k}</span><b>{v}</b></p>)}{['Health professional', 'Principal'].map((x) => <p key={x} className="border-t border-slate-500 pt-1 text-sm">{x}</p>)}</footer>
        <p className={`mt-6 rounded-md px-3 py-2 text-sm font-bold ${live ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-[#7a4200]'}`}>{live ? 'Verified sample record.' : `${stageText[kid.stage]}. This card is a draft.`} Fictional student, for demonstration only.</p>
      </div>
    </article>
  );
}

export function KidPicker({ kids, id, onPick, dark, label = 'Choose a sample student' }) {
  return <div className="flex flex-wrap gap-2" role="group" aria-label={label}>{kids.map((k) => <button key={k.id} type="button" aria-pressed={id === k.id} onClick={() => onPick(k.id)} className={`flex min-h-[52px] items-center gap-2.5 rounded-full py-1 pl-1 pr-4 text-left text-sm font-bold ${id === k.id ? (dark ? 'bg-[var(--mark)] text-slate-950' : 'bg-[var(--main)] text-white') : 'bg-white text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50'}`}><span aria-hidden="true"><Portrait look={k.look} name={k.name} className="h-11 w-11 rounded-full" /></span><span>{k.name}<span className="block font-normal">{k.cls} {k.sec}</span></span></button>)}</div>;
}

export function CardStudio({ st, id, setId, brand, setBrand, onPrint, phone }) {
  const kid = st.students.find((x) => x.id === id); const dialog = useRef(null); const [job, setJob] = useState(false); const [bad, setBad] = useState('');
  const put = (k, v) => setBrand((b) => ({ ...b, [k]: v }));
  useEffect(() => {
    if (!job) return undefined;
    const title = document.title; document.title = 'Student health card sample'; const done = () => setJob(false); window.addEventListener('afterprint', done); const t = setTimeout(() => window.print(), 120);
    return () => { clearTimeout(t); document.title = title; window.removeEventListener('afterprint', done); };
  }, [job]);
  // The logo is read in the browser and never uploaded.
  const logo = (f) => { if (!f) return; if (!/^image\/(png|jpeg|webp)$/.test(f.type) || f.size > 2e6) { setBad('Choose a PNG, JPG or WebP file under 2 MB.'); return; } setBad(''); const r = new FileReader(); r.onload = () => put('logo', r.result); r.readAsDataURL(f); };
  const print = () => { dialog.current.close(); onPrint?.(); setJob(true); };
  return (
    <div data-nosnippet="">
      <KidPicker kids={st.students} id={id} onPick={setId} label="Whose card?" />
      <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-[300px_minmax(0,1fr)] xl:gap-14">
        <div className={`${panel} lg:sticky lg:top-24`}>
          <h3 className="text-xl font-black">Make it your school’s</h3>
          <label className="mt-4 block font-bold">School name<input value={brand.school} maxLength={48} onChange={(e) => put('school', e.target.value)} className={field} /></label>
          <label className="mt-4 block font-bold">Academic session<select value={brand.session} onChange={(e) => put('session', e.target.value)} className={field}><option>2026-27</option><option>2025-26</option></select></label>
          <fieldset className="mt-4"><legend className="font-bold">Brand colour</legend><div className="mt-2 flex flex-wrap items-center gap-2">{colors.map(([n, c]) => <button key={c} type="button" aria-label={n} aria-pressed={brand.color === c} onClick={() => put('color', c)} className={`h-11 w-11 rounded-full ring-offset-2 ${brand.color === c ? 'ring-[3px] ring-slate-950' : 'ring-1 ring-slate-400'}`} style={{ background: c }} />)}<input type="color" aria-label="Any other colour" value={brand.color} onChange={(e) => put('color', e.target.value)} className="h-11 w-11 cursor-pointer rounded-lg border border-slate-400 bg-white p-1" /></div></fieldset>
          <label className={`${line} mt-5 w-full cursor-pointer focus-within:ring-2 focus-within:ring-slate-950`}><ImageUp size={17} aria-hidden="true" /> {brand.logo ? 'Change logo' : 'Add your logo'}<input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => logo(e.target.files[0])} className="sr-only" /></label>
          <p className={`mt-2 text-sm ${bad ? 'font-bold text-red-700' : 'text-slate-600'}`} role={bad ? 'alert' : undefined}>{bad || 'The logo stays in your browser. It is not uploaded.'}</p>
          <div className="mt-5 grid gap-2 border-t border-slate-200 pt-5"><button type="button" onClick={() => dialog.current.showModal()} className={solid}><Expand size={17} aria-hidden="true" /> Full screen</button><button type="button" onClick={print} className={line}><Printer size={17} aria-hidden="true" /> Print preview</button><a href="/downloads/student-health-card-sample.pdf" download className={line}><Download size={17} aria-hidden="true" /> Download sample PDF</a></div>
        </div>
        <div><HealthCard kid={kid} brand={brand} />
          <div className="mt-12 grid items-center gap-8 sm:grid-cols-[290px_1fr]">{phone}<div><h3 className="text-2xl font-black text-slate-950">On the parent’s phone</h3><p className="mt-3 text-lg leading-8 text-slate-700">In this demo, the record appears here once the card is published. Pick a student whose card is still pending to see the difference.</p></div></div></div>
      </div>
      <div className="mt-12"><Truth>The ERP makes the health card as an A4 PDF with your school’s logo, the student’s photo, the emergency profile, dated measurements with growth charts, screenings and the examiner’s name. Changing colours, the on-screen card and the signature area are part of this demo.</Truth></div>
      <dialog ref={dialog} className={s.viewer} aria-label="Health card, full screen"><div className="flex h-full flex-col"><div className="flex items-center justify-between gap-3 px-4 py-2 text-white"><p className="font-bold">Sample health card</p><div className="flex gap-1"><button type="button" onClick={print} className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 font-bold hover:bg-white/15"><Printer size={18} aria-hidden="true" /> Print</button><button type="button" onClick={() => dialog.current.close()} aria-label="Close full screen" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/15"><X aria-hidden="true" /></button></div></div><div className="flex-1 overflow-auto p-3 md:p-8" tabIndex={0} role="region" aria-label="Card">{<HealthCard kid={kid} brand={brand} />}</div></div></dialog>
      {job && createPortal(<div data-print className={s.print}><style>{'@media print{@page{size:A4;margin:10mm}body>*:not([data-print]){display:none!important}html,body{padding:0!important;background:#fff!important}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}}'}</style><HealthCard kid={kid} brand={brand} /></div>, document.body)}
    </div>
  );
}
