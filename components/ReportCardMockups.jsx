import { useEffect, useRef, useState } from 'react';
import {
  BookOpen, Brain, CalendarCheck, Eye, HeartPulse, Palette, Ruler, Smile, Sparkles, Trees, Weight,
} from 'lucide-react';

// All names and marks below are made-up sample data for the website.

const A4_W = 794;
const A4_H = 1123;

// Renders an A4-sized page and scales it to the width of its container.
export function ScaledA4({ children, className = '' }) {
  const ref = useRef(null);
  const inner = useRef(null);
  const [size, setSize] = useState({ scale: 0.5, h: A4_H });
  useEffect(() => {
    const el = ref.current;
    const pg = inner.current;
    if (!el || !pg) return undefined;
    const update = () => setSize({ scale: el.clientWidth / A4_W, h: Math.max(A4_H, pg.scrollHeight) });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    ro.observe(pg);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className={`relative w-full ${className}`} style={{ height: size.h * size.scale }}>
      <div ref={inner} className="absolute left-0 top-0 origin-top-left" style={{ width: A4_W, minHeight: A4_H, transform: `scale(${size.scale})` }}>
        {children}
      </div>
    </div>
  );
}

function Crest({ color, size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <path d="M32 4 L56 12 V30 C56 45 45 55 32 60 C19 55 8 45 8 30 V12 Z" fill={color} />
      <path d="M32 14 L46 19 V30 C46 39 40 45 32 49 C24 45 18 39 18 30 V19 Z" fill="#fff" opacity=".9" />
      <path d="M24 34 L32 22 L40 34 Z" fill={color} />
      <rect x="29" y="34" width="6" height="8" fill={color} />
    </svg>
  );
}

function Avatar({ initials, color }) {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-md text-3xl font-black text-white" style={{ background: `linear-gradient(135deg, ${color}, ${color}aa)` }}>
      {initials}
    </div>
  );
}

/* ---------------- Pre-primary (playful) ---------------- */

const ppDomains = [
  { title: 'English Communication, Language & Literacy', color: '#86c06c', icon: BookOpen, rows: [['Oral Assessment', 'I'], ['Recognition of Picture', 'V'], ['Phonics Awareness', 'B'], ['Vocabulary', 'I'], ['Fluency and Interaction', 'B']], overall: 'I' },
  { title: 'Cognitive & Mathematical Development', color: '#6fb6dd', icon: Brain, rows: [['Sorting, Matching & Ordering', 'B'], ['Seriation', 'I'], ['Understanding Quantity', 'B'], ['Recognition', 'I'], ['Mental Ability', 'B']], overall: 'B' },
  { title: 'Social Development & Self Help', color: '#e9be45', icon: Smile, rows: [['Self Feeding', 'V'], ['Follows Classroom Rules', 'I'], ['Takes Care of Belongings', 'B'], ['Cleanliness and Hygiene', 'I'], ['Obedience', 'I']], overall: 'I' },
  { title: 'Understanding of Environment', color: '#a58ad9', icon: Trees, rows: [['Sense of Nature', 'I'], ['Awareness of Surroundings', 'B'], ['Family and Home', 'V'], ['Good Eating Habits', 'I'], ['Identification Activity', 'B']], overall: 'I' },
  { title: 'Creative Development', color: '#ec9a5b', icon: Palette, rows: [['Rhymes, Tunes and Rhythm', 'V'], ['Singing in Tune', 'I'], ['Creativity', 'I'], ['Drawing & Colouring', 'B'], ['Handwork', 'I']], overall: 'I' },
  { title: 'Physical Mobility & Stamina', color: '#5cc38c', icon: Sparkles, rows: [['Physical Mobility & Stamina', 'V'], ['Neuro-Muscular Coordination', 'I']], overall: 'V' },
];

const gradingKey = [['V', 'Outstanding', '#b9a6e8'], ['I', 'Excellent', '#a3b4f0'], ['B', 'Very Good', '#9dd0f2'], ['G', 'Good', '#a8dca0'], ['Y', 'Average', '#f5df84'], ['O', 'Below Average', '#f5b27e'], ['R', 'Needs Improvement', '#f19a9a']];

function DomainTable({ d }) {
  const Icon = d.icon;
  return (
    <div className="overflow-hidden rounded-lg border" style={{ borderColor: d.color }}>
      <div className="flex items-center justify-between px-3 py-1.5 text-[11px] font-black uppercase text-slate-800" style={{ background: `${d.color}66` }}>
        {d.title}<Icon size={16} style={{ color: d.color }} />
      </div>
      <table className="w-full text-[11px]">
        <thead><tr style={{ background: `${d.color}26` }}><th className="px-3 py-1 text-left font-bold text-slate-700">Assessment Component</th><th className="w-20 py-1 font-bold text-slate-700">Grade</th></tr></thead>
        <tbody>
          {d.rows.map(([k, g]) => <tr key={k} className="border-t border-slate-100"><td className="px-3 py-[3px] font-semibold text-slate-700">{k}</td><td className="text-center font-black text-slate-800">{g}</td></tr>)}
          <tr style={{ background: `${d.color}40` }}><td className="px-3 py-1 font-black text-slate-800">Overall Grade</td><td className="text-center font-black text-slate-900">{d.overall}</td></tr>
        </tbody>
      </table>
    </div>
  );
}

export function PrePrimaryCard({ school = 'Your School Name', accent = '#ec4899' }) {
  return (
    <div className="min-h-full w-full bg-[#fffdf8] p-6 font-sans text-slate-800">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Crest color={accent} />
          <div>
            <p className="font-serif text-[26px] font-black leading-7" style={{ color: '#1e3a5f' }}>{school}</p>
            <p className="mt-1 text-[10px] font-semibold text-slate-500">Contact: +91-00000 00000 · Email: info@yourschool.edu</p>
          </div>
        </div>
        <div className="text-right">
          <svg width="110" height="56" viewBox="0 0 110 56" aria-hidden>
            {['#f472b6', '#fb923c', '#facc15', '#4ade80', '#60a5fa'].map((c, i) => <path key={c} d={`M${10 + i * 7} 56 A${45 - i * 7} ${45 - i * 7} 0 0 1 ${100 - i * 7} 56`} fill="none" stroke={c} strokeWidth="7" />)}
          </svg>
          <p className="font-serif text-[15px] italic text-slate-600">Small Steps, Big Futures</p>
        </div>
      </div>
      <div className="mt-2 text-center">
        <span className="inline-block rounded-lg border-2 px-5 py-0.5 text-[18px] font-black" style={{ borderColor: accent, background: `${accent}22`, color: '#1e293b' }}>Report Card</span>
        <p className="mt-1 text-[11px] font-bold text-slate-600">Academic Session 2026-27 | Term-I</p>
      </div>

      <div className="mt-3 grid grid-cols-[1fr_1fr_90px] gap-4 rounded-xl border border-slate-200 bg-white p-3 text-[11.5px]">
        <div className="space-y-1">{[['Student’s Name', 'AANYA SHARMA'], ['Admission No.', '0000'], ['Class', 'NURSERY'], ['Date of Birth', '12-04-2023']].map(([k, v]) => <p key={k}><b className="inline-block w-28 text-slate-600">{k}</b>: <b>{v}</b></p>)}</div>
        <div className="space-y-1">{[['Father’s Name', 'VIKRAM SHARMA'], ['Mother’s Name', 'NEHA SHARMA'], ['Class Teacher', 'RITU VERMA'], ['Section / Roll', 'A / 07']].map(([k, v]) => <p key={k}><b className="inline-block w-28 text-slate-600">{k}</b>: <b>{v}</b></p>)}</div>
        <div className="h-[92px]"><Avatar initials="AS" color={accent} /></div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="overflow-hidden rounded-lg border" style={{ borderColor: accent }}>
          <div className="px-3 py-1.5 text-[11px] font-black uppercase" style={{ background: `${accent}55` }}>Academic (Pen Paper)</div>
          <table className="w-full text-[11px]">
            <thead><tr style={{ background: `${accent}22` }}><th className="px-3 py-1 text-left">Subject</th><th>Marks (100)</th><th>Grade</th></tr></thead>
            <tbody>
              {[['Mathematics', 92, 'V'], ['Hindi', 84, 'I'], ['English', 88, 'I']].map(([s, m, g]) => <tr key={s} className="border-t border-slate-100"><td className="px-3 py-[3px] font-semibold">{s}</td><td className="text-center font-black">{m}</td><td className="text-center font-black">{g}</td></tr>)}
              <tr style={{ background: `${accent}33` }}><td className="px-3 py-1 font-black">TOTAL</td><td colSpan={2} className="text-center font-black">264 / 300</td></tr>
            </tbody>
          </table>
        </div>
        {ppDomains.map((d) => <DomainTable key={d.title} d={d} />)}
        <div className="overflow-hidden rounded-lg border" style={{ borderColor: accent }}>
          <div className="flex items-center justify-between px-3 py-1.5 text-[11px] font-black uppercase" style={{ background: `${accent}55` }}>Attendance<CalendarCheck size={15} /></div>
          <table className="w-full text-[11px]"><tbody>
            {[['Total Working Days', 70], ['Days Present', 66], ['Days Absent', 4]].map(([k, v]) => <tr key={k} className="border-t border-slate-100"><td className="px-3 py-[3px] font-semibold">{k}</td><td className="text-center font-black">{v}</td></tr>)}
            <tr style={{ background: `${accent}33` }}><td className="px-3 py-1 font-black">Attendance Percentage</td><td className="text-center font-black">94.29%</td></tr>
          </tbody></table>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="overflow-hidden rounded-lg border border-sky-300">
          <div className="bg-sky-200/70 px-3 py-1.5 text-[11px] font-black uppercase">Health Details</div>
          <div className="grid grid-cols-4 text-center text-[10px]">
            {[[Ruler, 'Height (cm)', '96'], [Weight, 'Weight (kg)', '14.5'], [HeartPulse, 'Dental', 'Good'], [Eye, 'Vision', 'Normal']].map(([I, k, v]) => <div key={k} className="p-2"><I size={14} className="mx-auto text-slate-500" /><p className="mt-1 text-slate-500">{k}</p><p className="text-[13px] font-black">{v}</p></div>)}
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-indigo-300">
          <div className="bg-indigo-200/70 px-3 py-1.5 text-[11px] font-black uppercase">Class Teacher’s Remarks</div>
          <p className="p-3 text-[11px] font-semibold leading-4 text-slate-700">Aanya is a cheerful and curious learner who loves rhymes and stories. She participates eagerly and is growing in confidence every day. Keep shining!</p>
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-slate-200 bg-white p-2">
        <p className="text-[10px] font-black uppercase">Grading Key</p>
        <div className="mt-1 grid grid-cols-7 gap-1.5">
          {gradingKey.map(([g, l, c]) => <div key={g} className="rounded-md border border-slate-100 py-1 text-center"><span className="mx-auto flex h-5 w-5 items-center justify-center rounded text-[10px] font-black" style={{ background: c }}>{g}</span><p className="mt-0.5 text-[8px] text-slate-600">{l}</p></div>)}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-10 text-center text-[10px] font-bold text-slate-600">
        {['Class Teacher’s Sign', 'Principal’s Sign', 'Parents’ Sign'].map((s) => <div key={s}><div className="mb-1 border-t-2 border-slate-400" />{s}</div>)}
      </div>
      <p className="mt-2 text-center font-serif text-[10px] italic text-slate-500">“Every child is a different kind of flower, and all together make this world a beautiful garden.”</p>
    </div>
  );
}

/* ---------------- Senior (CBSE-style) ---------------- */

const seniorRows = [
  ['English', 18.2, 52, 5, 4, 5, 4],
  ['Hindi', 16.4, 47.5, 4, 4, 4, 4],
  ['Mathematics', 17.6, 54, 4, 5, 5, 4],
  ['Science', 18.8, 55.5, 5, 5, 4, 5],
  ['Social Science', 15.6, 46, 4, 4, 5, 4],
  ['Computer', 19, 56, 5, 5, 5, 4],
  ['Third Language', 17.2, 50.5, 4, 5, 4, 4],
];
const gradeOf = (p) => (p >= 90 ? 'V' : p >= 80 ? 'I' : p >= 70 ? 'B' : p >= 60 ? 'G' : p >= 50 ? 'Y' : p >= 40 ? 'O' : 'R');
const r1 = (n) => Math.round(n * 10) / 10;

export function SeniorCard({ school = 'Your School Name', accent = '#1e3a8a' }) {
  const rows = seniorRows.map(([s, ...m]) => ({ s, m, total: r1(m.reduce((a, b) => a + b, 0)) }));
  const colTotals = rows[0].m.map((_, i) => r1(rows.reduce((a, r) => a + r.m[i], 0)));
  const grand = r1(rows.reduce((a, r) => a + r.total, 0));
  const pct = ((grand / (rows.length * 100)) * 100).toFixed(2);
  const barColors = ['#8a8a8a', '#1f6b2a', '#3b6ea5', '#f5bf0a'];
  return (
    <div className="min-h-full w-full bg-white p-6 font-serif text-slate-900">
      <div className="relative flex items-center justify-center gap-6 pb-3">
        <div className="absolute left-6 top-0"><Crest color={accent} size={78} /></div>
        <div className="text-center">
          <p className="text-[30px] font-black uppercase leading-8 tracking-wide">{school}</p>
          <p className="mt-1 text-[12px] font-bold">Session: 2026-27</p>
          <p className="text-[11px]">Email: info@yourschool.edu | Phone: +91-00000 00000</p>
          <p className="mt-3 text-[22px] font-black">REPORT CARD</p>
          <p className="text-[16px] font-black">TERM-1</p>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_96px] gap-4 border-y-2 border-slate-900 py-3 text-[12px]">
        <div className="grid grid-cols-3 gap-x-4 gap-y-3">
          {[['Student Name', 'ARJUN MEHTA'], ['Admission No', '0000'], ['Class/Section', '7TH - A'], ['Mother’s Name', 'POOJA MEHTA'], ['Father’s Name', 'SANJAY MEHTA'], ['Blood Group', 'B+'], ['Date of Birth', '14-08-2014'], ['Age at Assessment', '12 Yrs 1 Mth'], ['Roll No', '12']].map(([k, v]) => (
            <div key={k}><p className="text-[10px] font-bold text-slate-600">{k}:</p><p className="border-b border-slate-700 pb-0.5 font-bold">{v}</p></div>
          ))}
        </div>
        <div className="h-[108px] border border-slate-700 p-1"><Avatar initials="AM" color={accent} /></div>
      </div>

      <div className="mt-3 border-2 border-slate-900">
        <div className="py-2 text-center text-[18px] font-black" style={{ background: '#fbbf24' }}>Part-1 (SCHOLASTIC AREAS)</div>
        <table className="w-full border-collapse text-center text-[12px]">
          <thead>
            <tr className="text-[10px]"><th rowSpan={2} className="border border-slate-900 px-2 text-left">SUBJECT</th><th colSpan={2} className="border border-slate-900 py-1">EXTERNAL ASSESSMENT</th><th colSpan={4} className="border border-slate-900">INTERNAL ASSESSMENT</th><th rowSpan={2} className="border border-slate-900">TOTAL<br />(100)</th><th rowSpan={2} className="border border-slate-900">GRADE</th></tr>
            <tr className="bg-slate-200 text-[10px]">{['PT (20)', 'HY (60)', 'NSM (5)', 'PAW (5)', 'EI (5)', 'CRD (5)'].map((h) => <th key={h} className="border border-slate-900 py-1">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => <tr key={r.s}><td className="border border-slate-900 px-2 py-[7px] text-left font-bold">{r.s}</td>{r.m.map((v, i) => <td key={i} className="border border-slate-900 font-bold">{v}</td>)}<td className="border border-slate-900 font-black">{r.total}</td><td className="border border-slate-900 font-black">{gradeOf(r.total)}</td></tr>)}
            <tr><td className="border border-slate-900 px-2 py-[7px] text-left font-black">TOTAL</td>{colTotals.map((v, i) => <td key={i} className="border border-slate-900 font-black">{v}</td>)}<td className="border border-slate-900 font-black">{grand}</td><td className="border border-slate-900 font-black">{gradeOf(Number(pct))}</td></tr>
          </tbody>
        </table>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-5">
        <div className="border-2 border-slate-900">
          <div className="py-2 text-center text-[16px] font-black text-white" style={{ background: '#2f7d32' }}>Part-2 (CO-SCHOLASTIC AREAS)</div>
          <table className="w-full border-collapse text-[12px]">
            <thead><tr><th className="border border-slate-900 px-2 py-1 text-left">Activity</th><th className="border border-slate-900">GRADE</th></tr></thead>
            <tbody>{[['Value Education', 'V'], ['General Knowledge', 'I'], ['Art & Craft', 'I'], ['Physical & Health Awareness', 'V'], ['Discipline', 'V']].map(([a, g]) => <tr key={a}><td className="border border-slate-900 px-2 py-[5px]">{a}</td><td className="border border-slate-900 text-center">{g}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="border border-slate-200 p-3">
          <p className="text-center text-[14px] font-black" style={{ color: accent }}>SUBJECT WISE GROWTH</p>
          <svg viewBox="0 0 300 150" className="mt-2 w-full" aria-hidden>
            {[0, 1, 2, 3].map((i) => <line key={i} x1="20" x2="295" y1={20 + i * 35} y2={20 + i * 35} stroke="#e5e7eb" />)}
            <line x1="20" x2="20" y1="10" y2="125" stroke="#334155" />
            {rows.map((r, i) => { const h = (r.total / 100) * 110; return <rect key={r.s} x={30 + i * 38} y={125 - h} width="24" height={h} fill={barColors[i % 4]} />; })}
            {rows.map((r, i) => <text key={r.s} x={42 + i * 38} y="140" fontSize="7" textAnchor="middle" fill="#64748b">{r.s.split(' ')[0]}</text>)}
          </svg>
        </div>
      </div>

      <div className="mt-4 border-2 border-slate-900">
        <div className="grid grid-cols-3 py-1.5 text-center text-[12px] font-black text-white" style={{ background: accent }}><span>ATTENDANCE</span><span>BMI REPORT</span><span>MARKS & PERCENTAGE</span></div>
        <div className="grid grid-cols-7 text-center text-[10px] font-bold">
          {[['Present Days', '78'], ['Working Days', '82'], ['Height (cm)', '146'], ['Weight (Kg)', '38.2'], ['Marks Obtained', String(grand)], ['Maximum Marks', '700'], ['Percentage', `${pct}%`]].map(([k, v]) => <div key={k} className="border-r border-slate-300 py-2 last:border-0"><p className="text-slate-600">{k}</p><p className="mt-1 text-[13px] font-black">{v}</p></div>)}
        </div>
      </div>

      <div className="mt-3 text-[11.5px]">
        <p className="font-black">Teacher’s Remark:</p>
        <p className="border-b border-slate-700 pb-1 leading-5">Arjun is a sincere and well-mannered student who balances studies and activities with ease. His curiosity in Science and Computer stands out. Keep up the excellent work, Arjun!</p>
        <p className="mt-3 font-black">Declaration of Result: <span className="inline-block w-40 border-b border-slate-700" /></p>
      </div>
      <div className="mt-8 flex justify-between text-[12px] font-black">
        {['Class Teacher', 'Director of Academics', 'Headmistress', 'Principal'].map((s) => <span key={s}>{s}</span>)}
      </div>
    </div>
  );
}

