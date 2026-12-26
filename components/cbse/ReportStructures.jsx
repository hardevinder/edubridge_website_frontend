import { useState } from 'react';
import { structures } from '../../data/cbseErp';
import { Panel, Tabs } from '../school-system/ui';
import s from '../../styles/CbseErp.module.css';

// Blank report card forms by class group. The cells stay empty: this shows structure, not results.
export default function ReportStructures() {
  const [cur, setCur] = useState('secondary');
  return (
    <div className="min-w-0">
      <Tabs items={structures} value={cur} onChange={setCur} label="Class group" idBase="card" className={s.levels} itemClass={s.level} onClass={s.levelOn} />
      {structures.map((x) => (
        <Panel key={x.id} id={x.id} idBase="card" value={cur}>
          <div className={s.form}>
            <div className={s.repHead} aria-hidden="true"><i /><span><i className={s.line} style={{ width: '58%' }} /><i className={s.line} style={{ width: '36%' }} /></span></div>
            <table>
              <caption className="sr-only">Blank example of a report card layout, {x.label}</caption>
              <thead><tr><th scope="col">{x.id === 'pre' ? 'Skill' : 'Subject'}</th>{x.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
              <tbody>{x.rows.map((r) => <tr key={r}><th scope="row">{r}</th>{x.cols.map((c) => <td key={c}><span className="sr-only">blank</span></td>)}</tr>)}</tbody>
            </table>
            <p className={s.sign} aria-hidden="true"><span>Class teacher</span><span>Principal</span></p>
          </div>
          <p className="mt-4 leading-7">{x.text}</p>
        </Panel>
      ))}
      <p className="mt-2 text-sm leading-6 text-slate-600">Blank example layouts. Your school sets its own components, maximum marks and grades to match the scheme it follows.</p>
    </div>
  );
}
