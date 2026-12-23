import { motion } from 'framer-motion';
import { Activity, BadgeCheck, BellRing, CalendarDays, ClipboardCheck, FileCheck2, FileStack, Handshake, LayoutGrid, ShieldCheck, Sparkles, UserSearch } from 'lucide-react';
import { workflow } from '../../data/invigilation';
import Reveal from '../home/Reveal';

const icons = { Activity, BadgeCheck, BellRing, CalendarDays, ClipboardCheck, FileCheck2, FileStack, Handshake, LayoutGrid, ShieldCheck, Sparkles, UserSearch };
const phases = [['Before the examination', 0, 6], ['In the hall', 6, 9], ['After the last bell', 9, 12]];

export default function ExamDayWorkflow() {
  return (
    <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
      {phases.map(([title, from, to]) => (
        <section key={title} aria-label={title}>
          <h3 className="text-lg font-black text-orange-300">{title}</h3>
          <ol start={from + 1} className="relative mt-5">
            <motion.span aria-hidden="true" className="absolute bottom-6 left-[21px] top-2 w-0.5 origin-top bg-orange-500/50" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.1, ease: 'easeOut' }} />
            {workflow.slice(from, to).map((w, i) => {
              const Icon = icons[w.icon];
              return (
                <Reveal as="li" key={w.title} delay={i * 0.07} y={16} className="relative grid grid-cols-[44px_1fr] gap-4 pb-6">
                  <span className="z-[1] flex h-11 w-11 items-center justify-center rounded-full border border-orange-400/50 bg-slate-950 text-orange-300"><Icon size={19} aria-hidden="true" /></span>
                  <div><h4 className="font-black leading-6 text-white">{from + i + 1}. {w.title}</h4><p className="mt-0.5 text-sm leading-6 text-slate-300">{w.text}{w.status === 'setup' && ' Enabled at setup.'}</p></div>
                </Reveal>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
