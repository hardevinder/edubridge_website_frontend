import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { CheckCircle2, CircleDashed, FlaskConical, Settings2 } from 'lucide-react';
import Reveal from '../home/Reveal';
import { statusLabels } from '../../data/invigilation';

const tones = {
  live: ['border-emerald-200 bg-emerald-50 text-emerald-800', CheckCircle2],
  setup: ['border-amber-200 bg-amber-50 text-amber-900', Settings2],
  planned: ['border-slate-300 bg-white text-slate-600 border-dashed', CircleDashed],
};

export function StatusTag({ status, className = '' }) {
  const [tone, Icon] = tones[status];
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-bold ${tone} ${className}`}>
      <Icon size={12} aria-hidden="true" /> {statusLabels[status].label}
    </span>
  );
}

// Marks every product preview as fictional; `concept` marks screens that are not built yet.
export function SampleTag({ concept = false, dark = false }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${dark ? 'bg-white/10 text-slate-200' : 'bg-slate-100 text-slate-600'}`}>
      <FlaskConical size={12} aria-hidden="true" /> {concept ? 'Concept, sample data' : 'Sample data'}
    </span>
  );
}

export function Head({ id, children, sub, dark = false, center = false }) {
  return (
    <Reveal className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <h2 id={id} className={`text-balance text-3xl font-black tracking-tight md:text-[2.75rem] md:leading-[1.1] ${dark ? 'text-white' : 'text-slate-950'}`}>{children}</h2>
      {sub && <p className={`mt-4 text-lg leading-8 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{sub}</p>}
    </Reveal>
  );
}

// Feature rows with their status: [title, status, text?]
export function FeatureList({ items, className = '' }) {
  return (
    <ul className={`divide-y divide-slate-200 border-y border-slate-200 ${className}`}>
      {items.map(([title, status, text]) => (
        <li key={title} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1.5 py-3">
          <div className="min-w-[13rem] flex-1">
            <p className="font-bold leading-6 text-slate-900">{title}</p>
            {text && <p className="mt-0.5 text-sm leading-6 text-slate-600">{text}</p>}
          </div>
          <StatusTag status={status} className="mt-0.5" />
        </li>
      ))}
    </ul>
  );
}

export function Phone({ children, label, className = '' }) {
  return (
    <div role="group" aria-label={label} className={`mx-auto w-full max-w-[290px] rounded-[2.4rem] border-[9px] border-slate-950 bg-slate-50 shadow-2xl shadow-slate-950/25 ${className}`}>
      <div className="flex items-center justify-between px-5 pb-1 pt-2 text-[11px] font-bold text-slate-700" aria-hidden="true"><span>8:12</span><span className="h-4 w-16 rounded-full bg-slate-950" /><span>5G</span></div>
      <div className="px-3 pb-4 pt-2">{children}</div>
    </div>
  );
}

// Arrow-key tabs. `tabs` = [{ id, label, icon? }]; the caller renders the panel with panelProps(id).
export function Tabs({ tabs, value, onChange, label, idBase, dark = false }) {
  const refs = useRef({});
  const move = (e) => {
    const i = tabs.findIndex((t) => t.id === value);
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    const next = tabs[(n + tabs.length) % tabs.length].id;
    onChange(next);
    refs.current[next]?.focus();
  };
  return (
    <div role="tablist" aria-label={label} onKeyDown={move} className="hide-scrollbar flex gap-2 overflow-x-auto p-1">
      {tabs.map(({ id, label: text, icon: Icon }) => {
        const on = id === value;
        const idle = dark ? 'bg-white/10 text-slate-200 hover:bg-white/20' : 'bg-slate-100 text-slate-700 hover:bg-slate-200';
        return (
          <button
            key={id} ref={(el) => { refs.current[id] = el; }} type="button" role="tab" id={`${idBase}-tab-${id}`} aria-selected={on} aria-controls={`${idBase}-panel`} tabIndex={on ? 0 : -1}
            onClick={() => onChange(id)}
            className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 text-sm font-bold transition ${on ? 'bg-[#cc4a10] text-white' : idle}`}
          >
            {Icon && <Icon size={16} aria-hidden="true" />} {text}
          </button>
        );
      })}
    </div>
  );
}

export const panelProps = (idBase, value) => ({ role: 'tabpanel', id: `${idBase}-panel`, 'aria-labelledby': `${idBase}-tab-${value}` });

// Steps that only move when the visitor asks: pick one, or press play to run through once.
export function usePlayThrough(count, ms = 1600, first = 0) {
  const [step, setStep] = useState(first);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!playing) return undefined;
    if (step >= count - 1) { setPlaying(false); return undefined; }
    const t = setTimeout(() => setStep((x) => x + 1), reduce ? ms * 1.5 : ms);
    return () => clearTimeout(t);
  }, [playing, step, count, ms, reduce]);
  return {
    step, playing,
    go: (i) => { setPlaying(false); setStep(i); },
    toggle: () => { if (!playing && step >= count - 1) setStep(0); setPlaying((p) => !p); },
  };
}
