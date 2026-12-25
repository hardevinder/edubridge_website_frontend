import { useState } from 'react';
import Link from 'next/link';
import { ArrowDown, Bus, CalendarCheck, NotebookPen, Receipt, Smartphone } from 'lucide-react';
import { AppPhone } from './Phone';
import s from '../../styles/ParentApp.module.css';

const toasts = [
  [Bus, 'School Bus Approaching', 'Within 1500 metres of your pickup stop'],
  [NotebookPen, 'New diary entry', 'Mathematics homework for tomorrow'],
  [Receipt, 'Fee Payment Received', 'The receipt is in the app'],
];

export default function Hero({ onDemo, onTry }) {
  const [screen, go] = useState('home');
  return (
    <section className={`${s.heroBg} overflow-hidden`}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-8 md:px-8 lg:grid-cols-[1.02fr_.98fr] lg:gap-8 lg:pb-20 lg:pt-10">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="mb-7 text-sm font-semibold text-slate-700"><Link href="/" className="hover:text-slate-950 hover:underline">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-slate-950">Parent App for Schools</span></nav>
          <h1 className="text-balance text-[2.6rem] font-black leading-[1.03] tracking-tight text-slate-950 md:text-6xl xl:text-[4.1rem]">Your Child’s Entire School Journey. <span className="text-[var(--b2)]">In One Powerful App.</span></h1>
          <p className="mt-6 text-balance text-xl font-bold leading-8 text-slate-900 md:text-2xl">Connecting Parents, Teachers and Schools — Anytime, Anywhere.</p>
          <p className="mt-4 max-w-xl text-lg leading-8 text-slate-700">Attendance, homework, fees, exams, messages and the school bus, together in one app that carries your school’s name and runs on your school ERP.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={onDemo} className="btn-primary min-h-[52px]"><CalendarCheck size={18} aria-hidden="true" /> Request Live Demo</button>
            <a href="#simulator" onClick={onTry} className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-slate-800">Experience Interactive App <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-slate-700"><Smartphone size={17} aria-hidden="true" /> For Android and iOS, in your school’s name</p>
        </div>
        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute right-0 top-2 hidden rotate-[5deg] sm:block"><AppPhone android hidden screen="bus" go={() => {}} /></div>
          <div className="relative sm:mr-auto sm:w-[300px]"><AppPhone screen={screen} go={go} label="Parent app preview with sample data. The buttons work." /></div>
          <div className={`${s.drift} pointer-events-none absolute -right-1 bottom-24 z-10 hidden h-[76px] w-[290px] sm:block`} aria-hidden="true">
            {toasts.map(([Icon, t, x]) => <div key={t} className={`${s.toast} absolute inset-x-0 top-0 flex items-center gap-3 rounded-2xl bg-white/95 p-3.5 shadow-2xl shadow-slate-900/25`}><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--b2)] text-white"><Icon size={20} /></span><span className="text-[13px] leading-5 text-slate-700"><b className="block text-slate-950">{t}</b>{x}</span></div>)}
          </div>
          <p className="relative mt-8 text-center text-sm font-semibold text-slate-700">The front phone works. Tap anything. All data is fictional.</p>
        </div>
      </div>
    </section>
  );
}
