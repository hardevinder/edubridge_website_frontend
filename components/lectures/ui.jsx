import { AlertTriangle, CheckCircle2, Eye } from 'lucide-react';
import Portrait from '../reportcard/Portrait';
import { percent, zone } from './store';
import s from '../../styles/Lectures.module.css';

export const zones = { ok: ['Meets the requirement', '#1b7f4b', CheckCircle2, 'bg-emerald-100 text-emerald-950'], near: ['Close to it', '#a85a00', Eye, 'bg-amber-100 text-amber-950'], short: ['Below it', '#c2321f', AlertTriangle, 'bg-red-100 text-red-950'], none: ['No lectures yet', '#5b6b70', Eye, 'bg-slate-100 text-slate-900'] };
export const Zone = ({ z }) => { const [t, , Icon, c] = zones[z]; return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-sm font-bold ${c}`}><Icon size={14} aria-hidden="true" />{t}</span>; };
export const Face = ({ x, size = 40 }) => <Portrait look={x.look} name={x.name} className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />;
/* Percentage with the requirement drawn as a line, so colour is never the only signal. */
export function Meter({ name, c, th, sub, dark }) {
  const v = percent(c); const z = zone(v, th);
  return <div><p className="flex items-baseline justify-between gap-3"><span className="min-w-0"><b>{name}</b>{sub && <span className={`block text-sm ${dark ? 'text-white/80' : 'text-slate-600'}`}>{sub}</span>}</span><b className="shrink-0 tabular-nums">{v ?? '–'}%</b></p><span aria-hidden="true" className={`relative mt-1.5 block h-3 rounded-full ${dark ? 'bg-white/20' : 'bg-slate-200'}`}><span className={`${s.grow} block h-full rounded-full`} style={{ width: `${v ?? 0}%`, background: dark && z === 'ok' ? '#7fd6a4' : dark && z === 'near' ? '#ffc061' : dark ? '#ff9c8d' : zones[z][1] }} />{th > 0 && <i className={`${s.grow} absolute -top-1 h-5 w-[2px] ${dark ? 'bg-white' : 'bg-slate-950'}`} style={{ left: `${th}%` }} />}</span></div>;
}
/* Monthly columns with a value on each. */
export function Months({ data, names, th, dark }) {
  return <ol className="flex h-44 items-end gap-2 sm:gap-3" aria-label="Attendance by month">{names.map((n, i) => { const v = percent(data[i] || { t: 0 }); return <li key={n} className="relative flex h-full flex-1 flex-col justify-end text-center"><b className="tabular-nums">{v === null ? '–' : `${Math.round(v)}%`}</b><span aria-hidden="true" className={`${s.grow} mt-1 block rounded-t-md`} style={{ height: `${Math.max(0, (v ?? 40) - 40) * 1.9}px`, background: v !== null && v < th ? (dark ? '#ff9c8d' : '#c2321f') : dark ? '#d6f24a' : '#0b5563' }} /><span className="border-t border-current pt-1 text-sm">{n.slice(0, 3)}</span></li>; })}</ol>;
}
