import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { schoolDay } from '../../data/schoolSystem';
import Widget from './Widget';
import { PhoneNote, Sample, Tabs, useOnScreen, useReducedMotion } from './ui';
import s from '../../styles/SchoolSystem.module.css';

const slug = (t) => t.replace(/\W+/g, '-').toLowerCase(); // ids may not contain spaces
const items = schoolDay.map((d) => ({ id: slug(d.time), name: d.time.replace(':00', '') }));

export default function SchoolDay() {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  const [ref, on] = useOnScreen();
  const reduce = useReducedMotion();
  const running = play && !reduce;

  useEffect(() => {
    if (!on || !running) return undefined;
    const t = setTimeout(() => setI((x) => (x + 1) % schoolDay.length), 6500);
    return () => clearTimeout(t);
  }, [i, on, running]);

  const cur = schoolDay[i];
  // The sun follows a shallow arc from 7 AM to 5 PM.
  const x = cur.sun;
  const y = Math.round((78 - Math.sin((x / 100) * Math.PI) * 62) * 100) / 100;

  return (
    <div ref={ref} className={s.day}>
      <div className={s.sky} style={{ '--dusk': i > 5 ? (i - 5) / 2 : 0, '--dawn': i === 0 ? 1 : 0 }} aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d={`M0 78 ${Array.from({ length: 20 }, (_, k) => { const p = (k + 1) * 5; return `L${p} ${Math.round((78 - Math.sin((p / 100) * Math.PI) * 62) * 100) / 100}`; }).join(' ')}`} /></svg>
        <i className={s.sun} style={{ left: `${x}%`, top: `${y}%` }} />
        <div className={s.skyline}><i /><i /><i /><i /><i /></div>
      </div>
      <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-3 py-2 sm:px-6">
        <Tabs items={items} value={slug(cur.time)} onChange={(t) => { setPlay(false); setI(schoolDay.findIndex((d) => slug(d.time) === t)); }} label="Time of day" idBase="day" className="flex min-w-0 flex-1 gap-1 overflow-x-auto sm:justify-between" />
        {!reduce && <button type="button" onClick={() => setPlay((p) => !p)} className={s.round} aria-label={play ? 'Pause the school day' : 'Play the school day'}>{play ? <Pause size={17} /> : <Play size={17} />}</button>}
      </div>
      {/* All eight panels share one grid cell, so the section never changes height. */}
      <div className={s.stack}>
        {schoolDay.map((d) => (
          <div key={d.time} role="tabpanel" id={`day-${slug(d.time)}`} aria-labelledby={`day-tab-${slug(d.time)}`} className={d.time === cur.time ? s.stackOn : s.stackOff} aria-hidden={d.time !== cur.time}>
            <div>
              <p className="font-bold text-[#a83a0a]">{d.time}</p>
              <h3 className="mt-1 text-2xl font-black text-[#0b1736] md:text-3xl">{d.title}</h3>
              <dl className="mt-5 grid gap-4">{d.events.map(([who, what]) => <div key={who} className="grid gap-x-4 sm:grid-cols-[7.5rem_1fr]"><dt className="font-bold text-[#0b1736]">{who}</dt><dd className="leading-7 text-slate-700">{what}</dd></div>)}</dl>
              <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2">{d.links.map(([h, l]) => <Link key={h} href={h} className={s.link}>{l} <ArrowRight size={15} aria-hidden="true" /></Link>)}</p>
            </div>
            <div className="min-w-0">
              <div className="mb-2 flex justify-end"><Sample /></div>
              <Widget w={d.widget} />
              <PhoneNote from={d.app[0]} text={d.app[1]} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
