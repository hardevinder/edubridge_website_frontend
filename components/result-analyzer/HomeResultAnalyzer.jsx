import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Check, Gift } from 'lucide-react';
import Reveal from '../home/Reveal';
import { PATH, links } from '../../data/resultAnalyzer';
import s from '../../styles/ResultAnalyzer.module.css';
import { Cta, DemoNote } from './parts';

// `scopes` is a small slice of the fictional demo data, prepared in getStaticProps (see homePreview.js).
export default function HomeResultAnalyzer({ scopes }) {
  const [k, setK] = useState(0);
  const d = scopes[k];
  return (
    <MotionConfig reducedMotion="user">
      <section className={`${s.hero} py-16 md:py-24`} aria-labelledby="home-analyzer-title">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <p className={s.kickerDark}>EduBridge AI Result Analyzer, for schools</p>
            <h2 id="home-analyzer-title" className="mt-3 text-3xl font-black leading-tight tracking-tight md:text-5xl md:leading-[1.08]">Turn Examination Results Into <span className={s.goldText}>Academic Intelligence</span></h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-200">Upload your existing Excel examination results, discover academic performance insights, compare examinations and generate professional reports.</p>
            <ul className="mt-6 grid gap-2.5">{['Works beside any ERP that can export marks to Excel', 'Report cards, principal’s report and editable PowerPoint'].map((p) => <li key={p} className="flex items-start gap-2.5 font-semibold text-slate-100"><Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#f6c453]" />{p}</li>)}</ul>
            <p className={`mt-7 ${s.offer}`}><Gift size={26} aria-hidden="true" className="shrink-0 text-[#f6c453]" /><span><b>First Complete Examination FREE</b>For Verified Schools</span></p>
            <div className="mt-7 flex flex-wrap gap-3"><Cta href={PATH} cta="home_explore">Explore AI Result Analyzer</Cta><Cta href={links.demo} look="outline" cta="home_demo">Try Live Demo</Cta></div>
          </Reveal>
          <Reveal delay={0.12} y={40} className="min-w-0">
            <div className={s.board}>
              <div className={s.boardTop}><b className="text-[#0b1f3f]">Pre-Board II, 2026-27</b><span className={s.badge}>Fictional demo data</span></div>
              <div className="px-3 pt-4 sm:px-5"><div className={s.seg} role="group" aria-label="Class">{scopes.map((x, i) => <button key={x.label} type="button" aria-pressed={k === i} onClick={() => setK(i)}>{x.label}</button>)}</div></div>
              <dl className={s.deltas} aria-live="polite">{d.kpis.map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
              <div className="px-3 pb-4 sm:px-5 sm:pb-5"><div className={s.panel}><h3>Average by subject</h3><p>Seven highest, {d.label === 'All' ? 'all classes' : `Class ${d.label}`}</p>
                <ul className={s.homeBars}>{d.subjects.map(([n, v]) => <li key={n}><span>{n}</span><i><em style={{ width: `${v}%` }} /></i><b>{v}%</b></li>)}</ul></div></div>
            </div>
            <div className="mt-4"><DemoNote dark /></div>
          </Reveal>
        </div>
      </section>
    </MotionConfig>
  );
}
