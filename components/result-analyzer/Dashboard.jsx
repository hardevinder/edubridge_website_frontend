import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, LifeBuoy, RotateCcw } from 'lucide-react';
import demo from '../../data/resultAnalyzerDemo.json';
import s from '../../styles/ResultAnalyzer.module.css';
import { useTip } from './parts';

// Every figure is read from the fictional demo school's published analysis; nothing is estimated here.
// scope: o = [registered, with result, pass %, average, highest, lowest, need support, near pass] for each examination.
// subject row: [assessed, pass %, average, highest, lowest, need support, ...students in each grade].
const EXAMS = ['Pre-Board I', 'Pre-Board II'];
const CLASSES = ['IX', 'X', 'XI', 'XII'];
const MEASURES = [['Average', 2, '%'], ['Pass rate', 1, '%'], ['Need support', 5, '']];
const LIMIT = 12;
const signed = (n) => `${n > 0 ? '+' : ''}${n}`;

function Select({ label, value, onChange, children }) {
  return <label className={s.select}><span>{label}</span><select value={value} onChange={(e) => onChange(e.target.value)}>{children}</select></label>;
}

export default function Dashboard() {
  const [exam, setExam] = useState(1);
  const [cls, setCls] = useState('all');
  const [sec, setSec] = useState('');
  const [subject, setSubject] = useState('');
  const [measure, setMeasure] = useState(0);
  const [all, setAll] = useState(false);
  const tip = useTip();

  const d = demo.scopes[cls === 'all' ? 'all' : `${cls}${sec && `-${sec}`}`];
  const chosen = subject !== '' && d.s[subject] ? subject : '';
  const [label, col, unit] = MEASURES[measure];
  const row = chosen !== '' ? d.s[chosen][exam] : null;
  const o = d.o[exam];
  const kpi = row
    ? { students: row[0], studentsLabel: 'Students assessed', pass: row[1], mean: row[2], high: row[3], support: row[5] }
    : { students: o[0], studentsLabel: 'Total students', pass: o[2], mean: o[3], high: o[4], support: o[6] };
  const grades = row ? row.slice(6) : d.g[exam];
  const graded = grades.reduce((a, b) => a + b, 0);
  const top = Math.max(...grades, 1);
  const bars = Object.entries(d.s).map(([i, x]) => ({ i, name: demo.subjects[i], v: x[exam][col], n: x[exam][0] })).sort((a, b) => b.v - a.v || a.name.localeCompare(b.name));
  const scale = unit ? 100 : Math.max(...bars.map((b) => b.v), 1);
  const [matched, before, after, change] = chosen !== '' ? d.cs[chosen] : d.c;
  const where = `${chosen !== '' ? `${demo.subjects[chosen]}, ` : ''}${cls === 'all' ? 'all classes' : `Class ${cls}${sec && `-${sec}`}`}`;
  const pickClass = (v) => { setCls(v); setSec(''); };
  const filtered = cls !== 'all' || chosen !== '' || exam !== 1;

  return (
    <div className={s.board} ref={tip.box}>
      <div className={s.boardTop}>
        <div><p className="font-black text-[#0b1f3f]">Maple Ridge Senior Secondary School</p><p className="text-sm text-slate-600">Session 2026-27</p></div>
        <span className={s.badge}>Fictional demo data</span>
      </div>

      <div className={s.filters} role="group" aria-label="Dashboard filters">
        <Select label="Examination" value={exam} onChange={(v) => setExam(Number(v))}>{EXAMS.map((e, i) => <option key={e} value={i}>{e}</option>)}</Select>
        <Select label="Class" value={cls} onChange={pickClass}><option value="all">All classes</option>{CLASSES.map((c) => <option key={c} value={c}>Class {c}</option>)}</Select>
        <label className={s.select}><span>Section</span><select value={sec} disabled={cls === 'all'} onChange={(e) => setSec(e.target.value)}><option value="">{cls === 'all' ? 'Choose a class first' : 'All sections'}</option>{['A', 'B', 'C'].map((x) => <option key={x}>{x}</option>)}</select></label>
        <Select label="Subject" value={chosen} onChange={setSubject}><option value="">All subjects</option>{Object.keys(d.s).map((i) => <option key={i} value={i}>{demo.subjects[i]}</option>)}</Select>
        <button type="button" className={s.reset} disabled={!filtered} onClick={() => { setExam(1); pickClass('all'); setSubject(''); }}><RotateCcw size={15} aria-hidden="true" /> Reset</button>
      </div>

      <p className="sr-only" role="status">{`${EXAMS[exam]}, ${where}: ${kpi.students} students, pass rate ${kpi.pass}%, average ${kpi.mean}%, highest ${kpi.high}%, ${kpi.support} need support.`}</p>
      <dl className={s.kpis}>
        {[[kpi.studentsLabel, kpi.students], ['Pass percentage', `${kpi.pass}%`], ['Average performance', `${kpi.mean}%`], ['Highest performance', `${kpi.high}%`], ['Need academic support', kpi.support]].map(([l, v], i) => (
          <div key={i} className={i === 4 ? s.kpiSupport : undefined}><dt>{i === 4 && <LifeBuoy size={14} aria-hidden="true" />}{l}</dt><dd>{v}</dd></div>
        ))}
      </dl>

      <div className={s.boardGrid}>
        <section className={s.panel} aria-label="Subject-wise performance">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><h3>Subject-wise performance</h3><p>Select a subject to filter the dashboard.</p></div>
            <div className={s.seg} role="group" aria-label="Measure">{MEASURES.map(([l], i) => <button key={l} type="button" aria-pressed={measure === i} onClick={() => setMeasure(i)}>{l}</button>)}</div>
          </div>
          <ul className={s.bars}>
            {bars.filter((b, i) => all || i < LIMIT || b.i === chosen).map((b) => (
              <li key={b.i}>
                <button type="button" aria-pressed={chosen === b.i} data-dim={chosen !== '' && chosen !== b.i} onClick={() => setSubject(chosen === b.i ? '' : b.i)} aria-label={`${b.name}: ${label.toLowerCase()} ${b.v}${unit}, ${b.n} students`} {...tip.mark(b.name, [[`${b.v}${unit}`, label.toLowerCase()], [b.n, 'students assessed']])}>
                  <span>{b.name}</span><i><em style={{ width: `${(b.v / scale) * 100}%` }} /></i><b>{b.v}{unit}</b>
                </button>
              </li>
            ))}
          </ul>
          {bars.length > LIMIT && <button type="button" className={s.more} aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer subjects' : `Show all ${bars.length} subjects`}</button>}
        </section>

        <div className="grid content-start gap-4">
          <section className={s.panel} aria-label="Grade distribution">
            <h3>Grade distribution</h3><p>Students in each grade, {where}</p>
            <ul className={s.cols}>
              {grades.map((n, i) => (
                <li key={demo.grades[i]} tabIndex={0} aria-label={`Grade ${demo.grades[i]}: ${n} of ${graded} students`} {...tip.mark(`Grade ${demo.grades[i]}`, [[n, 'students'], [`${graded ? ((n / graded) * 100).toFixed(1) : 0}%`, 'of students graded']])}>
                  <b>{n}</b><i style={{ height: `${(n / top) * 100}%` }} /><span>{demo.grades[i]}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={s.panel} aria-label="Examination comparison">
            <div className="flex items-start justify-between gap-3">
              <div><h3>Since the last examination</h3><p>{matched} students compared, {where}</p></div>
              <span className={change >= 0 ? s.up : s.down}>{change >= 0 ? <ArrowUpRight size={16} aria-hidden="true" /> : <ArrowDownRight size={16} aria-hidden="true" />}{signed(change)} points</span>
            </div>
            <div className={s.pair}>
              {[[EXAMS[0], before], [EXAMS[1], after]].map(([e, v], i) => <div key={e} {...tip.mark(e, [[`${v}%`, 'average']])}><span>{e}</span><i><em data-exam={i} style={{ width: `${v}%` }} /></i><b>{v}%</b></div>)}
            </div>
          </section>
        </div>
      </div>
      {tip.node}
    </div>
  );
}
