import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { flows } from '../../data/schoolSystem';
import { Panel, Tabs, useOnScreen, useReducedMotion } from './ui';
import s from '../../styles/SchoolSystem.module.css';

// Each flow lights up step by step once it is on screen, then stays complete.
export default function Flows() {
  const [id, setId] = useState(flows[0].id);
  const [step, setStep] = useState(99);
  const [ref, on] = useOnScreen();
  const reduce = useReducedMotion();
  const count = flows.find((f) => f.id === id).steps.length;

  useEffect(() => { if (on && !reduce) setStep(0); else setStep(99); }, [id, on, reduce]);
  useEffect(() => {
    if (step >= count) return undefined;
    const t = setTimeout(() => setStep((x) => x + 1), 750);
    return () => clearTimeout(t);
  }, [step, count]);

  return (
    <div ref={ref}>
      <Tabs items={flows} value={id} onChange={setId} label="Connected workflows" idBase="flow" className="flex gap-2 overflow-x-auto pb-1" />
      {flows.map((f) => (
        <Panel key={f.id} id={f.id} idBase="flow" value={id} className="mt-8">
          <ol className={s.flow} style={{ '--n': f.steps.length }}>
            {f.steps.map(([t, x], i) => <li key={t} data-on={f.id !== id || i < step}><span>{i < step || f.id !== id ? <Check size={16} aria-hidden="true" /> : i + 1}</span><b>{t}</b><p>{x}</p></li>)}
          </ol>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-300 pt-5">
            <p className="max-w-2xl text-lg font-semibold leading-8 text-[#0b1736]">{f.saves}</p>
            <Link href={f.href} className={s.link}>{f.label} <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </Panel>
      ))}
    </div>
  );
}
