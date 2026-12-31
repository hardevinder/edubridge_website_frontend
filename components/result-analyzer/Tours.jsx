import { useState } from 'react';
import Image from 'next/image';
import { Check, ChevronLeft, ChevronRight, Download, FileSpreadsheet, FileText, Presentation } from 'lucide-react';
import { documents, register, sampleFile, steps, tour } from '../../data/resultAnalyzer';
import { track } from '../../utils/track';
import s from '../../styles/ResultAnalyzer.module.css';
import { useTabs } from './parts';

const Points = ({ items }) => <ul className="mt-5 grid gap-2.5">{items.map((p) => <li key={p} className="flex items-start gap-2.5 font-semibold text-slate-700"><Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#9a6200]" />{p}</li>)}</ul>;

export function HowItWorks() {
  const t = useTabs(steps.length);
  return (
    <div className={s.how}>
      <div role="tablist" aria-label="Six steps from Excel to reports" className={s.stepList} style={{ '--done': t.active / (steps.length - 1) }}>
        {steps.map((x, i) => <button key={x.title} {...t.tab(i)} data-done={i < t.active}><b>{i + 1}</b><span>{x.short}</span></button>)}
      </div>
      {steps.map((x, i) => (
        <div key={x.title} {...t.panel(i)} className={s.stepPanel}>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#9a6200]">Step {i + 1} of {steps.length}</p>
            <h3 className="mt-2 text-2xl font-black text-[#0b1f3f] md:text-3xl">{x.title}</h3>
            <p className="mt-4 leading-7 text-slate-600">{x.text}</p>
            <Points items={x.points} />
            <button type="button" className={s.next} onClick={() => t.setActive((i + 1) % steps.length)}>{i + 1 < steps.length ? `Next: ${steps[i + 1].short.toLowerCase()}` : 'Start again'} <ChevronRight size={17} aria-hidden="true" /></button>
          </div>
          <div className={s.shot}><Image {...x.image} alt={x.image.alt} sizes="(max-width: 1023px) 100vw, 640px" /></div>
        </div>
      ))}
    </div>
  );
}

export function FeatureTour() {
  const t = useTabs(tour.length);
  return (
    <div>
      <div role="tablist" aria-label="Analysis views" className={s.tabs}>{tour.map((x, i) => <button key={x.tab} {...t.tab(i)}>{x.tab}</button>)}</div>
      {tour.map((x, i) => (
        <div key={x.tab} {...t.panel(i)} className={s.tourPanel}>
          <div className={s.browser}><div aria-hidden="true"><i /><i /><i /><span>result.edubridgeerp.in/demo</span></div><Image {...x.image} alt={x.image.alt} sizes="(max-width: 1023px) 100vw, 800px" className={s.browserShot} /></div>
          <div className="min-w-0"><h3 className="text-2xl font-black text-[#0b1f3f] md:text-3xl">{x.title}</h3><p className="mt-4 leading-7 text-slate-600">{x.text}</p><Points items={x.points} /></div>
        </div>
      ))}
    </div>
  );
}

const icons = { PDF: FileText, PowerPoint: Presentation, Excel: FileSpreadsheet };
function Preview({ d }) {
  const [n, setN] = useState(d.start || 1);
  const unit = d.type === 'PowerPoint' ? 'Slide' : 'Page';
  if (d.id === 'register') {
    return (
      <div className={s.sheet} tabIndex={0} role="region" aria-label="First rows of the Class XII-B sheet">
        <table><caption>Class XII-B, Pre-Board II. First eight students and four of the subjects.</caption><thead><tr>{register.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{register.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={register.head[i]}>{c}</td>)}</tr>)}</tbody></table>
      </div>
    );
  }
  return (
    <div>
      <div className={d.w > d.h ? s.slide : s.paper}><Image key={n} src={`/images/result-analyzer/docs/${d.key}-${n}.webp`} width={d.w} height={d.h} alt={`${d.title} for a fictional school, ${unit.toLowerCase()} ${n} of ${d.pages}`} sizes="(max-width: 1023px) 92vw, 720px" /></div>
      {d.pages > 1 && (
        <div className={s.pager}>
          <button type="button" aria-label={`Previous ${unit.toLowerCase()}`} disabled={n === 1} onClick={() => setN(n - 1)}><ChevronLeft size={19} /></button>
          <span role="status">{unit} {n} of {d.pages}</span>
          <button type="button" aria-label={`Next ${unit.toLowerCase()}`} disabled={n === d.pages} onClick={() => setN(n + 1)}><ChevronRight size={19} /></button>
        </div>
      )}
    </div>
  );
}
export function ReportGallery() {
  const t = useTabs(documents.length);
  return (
    <div className={s.gallery}>
      <div role="tablist" aria-label="Sample documents" className={s.docList}>
        {documents.map((d, i) => { const Icon = icons[d.type]; return <button key={d.id} {...t.tab(i)}><Icon size={20} aria-hidden="true" /><span><b>{d.title}</b><small>{d.type}{d.pages > 1 && `, ${d.pages} ${d.type === 'PowerPoint' ? 'slides' : 'pages'}`}</small></span></button>; })}
      </div>
      <div className="min-w-0">
        {documents.map((d, i) => (
          <div key={d.id} {...t.panel(i)} className={s.docPanel}>
            <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-xl"><h3 className="text-xl font-black text-white md:text-2xl">{d.title}</h3><p className="mt-2 leading-7 text-slate-300">{d.text}</p></div>
              {d.file && <a href={sampleFile(d.file)} target="_blank" rel="noopener" className={`${s.cta} ${s.outline} ${s.small}`} onClick={() => track('file_download', { file_name: d.file })}><Download size={16} aria-hidden="true" /> Sample {d.type}</a>}
            </div>
            <Preview d={d} />
          </div>
        ))}
      </div>
    </div>
  );
}
