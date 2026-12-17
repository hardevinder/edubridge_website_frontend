import Link from 'next/link';
import { ArrowRight, BarChart3, PlayCircle, ScanLine } from 'lucide-react';
import Reveal from '../home/Reveal';
import { Phone } from './parts';
import { fieldproDefaults as fp } from '../../data/fieldproDefaults';

export default function HomeFieldProSection() {
  return (
    <section className="overflow-hidden border-y border-slate-100 bg-gradient-to-b from-slate-50 to-white py-16 md:py-24" aria-labelledby="home-fieldpro-title">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[.95fr_1.05fr]">
        <Reveal y={40} className="order-2 flex justify-center gap-4 lg:order-1">
          <div className="w-[44%] max-w-[230px]"><p className="mb-2 text-center text-xs font-black uppercase tracking-widest text-orange-700">Field Executive</p><Phone shot={fp.screenshots.executive[0]} /></div>
          <div className="mt-10 w-[44%] max-w-[230px]"><p className="mb-2 text-center text-xs font-black uppercase tracking-widest text-indigo-700">Field Manager</p><Phone shot={fp.screenshots.manager[0]} /></div>
        </Reveal>
        <Reveal className="order-1 lg:order-2">
          <span className="brand-kicker">New · EduBridge FieldPro</span>
          <h2 id="home-fieldpro-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Your Entire Admission Field Team. Connected.</h2>
          <p className="mt-5 max-w-xl leading-7 text-slate-600">Two Android apps for admission outreach: field executives capture and follow up enquiries, field managers plan, approve and track the whole team, all inside your Admissions CRM.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4"><ScanLine size={20} className="text-orange-700" /><h3 className="mt-2 font-black text-slate-950">AI SmartScan</h3><p className="mt-1 text-sm leading-6 text-slate-600">Scan handwritten student registers into verified enquiries, with manager approval before import.</p></div>
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-4"><BarChart3 size={20} className="text-indigo-700" /><h3 className="mt-2 font-black text-slate-950">Team performance</h3><p className="mt-1 text-sm leading-6 text-slate-600">Leaderboard, visits, targets and alerts for every executive in the manager’s app.</p></div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/fieldpro" className="btn-primary">Explore admission field force software <ArrowRight size={18} /></Link>
            <a href={fp.videos.executive.url} target="_blank" rel="noopener noreferrer" className="hx-btn-light gap-2"><PlayCircle size={18} /> Watch the product video</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
