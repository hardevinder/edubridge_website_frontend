import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { roleIcons } from './roleIcons';
import { roleHref } from '../../data/roleNav';
import s from '../../styles/Roles.module.css';

const edition = { school: 'Schools', college: 'Colleges' };

// A role with a glance at its dashboard. The figures are samples; every list that uses the card says so.
export default function RoleCard({ role, heading: H = 'h3' }) {
  const Icon = roleIcons[role.slug];
  return (
    <Link href={roleHref(role.slug)} className={`${s.card} ${s[role.category]}`}>
      <div className="flex items-start gap-3">
        <span className={s.icon}><Icon size={20} aria-hidden="true" /></span>
        <div className="min-w-0 flex-1">
          <H className="text-lg font-black leading-tight text-slate-950">{role.title}</H>
          <span className="block text-sm font-semibold leading-5 text-slate-600">{role.eyebrow}</span>
        </div>
        {edition[role.where] ? <small className="shrink-0 rounded-md bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700">{edition[role.where]}</small> : <ArrowUpRight size={18} className="shrink-0 text-slate-400" aria-hidden="true" />}
      </div>
      <span className="my-4 block leading-6 text-slate-600">{role.summary}</span>
      <dl className={s.mini}>{role.stats.map(([value, label]) => <div key={label}><dd>{value}</dd><dt>{label}</dt></div>)}</dl>
    </Link>
  );
}
