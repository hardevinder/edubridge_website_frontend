import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { PhoneNote, Sample, useOnScreen, useReducedMotion } from './ui';
import s from '../../styles/SchoolSystem.module.css';

// Fictional streets. The route is a polyline; stops sit on its corners.
const route = [[60, 330], [60, 210], [210, 210], [210, 90], [400, 90], [400, 250], [560, 250], [560, 130], [700, 130]];
const stops = [{ at: 1, name: 'City Park', kids: 6 }, { at: 3, name: 'Model Town', kids: 9 }, { at: 5, name: 'Lake View', kids: 8 }, { at: 8, name: 'School', kids: 0 }];
const seg = route.slice(1).map(([x, y], i) => Math.abs(x - route[i][0]) + Math.abs(y - route[i][1]));
const total = seg.reduce((a, b) => a + b, 0);
const distTo = (n) => seg.slice(0, n).reduce((a, b) => a + b, 0);
function point(d) {
  let i = 0;
  while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i += 1; }
  const k = Math.min(1, d / seg[i]);
  return [route[i][0] + (route[i + 1][0] - route[i][0]) * k, route[i][1] + (route[i + 1][1] - route[i][1]) * k];
}

export default function BusMap() {
  const [d, setD] = useState(420);
  const [play, setPlay] = useState(true);
  const [ref, on] = useOnScreen();
  const reduce = useReducedMotion();
  const running = play && !reduce;

  useEffect(() => {
    if (!on || !running) return undefined;
    const t = setInterval(() => setD((x) => (x >= total + 160 ? 0 : x + 4)), 60);
    return () => clearInterval(t);
  }, [on, running]);

  const [x, y] = point(Math.min(d, total));
  const next = stops.find((st) => distTo(st.at) > d);
  const aboard = stops.filter((st) => distTo(st.at) <= d).reduce((a, st) => a + st.kids, 0);
  const mins = next ? Math.max(1, Math.ceil((distTo(next.at) - d) / 60)) : 0;
  const lake = distTo(5) - d;
  const note = lake > 130 ? 'Bus 7 is on its way. Your stop is Lake View.' : lake > 0 ? 'Bus 7 is arriving. Please be at Lake View.' : next ? 'Aarav was picked up at Lake View.' : 'Bus 7 has reached school.';

  return (
    <div ref={ref} className={s.busWrap}>
      <div className={s.busMap}>
        <svg viewBox="0 0 760 380" role="img" aria-label="Simulated map of a school bus moving between three stops and the school">
          <rect width="760" height="380" fill="#e9eef7" />
          <rect x="250" y="130" width="110" height="90" rx="8" fill="#cfe6d4" /><path d="M430 300q60-40 130 0t140 0v80H430z" fill="#c5daf5" />
          <g stroke="#fff" strokeWidth="18" strokeLinecap="round"><path d="M0 210H760M210 0V380M400 0V380M60 0V380M560 0V280M0 90H760M400 250H760M0 330H380M700 0V280" /></g>
          <polyline points={route.map((p) => p.join(',')).join(' ')} fill="none" stroke="#9db4dd" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
          <polyline points={route.map((p) => p.join(',')).join(' ')} fill="none" stroke="#2f5fc4" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${Math.min(d, total)} ${total}`} />
          {stops.map((st) => {
            const [sx, sy] = route[st.at];
            const right = sx > 640;
            return <g key={st.name}><circle cx={sx} cy={sy} r="10" fill={distTo(st.at) <= d ? '#2f5fc4' : '#fff'} stroke="#0b1736" strokeWidth="3" /><text x={right ? sx + 14 : sx + 18} y={sy - 18} textAnchor={right ? 'end' : 'start'} fontSize="19" fontWeight="800" fill="#0b1736">{st.name}</text></g>;
          })}
          <g transform={`translate(${x} ${y})`}><circle r="25" fill="#cc4a10" opacity=".2" /><rect x="-17" y="-13" width="34" height="24" rx="6" fill="#cc4a10" stroke="#fff" strokeWidth="2.5" /><rect x="-11" y="-8" width="22" height="8" rx="2" fill="#fff" /><circle cx="-8" cy="12" r="4" fill="#0b1736" /><circle cx="8" cy="12" r="4" fill="#0b1736" /></g>
        </svg>
        {!reduce && <button type="button" onClick={() => setPlay((p) => !p)} className={`${s.round} absolute right-3 top-3`} aria-label={play ? 'Pause the bus' : 'Move the bus'}>{play ? <Pause size={17} /> : <Play size={17} />}</button>}
      </div>
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-3"><p className="text-xl font-black text-white">Bus 7, Route 3</p><Sample dark /></div>
        <dl className={s.busFacts}><div><dt>Next stop</dt><dd>{next ? next.name : 'Trip ended'}</dd></div><div><dt>Arrives in</dt><dd>{next ? `${mins} min` : 'At school'}</dd></div><div><dt>On board</dt><dd>{aboard} students</dd></div></dl>
        <PhoneNote from="Parent app" text={note} />
        <p className="mt-4 text-sm leading-6 text-slate-300">Simulated route and names. In EduBridge, a family sees only its own child’s bus, and location is shared only while a trip is running.</p>
      </div>
    </div>
  );
}
