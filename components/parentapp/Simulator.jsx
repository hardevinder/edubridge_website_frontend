import Link from 'next/link';
import { ArrowRight, CheckCircle2, FileText, Settings2 } from 'lucide-react';
import { AppPhone } from './Phone';
import { icons } from './screens';
import { useApp } from './context';
import { children, groups, screens, statusText } from '../../data/parentApp';

const looks = { live: ['bg-emerald-100 text-emerald-900', CheckCircle2], setup: ['bg-amber-100 text-amber-900', Settings2], shared: ['bg-sky-100 text-sky-900', FileText], scoped: ['bg-amber-100 text-amber-900', Settings2] };
export function Status({ status, className = '' }) {
  const [tone, Icon] = looks[status];
  return <span className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${tone} ${className}`}><Icon size={13} aria-hidden="true" /> {statusText[status][0]}</span>;
}

export function ChildPicker({ dark = false }) {
  const { child, setChild } = useApp();
  return <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a child">{children.map((c) => { const on = c.id === child.id; return <button key={c.id} type="button" aria-pressed={on} onClick={() => setChild(c.id)} className={`min-h-[44px] rounded-full px-4 text-sm font-bold transition ${on ? (dark ? 'bg-white text-slate-950' : 'bg-[var(--b2)] text-white') : dark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}>{c.first}, {c.cls.split(' - ')[0]}</button>; })}</div>;
}

export default function Simulator({ screen, go, onDemo }) {
  const now = screens.find((x) => x.id === screen);
  const pick = (id, e) => { go(id); if (window.innerWidth < 1024) e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' }); };
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_300px_1fr] lg:gap-10 xl:gap-14">
      <div className="hide-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:block lg:overflow-visible lg:px-0" role="group" aria-label="Choose an app screen">
        {groups.map((g) => (
          <div key={g} className="contents lg:mb-5 lg:block">
            <p className="hidden text-sm font-bold text-white/80 lg:mb-2 lg:block">{g}</p>
            <div className="contents lg:flex lg:flex-wrap lg:gap-1.5">
              {screens.filter((x) => x.group === g).map((x) => { const Icon = icons[x.id]; const on = x.id === screen; return <button key={x.id} type="button" aria-pressed={on} onClick={(e) => pick(x.id, e)} className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-sm font-bold transition lg:min-h-[38px] ${on ? 'bg-white text-slate-950' : 'bg-white/10 text-white hover:bg-white/20'}`}><Icon size={15} aria-hidden="true" />{x.label}</button>; })}
            </div>
          </div>
        ))}
      </div>
      <AppPhone screen={screen} go={go} />
      <div className="self-center text-white lg:order-none">
        <div aria-live="polite" className="lg:min-h-[250px]">
          <h3 className="text-3xl font-black tracking-tight">{now ? now.label : 'All modules'}</h3>
          <p className="mt-3 text-lg leading-8 text-white/90">{now ? now.text : 'Every screen the school has switched on, in one grid.'}</p>
          {now && <><p className="mt-4"><Status status={now.status} /></p>{now.status !== 'live' && <p className="mt-2 leading-7 text-white/90">{statusText[now.status][1]}</p>}{now.href && <Link href={now.href} className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 font-bold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white">{now.link} <ArrowRight size={16} aria-hidden="true" /></Link>}</>}
        </div>
        <div className="mt-6 border-t border-white/25 pt-5"><p className="mb-3 font-bold">Whose day is it?</p><ChildPicker dark /></div>
        <button type="button" onClick={onDemo} className="btn-primary mt-7 min-h-[48px]">Book a Free Live Demo</button>
      </div>
    </div>
  );
}
