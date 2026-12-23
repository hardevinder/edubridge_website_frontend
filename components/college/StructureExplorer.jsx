import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

// The ERP's college academic core: Department → Program → Batch → Semester → Subject/Paper → Faculty. Sample data.
const data = [
  {
    name: 'Computer Science', programs: [
      { code: 'BCA', name: 'Bachelor of Computer Applications', level: 'Undergraduate', sems: 6, batches: [
        { name: '2025–28', sem: 3, papers: [
          { code: 'BCA-301', name: 'Data Structures', type: 'Theory', cr: 4, m: '40 + 60', fac: [['Dr. Mehta', 'Sec A · primary'], ['Ms. Arora', 'Sec B']] },
          { code: 'BCA-302', name: 'Database Management Systems', type: 'Theory', cr: 4, m: '40 + 60', fac: [['Mr. Bansal', 'Sec A, B · primary']] },
          { code: 'BCA-303L', name: 'DBMS Lab', type: 'Practical', cr: 2, m: '20 + 30 practical', fac: [['Mr. Bansal', 'Sec A, B']] },
          { code: 'BCA-304', name: 'Operating Systems', type: 'Theory', cr: 4, m: '40 + 60', fac: [['Dr. Kaur', 'Sec A, B · primary']] },
        ] },
        { name: '2024–27', sem: 5, papers: [
          { code: 'BCA-501', name: 'Web Technologies', type: 'Theory', cr: 4, m: '40 + 60', fac: [['Ms. Arora', 'Sec A · primary']] },
          { code: 'BCA-502P', name: 'Minor Project', type: 'Project', cr: 4, m: '50 + 50', fac: [['Dr. Mehta', 'Guide']] },
        ] },
      ] },
      { code: 'MCA', name: 'Master of Computer Applications', level: 'Postgraduate', sems: 4, batches: [
        { name: '2026–28', sem: 1, papers: [
          { code: 'MCA-101', name: 'Advanced Java', type: 'Theory', cr: 4, m: '40 + 60', fac: [['Dr. Kaur', 'primary']] },
          { code: 'MCA-102', name: 'Discrete Mathematics', type: 'Theory', cr: 3, m: '40 + 60', fac: [['Mr. Gill', 'primary']] },
        ] },
      ] },
    ],
  },
  {
    name: 'Commerce', programs: [
      { code: 'B.Com', name: 'Bachelor of Commerce', level: 'Undergraduate', sems: 6, batches: [
        { name: '2024–27', sem: 5, papers: [
          { code: 'BC-501', name: 'Income Tax Law', type: 'Theory', cr: 4, m: '40 + 60', fac: [['Ms. Sood', 'Sec A, B · primary']] },
          { code: 'BC-502', name: 'Cost Accounting', type: 'Theory', cr: 4, m: '40 + 60', fac: [['Mr. Verma', 'primary']] },
        ] },
      ] },
      { code: 'M.Com', name: 'Master of Commerce', level: 'Postgraduate', sems: 4, batches: [
        { name: '2025–27', sem: 3, papers: [
          { code: 'MC-301', name: 'Financial Management', type: 'Theory', cr: 4, m: '40 + 60', fac: [['Dr. Jain', 'primary']] },
        ] },
      ] },
    ],
  },
  {
    name: 'Management', programs: [
      { code: 'BBA', name: 'Bachelor of Business Administration', level: 'Undergraduate', sems: 6, batches: [
        { name: '2026–29', sem: 1, papers: [
          { code: 'BBA-101', name: 'Principles of Management', type: 'Theory', cr: 4, m: '40 + 60', fac: [['Dr. Rao', 'primary']] },
          { code: 'BBA-102', name: 'Business Communication', type: 'Theory', cr: 3, m: '40 + 60', fac: [['Ms. Dutt', 'primary']] },
        ] },
      ] },
    ],
  },
];

function Col({ title, children }) {
  return (
    <div className="min-w-0">
      <p className="mb-2 text-[11px] font-black uppercase tracking-[.14em] text-indigo-700">{title}</p>
      <div className="grid grid-cols-1 gap-1.5">{children}</div>
    </div>
  );
}

function Item({ on, onClick, main, sub }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left transition ${on ? 'bg-indigo-700 text-white shadow-lg shadow-indigo-700/20' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-indigo-300'}`}>
      <span className="min-w-0"><b className="block truncate text-sm font-black">{main}</b>{sub && <small className={`block truncate text-[11px] font-semibold ${on ? 'text-indigo-100' : 'text-slate-500'}`}>{sub}</small>}</span>
      <ChevronRight size={15} className={`ml-auto shrink-0 ${on ? 'text-white' : 'text-slate-300'}`} />
    </button>
  );
}

export default function StructureExplorer() {
  const [d, setD] = useState(0);
  const [p, setP] = useState(0);
  const [b, setB] = useState(0);
  const [s, setS] = useState(0);
  const dep = data[d];
  const prog = dep.programs[p] || dep.programs[0];
  const batch = prog.batches[b] || prog.batches[0];
  const paper = batch.papers[s] || batch.papers[0];

  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 md:p-6">
      <p className="mb-5 flex flex-wrap items-center gap-1.5 text-sm font-bold text-slate-600">
        {[dep.name, prog.code, `Batch ${batch.name}`, `Semester ${batch.sem}`, paper.code].map((x, i) => (
          <span key={x} className="inline-flex items-center gap-1.5">{i > 0 && <ChevronRight size={14} className="text-slate-600" />}<span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-slate-200">{x}</span></span>
        ))}
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.25fr)]">
        <Col title="Department">{data.map((x, i) => <Item key={x.name} on={i === d} onClick={() => { setD(i); setP(0); setB(0); setS(0); }} main={x.name} sub={`${x.programs.length} programs`} />)}</Col>
        <Col title="Program">{dep.programs.map((x, i) => <Item key={x.code} on={i === p} onClick={() => { setP(i); setB(0); setS(0); }} main={x.code} sub={`${x.level} · ${x.sems} semesters`} />)}</Col>
        <Col title="Batch · semester">{prog.batches.map((x, i) => <Item key={x.name} on={i === b} onClick={() => { setB(i); setS(0); }} main={`Batch ${x.name}`} sub={`Now in semester ${x.sem}`} />)}</Col>
        <Col title="Subject / paper">{batch.papers.map((x, i) => <Item key={x.code} on={i === s} onClick={() => setS(i)} main={x.name} sub={`${x.code} · ${x.cr} credits`} />)}</Col>
        <Col title="Paper details">
          <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
            <b className="block font-black text-slate-950">{paper.name}</b>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div><dt className="font-bold text-slate-500">Type</dt><dd className="font-black text-slate-900">{paper.type}</dd></div>
              <div><dt className="font-bold text-slate-500">Credits</dt><dd className="font-black text-slate-900">{paper.cr}</dd></div>
              <div className="col-span-2"><dt className="font-bold text-slate-500">Marks (internal + external)</dt><dd className="font-black text-slate-900">{paper.m}</dd></div>
            </dl>
            <p className="mt-4 text-[11px] font-black uppercase tracking-[.12em] text-indigo-700">Faculty</p>
            <ul className="mt-1.5 grid gap-1">
              {paper.fac.map(([n, r]) => <li key={n} className="text-xs"><b className="text-slate-900">{n}</b> <span className="text-slate-500">· {r}</span></li>)}
            </ul>
          </div>
        </Col>
      </div>
    </div>
  );
}
