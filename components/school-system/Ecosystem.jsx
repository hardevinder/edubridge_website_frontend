import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { departments } from '../../data/schoolSystem';
import { Panel, Sample, Tabs } from './ui';
import s from '../../styles/SchoolSystem.module.css';

const byId = Object.fromEntries(departments.map((d) => [d.id, d]));
// Clockwise positions (percent of the map box): 3 on top, 5 right, 4 below, 5 left, so wide labels never collide.
const spots = [[27, 5], [50, 3], [75, 5], [89, 20], [91, 35], [92, 50], [91, 65], [87, 80], [74, 95], [56, 97], [40, 97], [22, 95], [12, 80], [9, 65], [8, 50], [9, 35], [13, 20]];
const pos = Object.fromEntries(departments.map((d, i) => [d.id, spots[i]]));
// What each department receives is derived from what the others give.
const receives = (id) => departments.flatMap((d) => d.gives.filter(([to]) => to === id).map(([, what]) => [d.id, what]));

export default function Ecosystem() {
  const [id, setId] = useState('teachers');
  const cur = byId[id];
  const out = cur.gives.map(([to]) => to);
  const into = receives(id).map(([from]) => from);
  const curve = (a, b) => `M${pos[a][0]} ${pos[a][1]} Q50 50 ${pos[b][0]} ${pos[b][1]}`;

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr]">
      <div className={s.map}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {departments.map((d) => <line key={d.id} x1="50" y1="50" x2={pos[d.id][0]} y2={pos[d.id][1]} className={d.id === id ? s.spokeOn : s.spoke} />)}
          {into.map((f) => <path key={`in-${id}-${f}`} d={curve(f, id)} className={s.linkIn} />)}
          {out.map((t) => <path key={`out-${id}-${t}`} d={curve(id, t)} className={s.linkOut} />)}
        </svg>
        <div className={s.core}><b>EduBridge ERP</b><span>One shared record</span></div>
        <Tabs
          items={departments.map((d) => ({ id: d.id, name: d.name, className: out.includes(d.id) || into.includes(d.id) ? s.nodeLinked : '', style: { '--x': `${pos[d.id][0]}%`, '--y': `${pos[d.id][1]}%` } }))}
          value={id} onChange={setId} label="School departments" idBase="eco" className={s.nodes} itemClass={s.node} onClass={s.nodeOn}
        />
        <p className={s.legend}><span><i className={s.keyOut} /> sends information</span><span><i className={s.keyIn} /> receives information</span></p>
      </div>
      <div className="min-w-0">
        {departments.map((d) => (
          <Panel key={d.id} id={d.id} idBase="eco" value={id} className={s.swap}>
            <h3 className="text-2xl font-black text-[#0b1736]">{d.name}</h3>
            <p className="mt-2 leading-7 text-slate-700">{d.job}</p>
            <div className={`${s.widget} ${s.kpiBox} mt-4`}>
              <div className="mb-2 flex justify-end"><Sample /></div>
              <dl className={s.kpis}>{d.kpis.map(([l, v]) => <div key={l}><dt>{l}</dt><dd><b>{v}</b></dd></div>)}</dl>
            </div>
            <ul className="mt-4 grid gap-2">{d.does.map((x) => <li key={x} className="flex gap-2 text-slate-800"><Check size={18} className="mt-1 shrink-0 text-[#cc4a10]" aria-hidden="true" />{x}</li>)}</ul>
            <dl className={s.exchange}>
              <div><dt>Sends</dt><dd>{d.gives.map(([to, what]) => <span key={to + what}>{what} <small>to {byId[to].name}</small></span>)}</dd></div>
              {receives(d.id).length > 0 && <div><dt>Receives</dt><dd>{receives(d.id).map(([from, what]) => <span key={from + what}>{what} <small>from {byId[from].name}</small></span>)}</dd></div>}
            </dl>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">{d.links.map(([h, l]) => <Link key={h} href={h} className={s.link}>{l} <ArrowRight size={15} aria-hidden="true" /></Link>)}</p>
          </Panel>
        ))}
      </div>
    </div>
  );
}
