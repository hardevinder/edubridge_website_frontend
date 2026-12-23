import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { workspaces } from '../../data/schoolSystem';
import { WidgetGrid } from './Widget';
import { Panel, Sample, Tabs } from './ui';
import s from '../../styles/SchoolSystem.module.css';

const items = workspaces.map((w) => ({ id: w.slug, name: w.name }));

export default function Workspaces() {
  const [id, setId] = useState('coordinator');
  return (
    <div>
      <Tabs items={items} value={id} onChange={setId} label="Choose a role" idBase="ws" className={s.roleTabs} />
      {workspaces.map((w) => (
        <Panel key={w.slug} id={w.slug} idBase="ws" value={id} className={`${s.workspace} ${s.swap}`}>
          <div className={s.console}>
            <div className={s.consoleBar}><b>{w.name}</b><Sample /></div>
            <div className="p-3 sm:p-5">
              <h3 className="mb-4 text-xl font-black text-[#0b1736]">{w.headline}</h3>
              <WidgetGrid widgets={w.widgets} />
            </div>
          </div>
          <div className={s.phoneCol}>
            <div className={s.phone} role="group" aria-label={`${w.name} mobile app preview`}>
              <p>Good morning</p>
              <b className="block text-lg font-black leading-6 text-white">{w.name}</b>
              <ul>{w.app.map((a) => <li key={a}>{a}<ChevronRight size={16} aria-hidden="true" /></li>)}</ul>
            </div>
            <Link href={`/roles/${w.slug}`} className={`${s.link} mt-5`}>Everything in the {w.name.toLowerCase().replace('hod', 'HOD').replace('hr', 'HR')} workspace <ArrowRight size={15} className="shrink-0" aria-hidden="true" /></Link>
          </div>
        </Panel>
      ))}
    </div>
  );
}
