import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { roleGroups, roleHref, roleNav } from '../data/roleNav';

const groups = roleGroups.map((g) => ({ ...g, roles: roleNav.filter((r) => r[2] === g.id) }));

// "Roles" in the desktop header: opens on hover, click or keyboard, and closes on Escape or when focus leaves.
export function RolesMenu() {
  const { asPath } = useRouter();
  const path = asPath.split(/[?#]/)[0];
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  useEffect(() => { setOpen(false); }, [path]);
  const close = (e) => { if (e.key === 'Escape' && open) { setOpen(false); button.current?.focus(); } };
  return (
    <div onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onKeyDown={close} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button ref={button} type="button" aria-expanded={open} aria-controls="roles-menu" onClick={() => setOpen(!open)} className={`nav-link flex h-20 items-center gap-1.5 ${path.startsWith('/roles') ? '!text-orange-600' : ''}`}>Roles <ChevronDown size={16} aria-hidden="true" /></button>
      <div id="roles-menu" className={`absolute inset-x-0 top-full mx-auto w-[min(1120px,calc(100vw-2rem))] whitespace-normal transition ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`}>
        <div className="max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-900/10">
          <div className="grid grid-cols-[.9fr_1.1fr_1.9fr_1.05fr_1fr] gap-x-5">
            {groups.map((g) => (
              <div key={g.id}>
                <p className="whitespace-nowrap border-b border-slate-200 px-2 pb-2 text-[15px] font-black text-slate-950">{g.label}</p>
                <ul className={`mt-2 ${g.roles.length > 8 ? 'grid grid-cols-2' : ''}`}>
                  {g.roles.map(([slug, name]) => <li key={slug}><Link href={roleHref(slug)} aria-current={path === roleHref(slug) ? 'page' : undefined} className="block rounded-lg px-2 py-2 text-sm font-semibold leading-snug text-slate-700 transition hover:bg-orange-50 hover:text-orange-700 aria-[current=page]:bg-orange-50 aria-[current=page]:text-orange-700">{name}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between gap-6 border-t border-slate-200 pt-4">
            <p className="text-sm text-slate-600">Every page has a working demonstration with sample data.</p>
            <Link href="/roles" className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-bold text-white transition hover:bg-orange-600">View All Roles <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// The same list in the phone and tablet menu, folded until it is needed.
export function RolesMobile({ onNavigate }) {
  return (
    <details className="group mb-2 rounded-2xl border border-slate-200">
      <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between px-3 font-bold text-slate-900 [&::-webkit-details-marker]:hidden">Roles <ChevronDown size={20} className="text-slate-500 transition group-open:rotate-180" aria-hidden="true" /></summary>
      <div className="border-t border-slate-200 px-1 pb-3">
        {groups.map((g) => (
          <div key={g.id} className="pt-3">
            <p className="px-2 font-black text-slate-950">{g.label}</p>
            <ul className="mt-1 grid grid-cols-2">{g.roles.map(([slug, name]) => <li key={slug}><Link href={roleHref(slug)} onClick={onNavigate} className="flex min-h-[44px] items-center rounded-lg px-2 text-[15px] font-semibold leading-tight text-slate-700 hover:bg-slate-50">{name}</Link></li>)}</ul>
          </div>
        ))}
        <Link href="/roles" onClick={onNavigate} className="mx-2 mt-3 flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-slate-950 font-bold text-white">View All Roles <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </details>
  );
}
