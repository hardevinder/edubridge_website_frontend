import { useRef } from 'react';
import s from '../../styles/SchoolWebsite.module.css';

export const panelProps = (id, k) => ({ id: `${id}-panel`, role: 'tabpanel', tabIndex: 0, 'aria-labelledby': `${id}-${k}` });
// One row of tabs for the whole page: arrow keys, Home and End. `tabs` = [[key, label]]
export function Tabs({ id, label, tabs, on, set, panel = `${id}-panel`, className = '' }) {
  const box = useRef(null); const at = tabs.findIndex((t) => t[0] === on);
  const key = (e) => { const n = { ArrowRight: at + 1, ArrowDown: at + 1, ArrowLeft: at - 1, ArrowUp: at - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (n === undefined) return; e.preventDefault(); const i = (n + tabs.length) % tabs.length; set(tabs[i][0]); box.current.children[i].focus(); };
  return <div ref={box} role="tablist" aria-label={label} onKeyDown={key} className={`${s.tabs} ${className}`}>{tabs.map(([k, t]) => <button key={k} id={`${id}-${k}`} type="button" role="tab" aria-selected={on === k} aria-controls={panel} tabIndex={on === k ? 0 : -1} onClick={() => set(k)}>{t}</button>)}</div>;
}
