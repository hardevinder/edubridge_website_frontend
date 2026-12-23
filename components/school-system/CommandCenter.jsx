import { useEffect, useState } from 'react';
import { Award, BedDouble, Bell, Briefcase, BusFront, Check, ClipboardCheck, GraduationCap, LayoutDashboard, Wallet } from 'lucide-react';
import { WidgetGrid } from './Widget';
import { Panel, Sample, Tabs, useOnScreen, useReducedMotion } from './ui';
import s from '../../styles/SchoolSystem.module.css';

const icons = { overview: LayoutDashboard, academics: GraduationCap, fees: Wallet, exams: ClipboardCheck, transport: BusFront, placements: Briefcase, hostel: BedDouble, quality: Award };

// Hero preview: a working (fictional) command center. Every view is in the server HTML.
export default function CommandCenter({ name, views: commandViews, approvals, feed: liveFeed }) {
  const [view, setView] = useState('overview');
  const [done, setDone] = useState([]);
  const [n, setN] = useState(3);
  const [ref, on] = useOnScreen();
  const reduce = useReducedMotion();
  const open = approvals.length - done.length;

  useEffect(() => {
    if (!on || reduce) return undefined;
    const t = setInterval(() => setN((x) => x + 1), 3800);
    return () => clearInterval(t);
  }, [on, reduce]);

  const feed = Array.from({ length: 3 }, (_, i) => liveFeed[(n - 1 - i + liveFeed.length * 9) % liveFeed.length]);
  const items = commandViews.map((v) => {
    const Icon = icons[v.id];
    return { id: v.id, node: <><Icon size={17} aria-hidden="true" /> {v.label}</> };
  });

  return (
    <div ref={ref} className={s.console} role="group" aria-label={`Interactive preview of the ${name.toLowerCase()}, with sample data`}>
      <div className={s.consoleBar}>
        <b>{name}</b>
        <Sample />
        <span className="relative ml-auto inline-flex" role="img" aria-label={`${open} approvals waiting`}><Bell size={19} aria-hidden="true" />{open > 0 && <i className={s.badge}>{open}</i>}</span>
      </div>
      <div className={s.consoleBody}>
        <Tabs items={items} value={view} onChange={setView} label="Command center views" idBase="cc" className={s.side} itemClass={s.sideTab} onClass={s.sideOn} />
        <div className="min-w-0 p-3 sm:p-5">
          {commandViews.map((v) => (
            <Panel key={v.id} id={v.id} idBase="cc" value={view} className={s.swap}>
              <p className="mb-3 text-lg font-black text-[#0b1736]">{v.heading}</p>
              <WidgetGrid widgets={v.widgets} />
            </Panel>
          ))}
        </div>
        <div className={s.rail}>
          <p className={s.widgetTitle}>Waiting for approval</p>
          <ul className="grid gap-2">
            {approvals.map(([t, m], i) => {
              const ok = done.includes(i);
              return (
                <li key={t} className="flex items-center gap-2 text-sm">
                  <span className="min-w-0 flex-1"><b className="block text-[#0b1736]">{t}</b><small className="block text-slate-600">{m}</small></span>
                  <button type="button" aria-pressed={ok} aria-label={`Approve: ${t}`} onClick={() => setDone((d) => (ok ? d.filter((x) => x !== i) : [...d, i]))} className={`${s.act} ${ok ? s.actOn : ''}`}>{ok ? <Check size={15} aria-hidden="true" /> : 'Approve'}</button>
                </li>
              );
            })}
          </ul>
          <p className={`${s.widgetTitle} ${s.feedTitle}`}>As it happens</p>
          <ul className={s.feed}>{feed.map(([t, x], i) => <li key={`${n - i}`}><b>{t}</b><span>{x}</span></li>)}</ul>
        </div>
      </div>
    </div>
  );
}
