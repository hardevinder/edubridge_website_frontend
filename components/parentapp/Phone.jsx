import { useRef } from 'react';
import { Bell, ChevronLeft, CircleUserRound, Home, LayoutGrid } from 'lucide-react';
import { useApp } from './context';
import { Crest } from './Crest';
import { Screen } from './screens';
import { screens } from '../../data/parentApp';
import s from '../../styles/ParentApp.module.css';

export function Frame({ android = false, label, children, time = '4:12', className = '', hidden = false }) {
  return (
    <div role={hidden ? undefined : 'group'} aria-label={hidden ? undefined : label} aria-hidden={hidden || undefined} inert={hidden || undefined} className={`${s.phone} ${android ? s.android : ''} ${className}`}>
      <div className={s.status} aria-hidden="true"><span>{time}</span><span className={s.island} /><span>5G</span></div>
      {children}
    </div>
  );
}

const tabs = [['home', 'Home', Home], ['modules', 'Modules', LayoutGrid], ['alerts', 'Alerts', Bell], ['profile', 'Profile', CircleUserRound]];

// A working app. `screen` and `go` belong to the caller, so a page section can steer it too.
export function AppPhone({ screen, go, android, className, label, hidden }) {
  const { brand } = useApp();
  const body = useRef(null);
  const nav = (id) => {
    go(id);
    // The tapped button may be gone after this, so keep keyboard users inside the phone.
    requestAnimationFrame(() => { if (!body.current) return; body.current.scrollTop = 0; body.current.focus({ preventScroll: true }); });
  };
  const title = screen === 'modules' ? 'All modules' : screens.find((x) => x.id === screen)?.label;
  return (
    <Frame android={android} className={className} hidden={hidden} label={label || 'Interactive demonstration of the parent app, sample data'}>
      {screen !== 'home' && (
        <div className={`${s.head} flex flex-none items-center gap-1 px-2 pb-3 pt-1 text-white`}>
          <button type="button" onClick={() => nav(screen === 'modules' ? 'home' : 'modules')} aria-label={screen === 'modules' ? 'Back to home' : 'Back to all modules'} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/15"><ChevronLeft size={20} aria-hidden="true" /></button>
          <p className="min-w-0 flex-1 truncate text-[15px] font-bold">{title}</p>
          <span className="mr-2"><Crest size={26} /></span>
        </div>
      )}
      <div ref={body} tabIndex={0} role="group" aria-label={`${title}, ${brand.name} app`} className={s.body}><div key={screen} className={s.enter}><Screen id={screen} go={nav} /></div></div>
      <div className={s.tabs}>
        {tabs.map(([id, text, Icon]) => {
          const on = id === screen || (id === 'modules' && !['home', 'alerts', 'profile'].includes(screen));
          return <button key={id} type="button" onClick={() => nav(id)} aria-current={on ? 'page' : undefined} className={`flex min-h-[52px] flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${on ? 'text-[var(--b2)]' : 'text-slate-500'}`}><Icon size={19} aria-hidden="true" />{text}</button>;
        })}
      </div>
    </Frame>
  );
}
