import { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { blocks } from './blocks';
import { initialStore, readKpi } from './store';
import s from '../../styles/Roles.module.css';

// The working demonstration on every role page. What it shows comes from `demo` in data/roles/*.js;
// the blocks are in blocks.jsx. Everything stays in this component: nothing is sent or saved.
export default function RoleDemo({ demo, compact = false }) {
  const [tab, setTab] = useState(demo.tabs[0].id);
  const [store, setStore] = useState(() => initialStore(demo));
  const [log, setLog] = useState(null);
  const [round, setRound] = useState(0);
  const tabs = useRef([]);
  const strip = useRef(null);
  const active = demo.tabs.find((t) => t.id === tab);

  // On a phone the tabs scroll sideways: keep the chosen one in view without moving the page.
  useEffect(() => {
    const el = tabs.current[demo.tabs.findIndex((t) => t.id === tab)];
    if (el && strip.current && strip.current.scrollWidth > strip.current.clientWidth) strip.current.scrollTo({ left: el.offsetLeft - 16, behavior: 'smooth' });
  }, [tab, demo.tabs]);

  const api = {
    get: (k) => store[k],
    set: (k, fn) => setStore((all) => ({ ...all, [k]: fn(all[k]) })),
    say: (text, tell) => setLog({ text, tell, n: Date.now() }),
  };
  const reset = () => { setStore(initialStore(demo)); setLog(null); setRound((n) => n + 1); };
  const onKey = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = (demo.tabs.findIndex((t) => t.id === tab) + step + demo.tabs.length) % demo.tabs.length;
    setTab(demo.tabs[i].id);
    tabs.current[i]?.focus();
  };

  return (
    <div className={`${s.window} ${compact ? s.compact : ''}`}>
      <div className={s.bar}>
        <span className={s.app}><i aria-hidden="true" />{demo.title}</span>
        <span className={s.user}>{demo.user}</span>
        <span className={s.sample}>Sample data</span>
        <button type="button" onClick={reset} className={s.reset}><RotateCcw size={14} aria-hidden="true" /> Start again</button>
      </div>
      <div className={s.body}>
        <div className={s.rail} role="tablist" aria-label={`${demo.title} screens`} onKeyDown={onKey} ref={strip}>
          {demo.tabs.map((t, i) => (
            <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-selected={t.id === tab} aria-controls="role-demo-panel" tabIndex={t.id === tab ? 0 : -1} ref={(el) => { tabs.current[i] = el; }} onClick={() => setTab(t.id)}>{t.label}</button>
          ))}
        </div>
        <div className={s.panel} role="tabpanel" id="role-demo-panel" aria-labelledby={`tab-${tab}`}>
          {active.kpis && (
            <dl className={s.kpis}>
              {active.kpis.map(([label, value, note]) => <div key={label}><dt>{label}</dt><dd>{readKpi(value, store)}</dd>{note && <small>{note}</small>}</div>)}
            </dl>
          )}
          <div className={s.blocks}>
            {active.blocks.map((b) => { const Block = blocks[b.t]; return <section key={`${round}-${tab}-${b.title}`} className={`${s.block} ${b.wide ? s.wide : ''}`} aria-label={b.title}><Block b={b} api={api} /></section>; })}
          </div>
        </div>
      </div>
      <p className={s.log} role="status">{log ? <><Check size={16} aria-hidden="true" /><span><b>{log.text}</b>{log.tell ? ` ${log.tell}` : ''}</span></> : <span>{demo.hint || 'Press any button in this demonstration. The figures change with what you do.'}</span>}</p>
    </div>
  );
}
