import { BookOpen, Briefcase, Bus, Calculator, ClipboardCheck, FlaskConical, IndianRupee, Landmark, Languages, Library, Monitor, Music, Trophy, UserPlus, Users } from 'lucide-react';
import { byId, day, isLate, statusText } from './store';

export const icons = { science: FlaskConical, english: Languages, mathematics: Calculator, commerce: Briefcase, humanities: BookOpen, examination: ClipboardCheck, admissions: UserPlus, accounts: IndianRupee, hr: Users, transport: Bus, sports: Trophy, library: Library, administration: Landmark, it: Monitor, cultural: Music };
export const btn = 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold';
export const solid = `${btn} bg-[var(--main)] text-white hover:bg-[var(--ink)]`;
export const line = `${btn} bg-white text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-100`;
export const pick = (on) => `min-h-[44px] rounded-full px-4 text-sm font-bold ${on ? 'bg-[var(--main)] text-white' : 'bg-white text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50'}`;
export const field = 'mt-1.5 block min-h-[46px] w-full rounded-xl border border-slate-400 bg-white px-3 py-2.5 text-base font-normal text-slate-950';
export const panel = 'rounded-3xl bg-white p-5 text-slate-900 ring-1 ring-slate-200 md:p-6';

export function DeptIcon({ id, size = 38 }) {
  const Icon = icons[id];
  return <span aria-hidden="true" className="flex shrink-0 items-center justify-center rounded-xl text-white" style={{ background: byId[id].color, width: size, height: size }}><Icon size={size * 0.5} /></span>;
}
const tone = { pending: 'text-slate-700', progress: 'text-[#2b46c8]', submitted: 'text-[#8a4b00]', approved: 'text-[#8a4b00]', completed: 'text-emerald-800' };
export const Status = ({ t }) => <span className={`whitespace-nowrap text-sm font-bold ${isLate(t) ? 'text-red-700' : tone[t.status]}`}>{isLate(t) ? `${statusText[t.status]}, overdue` : statusText[t.status]}</span>;
export const Priority = ({ p }) => <span className={`inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold ${p === 'urgent' ? 'text-red-700' : p === 'high' ? 'text-[#8a4b00]' : 'text-slate-600'}`}><span aria-hidden="true" className="flex items-end gap-[2px]">{[5, 8, 11, 14].map((h, i) => <span key={h} className="w-[3px] rounded-sm" style={{ height: h, background: i <= ['low', 'normal', 'high', 'urgent'].indexOf(p) ? 'currentColor' : '#cbd5e1' }} />)}</span>{p[0].toUpperCase() + p.slice(1)}</span>;

export function TaskRow({ t, dept, fresh, children }) {
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 py-3 first:border-0">
      {dept && <DeptIcon id={t.dept} size={34} />}
      <div className={`min-w-[11rem] flex-1 ${fresh || ''}`}><p className="font-bold leading-snug text-slate-950">{t.title}</p><p className="text-sm text-slate-600">{t.who}, due {day(t.due)}</p>{t.remark && <p className="mt-1 text-sm font-semibold text-[#8a4b00]">To revise: {t.remark}</p>}</div>
      <Priority p={t.priority} /><Status t={t} />{children}
    </li>
  );
}
export const Bar = ({ value, max, color = 'var(--main)', className = '' }) => <span aria-hidden="true" className={`block h-2.5 overflow-hidden rounded-full bg-slate-200 ${className}`}><span className="block h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${max ? (value / max) * 100 : 0}%`, background: color }} /></span>;
export const Empty = ({ children }) => <p className="rounded-2xl bg-slate-50 p-4 text-slate-700">{children}</p>;
// Says where the demo and the product differ, next to the thing it is about.
export const Truth = ({ children, dark }) => <p className={`max-w-3xl border-l-4 pl-4 leading-7 ${dark ? 'border-[var(--mark)] text-white/85' : 'border-[var(--main)] text-slate-700'}`}>{children}</p>;
