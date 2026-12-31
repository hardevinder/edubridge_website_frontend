import { useId, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import Reveal from '../home/Reveal';
import { track } from '../../utils/track';
import s from '../../styles/ResultAnalyzer.module.css';

const looks = { gold: s.gold, outline: s.outline, light: s.light, navy: s.navy };
// Call to action. Links to the Result Analyzer open in a new tab; page anchors and site links do not.
export function Cta({ href, look = 'gold', cta, children }) {
  const props = { className: `${s.cta} ${looks[look]}`, onClick: () => track('cta_click', { cta: `result_analyzer_${cta}`, link_url: href }) };
  if (href.startsWith('http')) return <a href={href} target="_blank" rel="noopener" {...props}>{children} <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>;
  return href.startsWith('#') ? <a href={href} {...props}>{children}</a> : <Link href={href} {...props}>{children} <ArrowRight size={18} aria-hidden="true" /></Link>;
}

export function Head({ kicker, id, children, sub, dark, center }) {
  return (
    <Reveal className={`mb-10 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className={dark ? s.kickerDark : s.kicker}>{kicker}</p>
      <h2 id={id} className={`mt-3 text-3xl font-black leading-tight tracking-tight md:text-5xl md:leading-[1.08] ${dark ? 'text-white' : 'text-[#0b1f3f]'}`}>{children}</h2>
      {sub && <p className={`mt-5 text-lg leading-8 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{sub}</p>}
    </Reveal>
  );
}

export const DemoNote = ({ dark, children = 'Fictional demo school. Every student and mark is made up.' }) => (
  <p className={`flex items-start gap-2 text-sm font-semibold ${dark ? 'text-slate-300' : 'text-slate-600'}`}><Info size={16} aria-hidden="true" className={`mt-0.5 shrink-0 ${dark ? 'text-[#f6c453]' : 'text-[#9a6200]'}`} />{children}</p>
);

// Tabs with arrow-key support. Every panel stays in the HTML, so search engines and find-in-page see all of them.
export function useTabs(count) {
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef([]);
  const go = (i) => { setActive(i); refs.current[i]?.focus(); };
  const onKeyDown = (e) => {
    const next = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: count - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    go((next + count) % count);
  };
  return {
    active, setActive,
    tab: (i) => ({ ref: (el) => { refs.current[i] = el; }, type: 'button', role: 'tab', id: `${base}t${i}`, 'aria-selected': active === i, 'aria-controls': `${base}p${i}`, tabIndex: active === i ? 0 : -1, onClick: () => setActive(i), onKeyDown }),
    panel: (i) => ({ role: 'tabpanel', id: `${base}p${i}`, 'aria-labelledby': `${base}t${i}`, hidden: active !== i }),
  };
}

// One tooltip for all marks of a chart. Works with a mouse, a finger and the keyboard.
export function useTip() {
  const box = useRef(null);
  const [tip, setTip] = useState(null);
  const show = (rows, title) => (e) => {
    const b = box.current.getBoundingClientRect(); const m = e.currentTarget.getBoundingClientRect();
    setTip({ rows, title, y: m.top - b.top, x: Math.min(Math.max(m.left - b.left + m.width / 2, 96), Math.max(b.width - 96, 96)) });
  };
  const hide = () => setTip(null);
  return {
    box,
    mark: (title, rows) => ({ onPointerEnter: show(rows, title), onPointerLeave: hide, onFocus: show(rows, title), onBlur: hide }),
    node: tip && <div className={s.tip} style={{ left: tip.x, top: tip.y }} aria-hidden="true"><small>{tip.title}</small>{tip.rows.map(([v, l]) => <span key={l}><b>{v}</b> {l}</span>)}</div>,
  };
}
