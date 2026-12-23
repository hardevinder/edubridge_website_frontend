import { useEffect, useRef, useState } from 'react';
import s from '../../styles/SchoolSystem.module.css';

// Small shared helpers for /school-management-system. No animation library: motion is CSS or plain state,
// which keeps this long page light.

export function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduce(q.matches);
    on();
    q.addEventListener('change', on);
    return () => q.removeEventListener('change', on);
  }, []);
  return reduce;
}

// True while the element is on screen, so timers only run when someone can see them.
export function useOnScreen() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, on];
}

export function Sample({ dark = false }) {
  return <span className={`${s.sample} ${dark ? s.sampleDark : ''}`}>Sample data</span>;
}

export function Heading({ id, title, sub, dark = false, className = '' }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <h2 id={id} className={`text-balance text-3xl font-black leading-[1.12] tracking-tight md:text-[2.6rem] ${dark ? 'text-white' : 'text-[#0b1736]'}`}>{title}</h2>
      {sub && <p className={`mt-4 text-lg leading-8 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{sub}</p>}
    </div>
  );
}

// Accessible tabs (arrow keys, Home, End). Pair with <Panel>. Inactive panels stay in the HTML, hidden.
export function Tabs({ items, value, onChange, label, idBase, className = '', itemClass, onClass, vertical = false }) {
  const refs = useRef({});
  // Keep the selected tab visible in a sideways-scrolling row, without moving the page.
  useEffect(() => {
    const el = refs.current[value];
    const row = el?.parentElement;
    if (row && row.scrollWidth > row.clientWidth) row.scrollLeft += el.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth - el.offsetWidth) / 2;
  }, [value]);
  const key = (e) => {
    const i = items.findIndex((t) => t.id === value);
    const n = { ArrowRight: i + 1, ArrowDown: vertical ? i + 1 : undefined, ArrowLeft: i - 1, ArrowUp: vertical ? i - 1 : undefined, Home: 0, End: items.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    const { id } = items[(n + items.length) % items.length];
    onChange(id);
    refs.current[id]?.focus();
  };
  return (
    <div role="tablist" aria-label={label} aria-orientation={vertical ? 'vertical' : 'horizontal'} onKeyDown={key} className={`hide-scrollbar ${className}`}>
      {items.map((t) => (
        <button
          key={t.id} ref={(el) => { refs.current[t.id] = el; }} type="button" role="tab" id={`${idBase}-tab-${t.id}`}
          aria-selected={t.id === value} aria-controls={`${idBase}-${t.id}`} tabIndex={t.id === value ? 0 : -1}
          onClick={() => onChange(t.id)} style={t.style}
          className={`${itemClass || s.tab} ${t.className || ''} ${t.id === value ? onClass || s.tabOn : ''}`}
        >
          {t.node || t.name || t.label}
        </button>
      ))}
    </div>
  );
}

// The class is dropped while hidden, because a display utility such as `grid` would override the hidden attribute.
export function Panel({ id, idBase, value, children, className = '' }) {
  return <div role="tabpanel" id={`${idBase}-${id}`} aria-labelledby={`${idBase}-tab-${id}`} hidden={id !== value} className={id === value ? className : undefined}>{children}</div>;
}

export function PhoneNote({ from, text }) {
  return (
    <div className={s.note}>
      <span className={s.noteIcon} aria-hidden="true" />
      <p><b>{from}</b>{text}</p>
    </div>
  );
}
