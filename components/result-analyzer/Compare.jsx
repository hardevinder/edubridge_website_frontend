import { useState } from 'react';
import demo from '../../data/resultAnalyzerDemo.json';
import s from '../../styles/ResultAnalyzer.module.css';
import { useTip } from './parts';

// Pre-Board I against Pre-Board II for the same fictional students.
// c = [matched, average before, after, change, pass % before, after, improved, declined, unchanged, different subject sets].
const SCOPES = [['all', 'All classes'], ['IX', 'Class IX'], ['X', 'Class X'], ['XI', 'Class XI'], ['XII', 'Class XII']];
const MEASURES = [['Average marks', 1, 2, 45, 85, [50, 60, 70, 80]], ['Pass percentage', 4, 5, 80, 101, [80, 90, 100]]];
const LIMIT = 12;
const signed = (n) => `${n > 0 ? '+' : ''}${n}`;
const gap = (a, b) => Math.round((b - a) * 100) / 100;

export default function Compare() {
  const [scope, setScope] = useState('all');
  const [m, setM] = useState(0);
  const [all, setAll] = useState(false);
  const tip = useTip();
  const { c, cs, o } = demo.scopes[scope];
  const [label, a, b, min, max, ticks] = MEASURES[m];
  const at = (v) => `${((v - min) / (max - min)) * 100}%`;
  const rows = Object.entries(cs).map(([i, r]) => ({ name: demo.subjects[i], n: r[0], before: r[a], after: r[b], change: m === 0 ? r[3] : gap(r[a], r[b]) })).sort((x, y) => y.change - x.change || y.after - x.after);
  const moved = [['Improved', c[6]], ['No change', c[8]], ['Lower marks', c[7]]];

  return (
    <div className={s.board} ref={tip.box}>
      <div className={s.boardTop}>
        <div className={s.seg} role="group" aria-label="Class">{SCOPES.map(([k, l]) => <button key={k} type="button" aria-pressed={scope === k} onClick={() => setScope(k)}>{l}</button>)}</div>
        <span className={s.badge}>Fictional demo data</span>
      </div>
      <dl className={s.deltas} aria-live="polite">
        <div><dt>Students compared</dt><dd>{c[0]}</dd><small>with a result in both examinations</small></div>
        <div><dt>Average performance</dt><dd>{c[2]}%</dd><small>was {c[1]}%, {signed(c[3])} points</small></div>
        <div><dt>Pass percentage</dt><dd>{c[5]}%</dd><small>was {c[4]}%, {signed(gap(c[4], c[5]))} points</small></div>
        <div><dt>Need academic support</dt><dd>{o[1][6]}</dd><small>was {o[0][6]}, counting all students</small></div>
      </dl>

      <div className={s.compareGrid}>
        <section className={s.panel} aria-label="Subject-wise improvement">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><h3>Subject-wise improvement</h3><p>{label}, largest change first</p></div>
            <div className={s.seg} role="group" aria-label="Measure">{MEASURES.map(([l], i) => <button key={l} type="button" aria-pressed={m === i} onClick={() => setM(i)}>{l}</button>)}</div>
          </div>
          <p className={s.legend}><span data-exam="0">Pre-Board I</span><span data-exam="1">Pre-Board II</span></p>
          <ul className={s.dots}>
            {rows.slice(0, all ? undefined : LIMIT).map((r) => (
              <li key={r.name} tabIndex={0} aria-label={`${r.name}: ${r.before}% to ${r.after}%, ${signed(r.change)} points`} {...tip.mark(r.name, [[`${r.before}%`, 'Pre-Board I'], [`${r.after}%`, 'Pre-Board II'], [r.n, 'students compared']])}>
                <span>{r.name}</span>
                <i>{ticks.map((t) => <u key={t} style={{ left: at(t) }} />)}<s style={{ left: at(Math.min(r.before, r.after)), width: `calc(${at(Math.max(r.before, r.after))} - ${at(Math.min(r.before, r.after))})` }} /><em data-exam="0" style={{ left: at(r.before) }} /><em data-exam="1" style={{ left: at(r.after) }} /></i>
                <b>{signed(r.change)}</b>
              </li>
            ))}
          </ul>
          <p className={s.axis} aria-hidden="true"><span /><i>{ticks.map((t) => <u key={t} style={{ left: at(t) }}>{t}%</u>)}</i><b>points</b></p>
          {rows.length > LIMIT && <button type="button" className={s.more} aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer subjects' : `Show all ${rows.length} subjects`}</button>}
        </section>

        <section className={s.panel} aria-label="Students who improved">
          <h3>How students moved</h3><p>Overall percentage, {c[0]} students</p>
          <div className={s.stack}>{moved.map(([l, n], i) => n > 0 && <i key={l} data-part={i} style={{ flexGrow: n }} />)}</div>
          <ul className={s.moved}>{moved.map(([l, n], i) => <li key={l}><i data-part={i} /><span>{l}</span><b>{n}</b></li>)}</ul>
          <p className={s.care}><b>Read this with care.</b> {c[9]} students were assessed in a different set of subjects the second time, so their overall change is only indicative. The product shows this note itself.</p>
        </section>
      </div>
      {tip.node}
    </div>
  );
}
