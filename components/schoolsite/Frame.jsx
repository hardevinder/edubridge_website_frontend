import { useEffect, useRef, useState } from 'react';
import { Lock, Monitor, Smartphone, Tablet } from 'lucide-react';
import s from '../../styles/SchoolWebsite.module.css';

const devices = [['desktop', 'Desktop', Monitor], ['tablet', 'Tablet', Tablet], ['phone', 'Mobile', Smartphone]];

// A browser or phone around a working page. Inside, layouts use container queries, so each size is the real responsive
// layout. A size wider than the visitor's screen is drawn smaller to fit.
export default function Frame({ url, label, children, tools, onDevice, tall = false }) {
  const stage = useRef(null); const [avail, setAvail] = useState(0); const [pick, setPick] = useState(null);
  useEffect(() => { const ro = new ResizeObserver(([e]) => setAvail(e.contentRect.width)); ro.observe(stage.current); return () => ro.disconnect(); }, []);
  // Until someone chooses, the page simply fills the space: the phone layout on a phone, the desktop one on a desktop.
  const d = pick || (!avail || avail >= 1000 ? 'desktop' : avail >= 640 ? 'tablet' : 'phone');
  const width = !pick || !avail ? null : d === 'desktop' ? Math.max(avail, 1160) : d === 'tablet' ? 800 : Math.min(avail, 390);
  const scale = width && avail ? Math.min(1, avail / width) : 1;
  return (
    <div data-device={d}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Preview size" className={s.devices}>{devices.map(([k, t, I]) => <button key={k} type="button" aria-pressed={d === k} onClick={() => { setPick(k); onDevice?.(k); }}><I size={18} aria-hidden="true" /> {t}</button>)}</div>
        {tools}
      </div>
      <div ref={stage} className={`${s.stage} ${tall ? s.tall : ''}`}>
        <div className={`${s.frame} ${pick === 'phone' ? s.phone : ''}`} role="group" aria-label={label} style={width ? { width, height: `calc(var(--h) / ${scale})`, transform: `translateX(-50%) scale(${scale})` } : undefined}>
          <div className={s.bar} aria-hidden="true"><i /><i /><i /><span><Lock size={12} /> {url}</span></div>
          <div className={s.view}>{children}</div>
        </div>
      </div>
    </div>
  );
}
