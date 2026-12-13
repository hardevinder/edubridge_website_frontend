import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, BookOpen, FileText, GraduationCap, Minus, Search, UserRound, X } from 'lucide-react';
import { BANDS, EXAMS, STUDENTS, SUBJECTS, avg, bandOf, fmt, overall, subjectAvg } from './data';

const VIEWS = [
  ['class', 'Class & students', GraduationCap],
  ['subject', 'Subject-wise', BookOpen],
  ['teacher', 'Teacher-wise', UserRound],
];

function Delta({ v }) {
  if (Math.abs(v) < 0.5) return <span className="inline-flex items-center gap-0.5 font-black text-slate-500"><Minus size={12} /> 0</span>;
  const up = v > 0;
  return <span className={`inline-flex items-center gap-0.5 whitespace-nowrap font-black tabular-nums ${up ? 'text-emerald-600' : 'text-red-600'}`}>{up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{up ? '+' : ''}{fmt(v)} pp</span>;
}

function StudentReport({ s, from, to, onClose }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [s]);
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="rounded-3xl border border-indigo-200 bg-white p-5 shadow-2xl md:p-6" role="region" aria-label={`Student performance report for ${s.name}`}>
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-black text-indigo-800">{s.name.split(' ').map((w) => w[0]).join('')}</span>
        <div className="min-w-0"><b className="block text-lg font-black text-slate-950">{s.name}</b><small className="font-semibold text-slate-500">Class 10-A · Roll {s.roll} · Student Performance Report</small></div>
        <button type="button" onClick={onClose} className="ml-auto rounded-full p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Close student report"><X size={18} /></button>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {SUBJECTS.map((sub, i) => (
          <div key={sub.id} className="rounded-2xl bg-slate-50 p-3">
            <div className="flex items-center justify-between text-sm"><b className="text-slate-900">{sub.name}</b><Delta v={s.m[to][i] - s.m[from][i]} /></div>
            <div className="mt-2 grid gap-1">
              {EXAMS.map((ex) => (
                <div key={ex} className="grid grid-cols-[78px_1fr_30px] items-center gap-2 text-[11px] font-bold text-slate-600">
                  <span>{ex}</span>
                  <span className="h-2 overflow-hidden rounded-full bg-white"><span className="block h-full rounded-full" style={{ width: `${s.m[ex][i]}%`, background: BANDS[bandOf(s.m[ex][i])].color }} /></span>
                  <b className="text-right tabular-nums text-slate-900">{s.m[ex][i]}</b>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500"><FileText size={14} /> In the ERP this prints as an A4 landscape PDF, one page per student, for the whole class at once.</p>
    </motion.div>
  );
}

function Sel({ value, onChange, label, other }) {
  return (
    <label className="flex items-center gap-2 text-xs font-bold text-slate-600">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-black text-slate-900 focus:border-indigo-500 focus:outline-none">
        {EXAMS.filter((x) => x !== other).map((x) => <option key={x}>{x}</option>)}
      </select>
    </label>
  );
}

export default function ResultAnalyzer() {
  const [view, setView] = useState('class');
  const [from, setFrom] = useState('PT-1');
  const [to, setTo] = useState('Half-Yearly');
  const [band, setBand] = useState(null);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('change');
  const [open, setOpen] = useState(null);

  const rows = useMemo(() => STUDENTS.map((s) => ({ s, a: overall(s, from), b: overall(s, to), d: overall(s, to) - overall(s, from) })), [from, to]);
  const improved = rows.filter((r) => r.d >= 0.5).length;
  const declined = rows.filter((r) => r.d <= -0.5).length;
  const list = rows
    .filter((r) => band === null || bandOf(r.b) === band)
    .filter((r) => r.s.name.toLowerCase().includes(q.toLowerCase()) || String(r.s.roll) === q.trim())
    .sort((x, y) => (sort === 'change' ? x.d - y.d : sort === 'score' ? y.b - x.b : x.s.roll - y.s.roll));

  const subjectRows = SUBJECTS.map((sub, i) => {
    const vals = EXAMS.map((ex) => subjectAvg(i, ex));
    const up = STUDENTS.filter((s) => s.m[to][i] - s.m[from][i] >= 0.5).length;
    const down = STUDENTS.filter((s) => s.m[to][i] - s.m[from][i] <= -0.5).length;
    return { ...sub, i, vals, d: subjectAvg(i, to) - subjectAvg(i, from), up, down, low: STUDENTS.filter((s) => s.m[to][i] < 40).length };
  });

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-4 md:p-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1.5 overflow-x-auto" role="tablist" aria-label="Analysis view">
          {VIEWS.map(([id, label, Icon]) => (
            <button key={id} type="button" role="tab" aria-selected={view === id} onClick={() => setView(id)} className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-black transition ${view === id ? 'bg-indigo-700 text-white shadow-lg shadow-indigo-700/20' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-indigo-300'}`}><Icon size={15} /> {label}</button>
          ))}
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Sel label="Compare" value={from} onChange={setFrom} other={to} />
          <Sel label="with" value={to} onChange={setTo} other={from} />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[['Class average', `${fmt(avg(rows.map((r) => r.b)))}%`], ['Change', <Delta key="d" v={avg(rows.map((r) => r.d))} />], ['Students improved', <span key="i" className="text-emerald-600">{improved}</span>], ['Students declined', <span key="x" className="text-red-600">{declined}</span>]].map(([l, v]) => (
          <div key={l} className="rounded-2xl bg-white p-3 ring-1 ring-slate-200"><small className="block text-[11px] font-bold text-slate-500">{l} · {to}</small><b className="text-xl font-black tabular-nums text-slate-950">{v}</b></div>
        ))}
      </div>

      {view === 'class' && (
        <div className="mt-4 grid gap-4 lg:grid-cols-[260px_1fr]">
          <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
            <p className="text-xs font-black text-slate-900">Performance distribution · {to}</p>
            <p className="text-[11px] text-slate-500">Tap a band to filter the list</p>
            <div className="mt-3 grid gap-1.5">
              {BANDS.map((b, i) => {
                const n = rows.filter((r) => bandOf(r.b) === i).length;
                return (
                  <button key={b.label} type="button" onClick={() => setBand(band === i ? null : i)} aria-pressed={band === i} className={`grid grid-cols-[66px_1fr_20px] items-center gap-2 rounded-lg px-1.5 py-1 text-[11px] font-bold text-slate-600 transition ${band === i ? 'bg-indigo-50 ring-1 ring-indigo-300' : 'hover:bg-slate-50'}`}>
                    <span className="text-left">{b.label}</span>
                    <span className="h-2.5 overflow-hidden rounded-full bg-slate-100"><span className="block h-full rounded-full transition-all" style={{ width: `${(n / rows.length) * 100}%`, background: b.color }} /></span>
                    <b className="text-right tabular-nums text-slate-900">{n}</b>
                  </button>
                );
              })}
            </div>
            {band !== null && <button type="button" onClick={() => setBand(null)} className="mt-3 text-xs font-bold text-indigo-700 hover:underline">Show all students</button>}
          </div>
          <div className="min-w-0 rounded-2xl bg-white ring-1 ring-slate-200">
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 p-3">
              <label className="flex min-w-0 basis-full items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-sm sm:basis-auto sm:flex-1"><Search size={14} className="text-slate-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search student or roll number" aria-label="Search student or roll number" className="w-full min-w-0 bg-transparent font-semibold outline-none" /></label>
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-600">Sort
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-black">
                  <option value="change">Biggest drop first</option><option value="score">Highest score</option><option value="roll">Roll number</option>
                </select>
              </label>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-[11px] uppercase tracking-wider text-slate-500"><tr><th scope="col" className="hidden px-3 py-2 sm:table-cell">Roll</th><th scope="col" className="px-3 py-2">Student</th><th scope="col" className="hidden px-3 py-2 text-right sm:table-cell">{from}</th><th scope="col" className="px-3 py-2 text-right">{to}</th><th scope="col" className="px-3 py-2 text-right">Change</th></tr></thead>
                <tbody>
                  {list.map((r) => (
                    <tr key={r.s.roll} className="border-t border-slate-100 hover:bg-indigo-50/50">
                      <td className="hidden px-3 py-2 tabular-nums text-slate-500 sm:table-cell">{r.s.roll}</td>
                      <td className="px-3 py-2"><button type="button" onClick={() => setOpen(r.s)} className="inline-flex items-center gap-2 text-left font-black text-slate-900 hover:text-indigo-700"><i className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: BANDS[bandOf(r.b)].color }} />{r.s.name}</button></td>
                      <td className="hidden px-3 py-2 text-right tabular-nums text-slate-600 sm:table-cell">{fmt(r.a)}</td>
                      <td className="px-3 py-2 text-right font-black tabular-nums text-slate-900">{fmt(r.b)}</td>
                      <td className="px-3 py-2 text-right"><Delta v={r.d} /></td>
                    </tr>
                  ))}
                  {!list.length && <tr><td colSpan={5} className="px-3 py-6 text-center text-slate-500">No students match.</td></tr>}
                </tbody>
              </table>
            </div>
            <p className="border-t border-slate-100 px-3 py-2 text-[11px] font-semibold text-slate-500">Click a student to open their report.</p>
          </div>
        </div>
      )}

      {view === 'subject' && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {subjectRows.map((r) => (
            <div key={r.id} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
              <div className="flex items-center gap-2"><b className="font-black text-slate-950">{r.name}</b><span className="ml-auto text-sm"><Delta v={r.d} /></span></div>
              <div className="mt-3 flex h-24 items-end gap-4">
                {r.vals.map((v, k) => (
                  <div key={EXAMS[k]} className="flex flex-1 flex-col items-center gap-1">
                    <b className="text-[11px] tabular-nums">{Math.round(v)}</b>
                    <span className={`w-full rounded-t-lg ${EXAMS[k] === to ? 'bg-indigo-600' : EXAMS[k] === from ? 'bg-indigo-300' : 'bg-slate-200'}`} style={{ height: `${v * 0.7}px` }} />
                    <small className="text-[10px] font-bold text-slate-500">{EXAMS[k]}</small>
                  </div>
                ))}
              </div>
              <p className="mt-3 flex flex-wrap gap-3 text-xs font-bold text-slate-600"><span className="text-emerald-600">{r.up} improved</span><span className="text-red-600">{r.down} declined</span><span>{r.low} below 40%</span></p>
            </div>
          ))}
        </div>
      )}

      {view === 'teacher' && (
        <div className="mt-4 overflow-x-auto rounded-2xl bg-white ring-1 ring-slate-200">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="text-left text-[11px] uppercase tracking-wider text-slate-500"><tr><th scope="col" className="px-4 py-3">Teacher</th><th scope="col" className="px-4 py-3">Subject · class</th><th scope="col" className="px-4 py-3 text-right">Class average ({to})</th><th scope="col" className="px-4 py-3 text-right">Change</th><th scope="col" className="px-4 py-3 text-right">Improved / declined</th></tr></thead>
            <tbody>
              {subjectRows.map((r) => (
                <tr key={r.id} className="border-t border-slate-100">
                  <th scope="row" className="px-4 py-3 text-left font-black text-slate-950">{r.teacher}</th>
                  <td className="px-4 py-3 text-slate-600">{r.name} · 10-A</td>
                  <td className="px-4 py-3 text-right font-black tabular-nums">{fmt(r.vals[EXAMS.indexOf(to)])}%</td>
                  <td className="px-4 py-3 text-right"><Delta v={r.d} /></td>
                  <td className="px-4 py-3 text-right font-bold"><span className="text-emerald-600">{r.up}</span> / <span className="text-red-600">{r.down}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="border-t border-slate-100 px-4 py-2.5 text-[11px] font-semibold text-slate-500">In the ERP each teacher sees every class and subject they teach. Teaching results also feed the Teacher Performance dashboard.</p>
        </div>
      )}

      <AnimatePresence>
        {open && <div className="mt-4"><StudentReport s={open} from={from} to={to} onClose={() => setOpen(null)} /></div>}
      </AnimatePresence>
    </div>
  );
}
