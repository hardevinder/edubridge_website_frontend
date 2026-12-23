import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { pipeline } from '../../data/schoolSystem';
import { Sample } from './ui';
import s from '../../styles/SchoolSystem.module.css';

// Exam steps on one track. All text is in the HTML; the slider only highlights.
export function ExamLifecycle({ steps: examSteps }) {
  const [i, setI] = useState(0);
  const [title, text, who, href, label] = examSteps[i];
  const go = (d) => setI((x) => Math.min(examSteps.length - 1, Math.max(0, x + d)));
  return (
    <div>
      <div className={s.examNow} aria-live="polite">
        <p className="font-bold text-amber-300">Step {i + 1} of {examSteps.length}, done by: {who}</p>
        <p className="mt-2 text-2xl font-black text-white md:text-3xl">{title}</p>
        <p className="mt-2 max-w-2xl text-lg leading-8 text-slate-200 md:min-h-[4rem]">{text}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => go(-1)} disabled={i === 0} className={s.roundDark} aria-label="Previous step"><ArrowLeft size={18} /></button>
          <button type="button" onClick={() => go(1)} disabled={i === examSteps.length - 1} className={s.roundDark} aria-label="Next step"><ArrowRight size={18} /></button>
          <Link href={href} className="ml-2 inline-flex items-center gap-1.5 font-bold text-white underline decoration-amber-400 underline-offset-4">{label} <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
      <ol className={s.examTrack}>
        {examSteps.map(([t, x], n) => (
          <li key={t} data-state={n < i ? 'done' : n === i ? 'now' : 'next'}>
            <button type="button" onClick={() => setI(n)} aria-current={n === i ? 'step' : undefined}><span>{n < i ? <Check size={14} aria-hidden="true" /> : n + 1}</span><b>{t}</b></button>
            <p className="sr-only">{x}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

// One fictional applicant moves through the pipeline and the record fills up.
export function AdmissionPipeline() {
  const [i, setI] = useState(2);
  const last = i === pipeline.length - 1;
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr_auto]">
      <ol className={s.pipe}>
        {pipeline.map(([t, x], n) => (
          <li key={t} data-state={n < i ? 'done' : n === i ? 'now' : 'next'}>
            <button type="button" onClick={() => setI(n)} aria-current={n === i ? 'step' : undefined}><span>{n < i ? <Check size={14} aria-hidden="true" /> : n + 1}</span><b>{t}</b><small>{x}</small></button>
          </li>
        ))}
      </ol>
      <div className={s.record}>
        <div className="flex items-start justify-between gap-3"><div><p className="text-xl font-black text-[#0b1736]">Riya M.</p><p className="text-slate-700">Applying for Class 6</p></div><Sample /></div>
        <dl>{pipeline.map(([t, , k, v], n) => <div key={t} data-on={n <= i}><dt>{k}</dt><dd>{n <= i ? v : 'Not yet'}</dd></div>)}</dl>
        <button type="button" onClick={() => setI(last ? 0 : i + 1)} className="btn-primary mt-4 w-full">{last ? 'Start again' : `Move to ${pipeline[i + 1][0].toLowerCase()}`}</button>
        <p className="mt-3 text-sm leading-6 text-slate-700">Nothing is typed twice. Each step adds one line to the same record.</p>
      </div>
      <figure className="mx-auto w-[210px]">
        <Image src="/images/fieldpro/manager-home.webp" alt="EduBridge FieldPro manager app home screen, showing the admission field team’s day with sample data" width={540} height={1140} sizes="210px" loading="lazy" className="rounded-[1.6rem] border-[6px] border-[#0b1736]" />
        <figcaption className="mt-3 text-sm leading-6 text-slate-700">Real screen from the <Link href="/fieldpro" className={s.link}>FieldPro app</Link> for admission field teams, with sample data.</figcaption>
      </figure>
    </div>
  );
}
