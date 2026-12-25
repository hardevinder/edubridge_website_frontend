import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Portrait from '../reportcard/Portrait';

// People and figures are worked out at build time (pages/index.js), so the homepage does not load the full demo.
export default function HomeAppraisalSection({ people }) {
  const [k, setK] = useState(0); const t = people[k]; let turn = 0;
  return (
    <section className="bg-[#1e2325] py-16 text-white md:py-24" aria-labelledby="home-appraisal-title">
      <div className="mx-auto grid grid-cols-1 max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr]">
        <div><h2 id="home-appraisal-title" className="text-balance text-3xl font-black tracking-tight md:text-5xl">Teacher appraisals built from a year of real work</h2>
          <p className="mt-5 max-w-xl text-lg leading-8">Lesson plans, diary, results, attendance, covers and duties come together with the weightage your institution sets. Every score opens to its evidence.</p>
          <Link href="/teacher-performance-appraisal-software" className="btn-primary mt-8">Explore teacher performance and appraisal <ArrowRight size={18} aria-hidden="true" /></Link></div>
        <div className="rounded-3xl bg-white p-5 text-slate-900 sm:p-7" data-nosnippet="">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Sample teacher">{people.map((x, i) => <button key={x.name} type="button" aria-pressed={i === k} onClick={() => setK(i)} className={`flex min-h-[48px] items-center gap-2 rounded-full py-1 pl-1 pr-4 text-sm font-bold ${i === k ? 'bg-[#8c1d40] text-white' : 'ring-1 ring-inset ring-slate-300 hover:bg-slate-50'}`}><span aria-hidden="true"><Portrait look={x.look} name={x.name} className="h-10 w-10 rounded-full" /></span>{x.name}</button>)}</div>
          <div className="mt-6 grid grid-cols-1 items-center gap-7 sm:grid-cols-[230px_1fr]">
            <div className="relative mx-auto w-full max-w-[230px]"><svg viewBox="0 0 300 300" role="img" aria-label={`Weight wheel for ${t.name}: ${t.arcs.map((a) => `${a.name} ${a.score ?? 'no evidence'}`).join(', ')}`}><g transform="rotate(-90 150 150)" fill="none">{t.arcs.map((a) => { const start = turn; turn += a.weight; const part = (r, w, o) => <circle key={o} cx="150" cy="150" r={r} pathLength="100" stroke={a.color} strokeWidth={w} opacity={o} strokeDasharray={`${a.weight - 0.7} 100`} strokeDashoffset={-start} />; return <g key={a.name}>{part(121, 50, 0.2)}{a.score !== null && part(96 + a.score / 4, a.score / 2, 1)}</g>; })}</g></svg><div className="absolute inset-0 flex flex-col items-center justify-center"><Portrait look={t.look} name={t.name} className="h-16 w-16 rounded-full" /><b className="mt-1 text-3xl tabular-nums leading-none">{t.score}</b></div></div>
            <div aria-live="polite"><p className="text-xl font-black">{t.name}</p><p className="text-slate-600">{t.role}</p><ul className="mt-3">{t.notes.map((x) => <li key={x} className="border-t border-slate-200 py-2.5 leading-6">{x}</li>)}</ul></div>
          </div>
          <p className="mt-4 text-sm text-slate-600">Fictional teachers and records.</p>
        </div>
      </div>
    </section>
  );
}
