import Portrait from '../reportcard/Portrait';
import { students } from '../../data/reportCards';
import { pick, solid, line, panel, Truth } from '../tasks/ui';
import s from '../../styles/Ptm.module.css';

export { pick, solid, line, panel, Truth };
export const Face = ({ sid, look, name, size = 48, className = '' }) => <Portrait look={look || students[sid].look} name={name || students[sid].name} className={`shrink-0 rounded-full object-cover ${className}`} style={{ width: size, height: size }} />;
export const Picks = ({ items, value, onChange, label }) => <div role="group" aria-label={label} className="flex flex-wrap gap-2">{items.map(([k, t]) => <button key={k} type="button" aria-pressed={value === k} onClick={() => onChange(k)} className={pick(value === k)}>{t}</button>)}</div>;
export const Choice = ({ label, value, onChange, items, all }) => <label className="block min-w-0 text-sm font-bold">{label}<select value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 block min-h-[44px] w-full rounded-xl border border-slate-400 bg-white px-2.5 text-base font-normal text-slate-950">{all && <option value="">{all}</option>}{items.map((x) => { const [k, t] = Array.isArray(x) ? x : [x, x]; return <option key={k} value={k}>{t}</option>; })}</select></label>;
export const Stat = ({ v, t, id, sub }) => <div className="min-w-0 border-t-[3px] border-[var(--main)] pt-2"><dd data-k={id} className="text-3xl font-black tabular-nums leading-none md:text-[2.1rem]">{v}</dd><dt className="mt-1 leading-tight text-slate-700">{t}</dt>{sub && <dd className="text-sm text-slate-600">{sub}</dd>}</div>;
// A labelled bar: the number is always written out, so the colour carries no meaning on its own.
export const Bar = ({ name, v, max, text, color = 'var(--main)', dark, wide = '6.5rem' }) => <li className="grid items-center gap-x-3 py-1" style={{ gridTemplateColumns: `${wide} minmax(0,1fr) auto` }}><span className="truncate font-semibold">{name}</span><span aria-hidden="true" className={`h-3 overflow-hidden rounded-full ${dark ? 'bg-white/20' : 'bg-slate-200'}`}><span className={`${s.grow} block h-full rounded-full`} style={{ width: `${max && v ? (v / max) * 100 : 0}%`, background: color }} /></span><b className="text-right tabular-nums">{text}</b></li>;
const dots = { p: ['Present', '#1b6e52'], a: ['Absent', '#7a4a00'], e: ['Excused', '#3f5a9c'], '': ['Pending', '#5b6770'] };
export const Mark = ({ v }) => <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-bold"><i aria-hidden="true" className="h-3 w-3 rounded-full" style={v ? { background: dots[v][1] } : { boxShadow: `inset 0 0 0 2px ${dots[v][1]}` }} />{dots[v][0]}</span>;
