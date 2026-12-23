import { useState } from 'react';
import { Check, RefreshCw, RotateCcw } from 'lucide-react';
import { demoActivities, demoMetrics, statusLabel } from '../../data/accreditation';
import { Panel, Sample, Tabs } from '../school-system/ui';
import s from '../../styles/SchoolSystem.module.css';
import h from '../../styles/HigherEd.module.css';

const Status = ({ value }) => <span className={h.status} data-tone={value}>{statusLabel[value]}</span>;
const tabs = [{ id: 'overview', name: 'Readiness' }, { id: 'metrics', name: 'Criteria and metrics' }, { id: 'iqac', name: 'IQAC activities' }];

// A working model of the ERP's NAAC / IQAC screen. It follows the ERP's rules: evidence is verified first, then the
// metric; a returned file sends the metric back for revision; readiness = verified metrics / all metrics.
export default function AccreditationWorkspace({ start = 'metrics' }) {
  const [tab, setTab] = useState(start);
  const [metrics, setMetrics] = useState(demoMetrics);
  const [acts, setActs] = useState(demoActivities);
  const change = (id, patch) => setMetrics((all) => all.map((m) => (m.id === id ? { ...m, ...patch(m) } : m)));

  const review = (id, i, result) => change(id, (m) => {
    const evidence = m.evidence.map((e, n) => (n === i ? { ...e, s: result } : e));
    return { evidence, status: result === 'rejected' ? 'needs_revision' : evidence.every((e) => e.s === 'verified') ? 'under_verification' : m.status };
  });
  const refresh = (id) => change(id, (m) => ({ value: m.count, status: m.status === 'pending' ? 'in_progress' : m.status }));

  const done = metrics.filter((m) => m.status === 'verified').length;
  const pct = Math.round((done / metrics.length) * 100);
  const waiting = metrics.flatMap((m) => m.evidence).filter((e) => e.s === 'submitted').length;
  const areas = [...new Set(metrics.map((m) => m.area))].map((a) => {
    const own = metrics.filter((m) => m.area === a);
    return [a, Math.round((own.filter((m) => m.status === 'verified').length / own.length) * 100)];
  });

  return (
    <div className={s.console} role="group" aria-label="Interactive preview of the NAAC and IQAC workspace, with sample data">
      <div className={s.consoleBar}><b>NAAC / IQAC workspace</b><Sample /><span className="ml-auto hidden text-sm text-slate-600 sm:block">Cycle 2, 2022 to 2027</span></div>
      <div className="p-3 sm:p-5">
        <Tabs items={tabs} value={tab} onChange={setTab} label="Workspace views" idBase="acc" className="flex gap-1 overflow-x-auto" />
        <Panel id="overview" idBase="acc" value={tab} className="mt-4 grid gap-4 lg:grid-cols-[230px_1fr]">
          <div className={`${s.widget} flex flex-col items-center justify-center text-center`}>
            <div className={h.ring} style={{ '--p': `${pct}%` }}><b>{pct}%</b><span>verified</span></div>
            <dl className={h.counts}><div><dt>Metrics</dt><dd>{metrics.length}</dd></div><div><dt>Files to verify</dt><dd>{waiting}</dd></div><div><dt>Overdue</dt><dd>{metrics.filter((m) => m.overdue && m.status !== 'verified').length}</dd></div></dl>
          </div>
          <div className={s.widget}><p className={s.widgetTitle}>Progress by criterion</p><ul className={s.progress}>{areas.map(([a, p]) => <li key={a}><span>{a}</span><b>{p}%</b><i><u style={{ width: `${p}%` }} /></i></li>)}</ul></div>
        </Panel>
        <Panel id="metrics" idBase="acc" value={tab} className="mt-4 grid items-start gap-3 lg:grid-cols-2">
          {metrics.map((m) => (
            <div key={m.id} className={s.widget}>
              <div className="flex flex-wrap items-center gap-2"><Status value={m.status} />{m.overdue && m.status !== 'verified' && <span className={h.status} data-tone="rejected">Overdue</span>}<span className="text-sm text-slate-600">{m.source}</span></div>
              <p className="mt-2 font-bold leading-snug text-[#0b1736]">{m.title}</p>
              <p className="mt-0.5 text-sm text-slate-600">{m.owner}{m.value && <>, current value <b className="text-[#0b1736]">{m.value}</b></>}</p>
              {m.count && m.value !== m.count && <button type="button" onClick={() => refresh(m.id)} className={`${s.act} mt-3 gap-2`} aria-label={`Refresh from ERP: ${m.title}`}><RefreshCw size={14} aria-hidden="true" /> Refresh from ERP</button>}
              {m.count && m.value === m.count && <p className="mt-2 text-sm text-slate-600">{m.detail}.</p>}
              {m.evidence.map((e, i) => (
                <div key={e.t} className={h.file}>
                  <span className="min-w-0 flex-1"><b>{e.t}</b><small>{e.k}</small></span>
                  {e.s === 'submitted' ? (
                    <span className="flex gap-1.5">
                      <button type="button" onClick={() => review(m.id, i, 'verified')} className={s.act} aria-label={`Verify ${e.t}`}>Verify</button>
                      <button type="button" onClick={() => review(m.id, i, 'rejected')} className={h.back} aria-label={`Return ${e.t}`}>Return</button>
                    </span>
                  ) : <Status value={e.s} />}
                </div>
              ))}
              {m.status === 'under_verification' && <button type="button" onClick={() => change(m.id, () => ({ status: 'verified' }))} className={`${s.act} ${s.actOn} mt-3 gap-2`} aria-label={`Verify metric: ${m.title}`}><Check size={15} aria-hidden="true" /> Verify this metric</button>}
            </div>
          ))}
        </Panel>
        <Panel id="iqac" idBase="acc" value={tab} className="mt-4 grid items-start gap-3 sm:grid-cols-2">
          {acts.map((a, i) => (
            <div key={a.t} className={s.widget}>
              <div className="flex items-center justify-between gap-2"><span className="text-sm font-bold text-slate-600">{a.k}</span><Status value={a.s} /></div>
              <p className="mt-2 font-bold text-[#0b1736]">{a.t}</p>
              <p className="mt-0.5 text-sm text-slate-600">{a.d}, {a.o}</p>
              <p className="mt-2 leading-6 text-slate-700">{a.a}</p>
              {a.s !== 'completed' && <button type="button" onClick={() => setActs((all) => all.map((x, n) => (n === i ? { ...x, s: 'completed' } : x)))} className={`${s.act} mt-3`} aria-label={`Mark complete: ${a.t}`}>Mark complete</button>}
            </div>
          ))}
        </Panel>
        <p className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600" aria-live="polite">
          <span>{done} of {metrics.length} metrics verified. {waiting} {waiting === 1 ? 'file' : 'files'} waiting for the coordinator.</span>
          <button type="button" onClick={() => { setMetrics(demoMetrics); setActs(demoActivities); }} className="inline-flex min-h-[36px] items-center gap-1.5 font-bold text-[#1d438f]"><RotateCcw size={14} aria-hidden="true" /> Reset</button>
        </p>
      </div>
    </div>
  );
}
