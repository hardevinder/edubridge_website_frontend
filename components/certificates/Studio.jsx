import { useEffect, useRef, useState } from 'react';
import { CalendarCheck, Download, ImageUp, Maximize2, Minus, Plus, Printer, RotateCcw } from 'lucide-react';
import { docOf, docs, heads, inst, ledger, looks, people, personOf, sessions, statusText, swatches } from '../../data/certificates';
import { Truth, field, line, pick, solid } from '../tasks/ui';
import { Sheet } from './Paper';
import { base, feeRows, feeStart, money, titles } from './model';

export const Tag = ({ k }) => <span className={`inline-block rounded-full px-3 py-1 text-sm font-bold ${statusText[k][1]}`}>{statusText[k][0]}</span>;
const Check = ({ on, set, children }) => <label className="flex min-h-[44px] cursor-pointer items-center gap-3 font-semibold"><input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} className="h-5 w-5 shrink-0 accent-[var(--main)]" />{children}</label>;
// Reads the logo in this browser only. Nothing is uploaded.
export function LogoInput({ value, put }) {
  const [bad, setBad] = useState('');
  const read = (f) => { if (!f) return; if (!/^image\/(png|jpeg|webp)$/.test(f.type) || f.size > 2e6) { setBad('Choose a PNG, JPG or WebP file under 2 MB.'); return; } setBad(''); const r = new FileReader(); r.onload = () => put(r.result); r.readAsDataURL(f); };
  return <div><div className="flex flex-wrap gap-2"><label className={`${line} cursor-pointer focus-within:ring-2 focus-within:ring-slate-950`}><ImageUp size={17} aria-hidden="true" /> {value ? 'Change logo' : 'Add your logo'}<input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => { read(e.target.files[0]); e.target.value = ''; }} className="sr-only" /></label>{value && <button type="button" onClick={() => put('')} className={line}>Remove</button>}</div><p role="status" className={`mt-2 text-sm ${bad ? 'font-bold text-red-700' : 'text-slate-600'}`}>{bad || 'The logo stays in this browser.'}</p></div>;
}
export function Brand({ o, set }) {
  return <div className="space-y-5"><label className="block font-bold">Institution name<input value={o.name} maxLength={60} onChange={(e) => set({ name: e.target.value })} className={field} /></label><label className="block font-bold">Address line<input value={o.address} maxLength={80} onChange={(e) => set({ address: e.target.value })} className={field} /></label><LogoInput value={o.logo} put={(logo) => set({ logo })} />
    <fieldset><legend className="font-bold">Colours</legend><div className="mt-2 flex flex-wrap gap-2.5">{swatches.map(([n, p, s]) => <button key={n} type="button" aria-label={n} aria-pressed={o.p === p && o.s === s} onClick={() => set({ p, s })} className={`h-11 w-11 rounded-full ring-offset-2 ${o.p === p && o.s === s ? 'ring-[3px] ring-slate-950' : 'ring-1 ring-slate-400'}`} style={{ background: `linear-gradient(135deg,${p} 58%,${s} 58%)` }} />)}</div>
      <div className="mt-3 grid grid-cols-2 gap-3">{[['p', 'Main'], ['s', 'Accent']].map(([k, n]) => <label key={k} className="text-sm font-semibold">{n}<input type="color" value={o[k]} onChange={(e) => set({ [k]: e.target.value })} className="mt-1 block h-11 w-full cursor-pointer rounded-lg border border-slate-400 bg-white p-1" /></label>)}</div></fieldset></div>;
}
/* Used by the studio and by the fee section. */
export function FeeEditor({ o, set }) {
  const f = o.fee; const put = (x) => set({ fee: { ...f, ...x } }); const l = ledger[o.person]?.[o.session]; if (!l) return null;
  const toggle = (k) => put({ keys: f.keys.includes(k) ? f.keys.filter((x) => x !== k) : [...f.keys, k], group: f.group.filter((x) => x !== k) });
  return <div><fieldset><legend className="font-bold">Fee heads on the certificate</legend><ul className="mt-1 divide-y divide-slate-200">{heads.filter(([k]) => l[k][0] || l[k][1]).map(([k, n]) => { const on = f.keys.includes(k); const g = f.group.includes(k); return <li key={k} className="py-1.5"><div className="flex items-center justify-between gap-3"><Check on={on} set={() => toggle(k)}>{n}</Check><span className="tabular-nums text-slate-700">₹{money(l[k][0])}</span></div>
    {on && <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 pb-2 pl-8"><input aria-label={`Name to print for ${n}`} disabled={g} value={f.names[k] || ''} placeholder={g ? 'Printed inside the group' : 'Print another name'} maxLength={60} onChange={(e) => put({ names: { ...f.names, [k]: e.target.value } })} className="min-h-[44px] w-full rounded-lg border border-slate-400 bg-white px-3 text-base placeholder:text-slate-600 disabled:bg-slate-100" /><Check on={g} set={(v) => put({ group: v ? [...f.group, k] : f.group.filter((x) => x !== k) })}>Group</Check></div>}</li>; })}</ul></fieldset>
    {f.group.length > 0 && <label className="mt-3 block font-bold">Name for the group<input value={f.groupName} maxLength={60} onChange={(e) => put({ groupName: e.target.value })} className={field} /></label>}<Check on={f.concession} set={(concession) => put({ concession })}>Show the concession column</Check></div>;
}
export const FieldChecks = ({ o, set }) => <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">{docOf(o.doc).fields.map(([k, n]) => <Check key={k} on={!o.hide.includes(k)} set={(v) => set({ hide: v ? o.hide.filter((x) => x !== k) : [...o.hide, k] })}>{n}</Check>)}</div>;
const groups = [['student', 'Student documents'], ['employee', 'Staff documents']];
export const fits = (d, p) => d.who === p.kind && (!d.at || d.at === p.at);

export default function Studio({ o, set, reset, onFull, onPrint, onDemo, onUse }) {
  const [tab, setTab] = useState('doc'); const [z, setZ] = useState(1); const box = useRef(null); const p = personOf(o.person); const d = docOf(o.doc);
  useEffect(() => { box.current.scrollTo({ left: 0, top: 0 }); }, [o.doc]);
  // Keep the visitor's own name, logo and colours; only the untouched sample name follows the institution.
  const person = (id) => { const n = personOf(id); const a = inst[p.at]; const b = inst[n.at]; const swap = {}; for (const k of ['name', 'address', 'more']) if (o[k] === a[k]) swap[k] = b[k]; if (o.p === a.p && o.s === a.s) Object.assign(swap, { p: b.p, s: b.s }); set({ person: id, ...swap }); };
  const doc = (id) => { const n = docOf(id); onUse?.(id); if (!fits(n, p)) person((people.find((x) => fits(n, x) && x.at === p.at) || people.find((x) => fits(n, x))).id); set({ doc: id, heading: '', wide: Boolean(n.wide) }); };
  const kind = d.who; const icon = `${line} w-11 !px-0 disabled:opacity-40`;
  return (
    <div data-nosnippet="" data-studio className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[370px_minmax(0,1fr)] lg:gap-8">
      <div className="order-2 rounded-3xl bg-white p-5 text-slate-900 ring-1 ring-slate-200 md:p-6 lg:order-1">
        <div className="flex gap-1 rounded-2xl bg-slate-100 p-1" role="group" aria-label="Studio settings">{[['doc', 'Document'], ['set', 'Details'], ['brand', 'Branding']].map(([k, n]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={`min-h-[44px] flex-1 rounded-xl px-2 font-bold ${tab === k ? 'bg-[var(--main)] text-white' : 'text-slate-800 hover:bg-white'}`}>{n}</button>)}</div>
        {tab !== 'doc' && <div aria-hidden="true" className="sticky top-[4.5rem] z-10 -mx-2 mt-4 h-[140px] overflow-hidden rounded-xl ring-2 ring-[var(--main)] lg:hidden"><Sheet o={o} label={false} /></div>}
        <div className="mt-6 space-y-5">
          {tab === 'doc' && <><div><span className="font-bold" id="cat-l">Category</span><div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby="cat-l">{groups.map(([k, n]) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => kind !== k && doc(k === 'student' ? 'bonafide' : 'appointment')} className={pick(kind === k)}>{n}</button>)}</div></div>
            <label className="block font-bold">Certificate type<select value={o.doc} onChange={(e) => doc(e.target.value)} className={field}>{docs.filter((x) => x.who === kind).map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
            <label className="block font-bold">{kind === 'student' ? 'Sample student' : 'Sample employee'}<select value={o.person} onChange={(e) => person(e.target.value)} className={field}>{people.filter((x) => fits(d, x)).map((x) => <option key={x.id} value={x.id}>{x.name}, {x.cls || x.post}</option>)}</select></label>
            {kind === 'student' && <label className="block font-bold">Academic session<select value={o.session} onChange={(e) => set({ session: e.target.value })} className={field}>{sessions.map((x) => <option key={x}>{x}</option>)}</select></label>}
            <div className="border-t border-slate-200 pt-4"><Tag k={d.status} /><p className="mt-2 leading-6 text-slate-700">{d.note}</p></div></>}
          {tab === 'set' && <><label className="block font-bold">Heading<input value={o.heading} placeholder={titles[o.doc]} maxLength={50} onChange={(e) => set({ heading: e.target.value })} className={`${field} placeholder:text-slate-600`} /></label>
            <div><span className="font-bold" id="look-l">Template</span><div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby="look-l">{looks.map(([k, n]) => <button key={k} type="button" aria-pressed={o.look === k} onClick={() => set({ look: k })} className={pick(o.look === k)}>{n}</button>)}</div></div>
            <div><span className="font-bold" id="turn-l">Page</span><div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby="turn-l">{[[false, 'Portrait'], [true, 'Landscape']].map(([k, n]) => <button key={n} type="button" aria-pressed={o.wide === k} onClick={() => set({ wide: k })} className={pick(o.wide === k)}>{n}</button>)}</div></div>
            <fieldset><legend className="font-bold">Show on the page</legend><FieldChecks o={o} set={set} /></fieldset>{o.doc === 'fee' && <FeeEditor o={o} set={set} />}</>}
          {tab === 'brand' && <Brand o={o} set={set} />}
        </div>
      </div>
      <div className="order-1 min-w-0 lg:sticky lg:top-24 lg:order-2">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><Trace o={o} set={set} /><div className="flex items-center gap-2"><button type="button" className={icon} aria-label="Zoom out" disabled={z <= 1} onClick={() => setZ(z - 0.5)}><Minus size={18} aria-hidden="true" /></button><output className="w-12 text-center text-sm font-bold tabular-nums" aria-live="polite">{z * 100}%</output><button type="button" className={icon} aria-label="Zoom in" disabled={z >= 3} onClick={() => setZ(z + 0.5)}><Plus size={18} aria-hidden="true" /></button><button type="button" className={icon} aria-label="Full screen" onClick={() => onFull(o)}><Maximize2 size={18} aria-hidden="true" /></button><button type="button" className={icon} aria-label="Reset the studio" onClick={() => { reset(); setZ(1); }}><RotateCcw size={18} aria-hidden="true" /></button></div></div>
        <div ref={box} data-stage className={`max-h-[900px] ${z > 1 ? 'overflow-auto' : 'overflow-hidden'} pb-1`} {...(z > 1 ? { tabIndex: 0, role: 'region', 'aria-label': 'Zoomed document, scroll to read' } : {})}><div className="mx-auto" style={{ width: `${z * 100}%`, maxWidth: z > 1 ? 'none' : o.wide ? 1000 : 636 }}><Sheet o={o} /></div></div>
        <div className="mt-5 flex flex-wrap justify-center gap-3"><button type="button" onClick={() => onPrint(o)} className={solid}><Printer size={17} aria-hidden="true" /> Print or save with your branding</button><a href={`/downloads/certificates/sample-${o.doc}.pdf`} download onClick={() => onUse?.('pdf')} className={line}><Download size={17} aria-hidden="true" /> Download Sample PDF</a><button type="button" onClick={onDemo} className={line}><CalendarCheck size={17} aria-hidden="true" /> Book a Personalized Demo</button></div>
      </div>
    </div>
  );
}
export function Trace({ o, set }) {
  return <div className="flex flex-wrap items-center gap-x-4 gap-y-1"><Check on={Boolean(o.trace)} set={(trace) => set({ trace })}>Show what the ERP fills in</Check>{o.trace && <p className="flex flex-wrap gap-x-4 text-sm font-semibold"><span className="flex items-center gap-1.5"><i aria-hidden="true" className="h-4 w-4 rounded" style={{ background: `color-mix(in srgb, ${o.p} 28%, white)` }} /> From the record</span><span className="flex items-center gap-1.5"><i aria-hidden="true" className="h-4 w-4 rounded bg-[#ffd975]" /> Typed by staff</span></p>}</div>;
}
export function FeeSection({ brand, onFull, onPrint }) {
  const [own, setOwn] = useState({}); const o = { ...base('fee', 'aarav'), ...(brand || {}), fee: { ...feeStart, keys: ['tuition', 'annual', 'exam', 'computer', 'transport'] }, ...own }; const set = (x) => setOwn((v) => ({ ...v, ...x })); const r = feeRows(o.person, o.session, o.fee);
  return (
    <div data-nosnippet="" data-fee className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-14">
      <div className="min-w-0"><div className="grid grid-cols-1 gap-5 sm:grid-cols-2"><label className="block font-bold">Sample student<select value={o.person} onChange={(e) => { const p = personOf(e.target.value); const i = inst[p.at]; set({ person: p.id, ...(brand ? {} : { name: i.name, address: i.address, more: i.more, p: i.p, s: i.s }) }); }} className={field}>{people.filter((x) => x.kind === 'student').map((x) => <option key={x.id} value={x.id}>{x.name}, {x.cls}</option>)}</select></label><label className="block font-bold">Academic session<select value={o.session} onChange={(e) => set({ session: e.target.value })} className={field}>{sessions.map((x) => <option key={x}>{x}</option>)}</select></label></div>
        <label className="mt-5 block font-bold">Certificate heading<input value={o.heading} placeholder={titles.fee} maxLength={50} onChange={(e) => set({ heading: e.target.value })} className={`${field} placeholder:text-slate-600`} /></label><div className="mt-5"><FeeEditor o={o} set={set} /></div><fieldset className="mt-4 border-t border-slate-300 pt-4"><legend className="float-left mb-1 w-full font-bold">Parent and contact details</legend><div className="clear-both"><FieldChecks o={o} set={set} /></div></fieldset></div>
      <div className="lg:sticky lg:top-24"><Sheet o={o} /><p data-feetotal className="mt-4 flex flex-wrap items-baseline justify-between gap-2 text-xl font-black" aria-live="polite"><span>Total on this certificate</span><span className="tabular-nums">₹{money(r.paid)}</span></p><div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={() => onFull(o)} className={solid}><Maximize2 size={17} aria-hidden="true" /> Full screen</button><button type="button" onClick={() => onPrint(o)} className={line}><Printer size={17} aria-hidden="true" /> Print or save as PDF</button></div></div>
      <div className="lg:col-span-2"><Truth>In the ERP the amounts come from recorded payments. Cancelled receipts are left out, and staff cannot type over a figure. Accounts can also choose a financial year or their own dates, mark a waived fee, and show or hide the logo and affiliation number.</Truth></div>
    </div>
  );
}
