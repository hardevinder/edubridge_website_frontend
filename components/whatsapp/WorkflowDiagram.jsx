import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Database, FileText, GraduationCap, Headset, MessageCircle, Trophy, UserPlus } from 'lucide-react';
import { workflow } from '../../data/whatsappMarketing';

const icons = { Database, FileText, GraduationCap, Headset, MessageCircle, Trophy, UserPlus };

// Seven-step admission flow. A highlight travels along the steps while the diagram is on screen.
// Vertical timeline on mobile, two rows of cards on large screens.
export default function WorkflowDiagram() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-15% 0px' });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return undefined;
    const t = setInterval(() => setActive((a) => (a + 1) % workflow.length), 1600);
    return () => clearInterval(t);
  }, [inView, reduce]);

  return (
    <ol ref={ref} className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
      <span aria-hidden="true" className="absolute bottom-6 left-[1.6rem] top-6 w-0.5 bg-gradient-to-b from-emerald-400/60 via-amber-300/50 to-emerald-400/60 sm:hidden" />
      {workflow.map((s, i) => {
        const Icon = icons[s.icon];
        const on = !reduce && active === i;
        return (
          <li key={s.title} className={`relative flex gap-4 rounded-2xl border p-4 transition duration-500 sm:flex-col sm:gap-3 ${on ? 'border-emerald-400/70 bg-emerald-400/10 shadow-[0_0_40px_-10px_rgba(16,185,129,.7)]' : 'border-white/10 bg-white/[.04]'}`}>
            <span className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition duration-500 ${on ? 'bg-emerald-400 text-slate-950' : i === workflow.length - 1 ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-emerald-300'}`}><Icon size={21} aria-hidden="true" /></span>
            <span>
              <span className="text-[11px] font-black uppercase tracking-[.16em] text-slate-400">Step {i + 1}</span>
              <h3 className="mt-0.5 font-black leading-snug text-white">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-slate-300">{s.text}</p>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
