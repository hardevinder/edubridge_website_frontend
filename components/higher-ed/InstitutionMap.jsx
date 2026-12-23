import { useState } from 'react';
import { sources } from '../../data/accreditation';
import { Panel, Tabs } from '../school-system/ui';
import s from '../../styles/SchoolSystem.module.css';
import h from '../../styles/HigherEd.module.css';

// Counts (solid) are read from the ERP; evidence (dashed) is uploaded by the owner. The two are kept visibly apart.
const spots = [[27, 5], [50, 3], [73, 5], [88, 20], [91, 35], [90, 50], [92, 65], [86, 80], [73, 95], [50, 97], [27, 95], [12, 80], [9, 65], [10, 50], [9, 35], [13, 20]];

export default function InstitutionMap() {
  const [id, setId] = useState('research');
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr]">
      <div className={s.map}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {sources.map((d, i) => <line key={d.id} x1={spots[i][0]} y1={spots[i][1]} x2="50" y2="50" className={d.auto ? h.count : h.upload} data-on={d.id === id} />)}
        </svg>
        <div className={s.core}><b>IQAC and NAAC</b><span>workspace</span></div>
        <Tabs items={sources.map((d, i) => ({ id: d.id, name: d.name, style: { '--x': `${spots[i][0]}%`, '--y': `${spots[i][1]}%` } }))} value={id} onChange={setId} label="Sources of institutional records" idBase="src" className={s.nodes} itemClass={s.node} onClass={s.nodeOn} />
        <p className={s.legend}><span><i className={h.keyCount} /> count read from ERP</span><span><i className={h.keyUpload} /> evidence uploaded</span></p>
      </div>
      <div className="min-w-0">
        {sources.map((d) => (
          <Panel key={d.id} id={d.id} idBase="src" value={id} className={s.swap}>
            <h3 className="text-2xl font-black text-[#0b1736]">{d.name}</h3>
            <dl className="mt-4 grid gap-4 leading-7">
              <div><dt className="font-bold text-[#0b1736]">What the ERP holds</dt><dd>{d.holds}</dd></div>
              <div><dt className="font-bold text-[#0b1736]">How it reaches the quality record</dt><dd>{d.reaches}</dd></div>
            </dl>
            <p className={`${h.status} mt-5`} data-tone={d.auto ? 'verified' : 'evidence_uploaded'}>{d.auto ? 'Count available from the ERP' : 'Added by the department'}</p>
          </Panel>
        ))}
        <p className="mt-6 border-t border-slate-300 pt-4 leading-7">Counts refresh when someone on the team asks for them. Everything else is added by its owner, so a person stays responsible for every file.</p>
      </div>
    </div>
  );
}
