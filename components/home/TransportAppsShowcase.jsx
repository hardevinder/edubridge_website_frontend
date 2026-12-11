import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, ArrowRight, Bell, BusFront, CheckCircle2, Fuel, LayoutDashboard, MapPinned, Navigation, Search, Settings2, Users } from 'lucide-react';

/* A map styled like a familiar street map: land, parks, water, roads. Pure SVG, sample geography. */
function MapBase() {
  return (
    <>
      <rect width="260" height="300" fill="#f1efe9" />
      <path d="M-10 230 C 40 210, 70 260, 130 250 S 220 210, 280 235 L 280 310 L -10 310 Z" fill="#aadaff" />
      <rect x="150" y="30" width="70" height="52" rx="10" fill="#c8e6c9" />
      <rect x="18" y="118" width="46" height="40" rx="8" fill="#c8e6c9" />
      {/* minor roads */}
      <g stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M0 60 H260" /><path d="M0 105 H260" /><path d="M0 175 H260" />
        <path d="M40 0 V230" /><path d="M95 0 V250" /><path d="M140 0 V240" /><path d="M235 0 V225" />
        <path d="M0 15 L120 140" />
      </g>
      {/* main road */}
      <path d="M0 140 C 80 130, 160 150, 260 128" stroke="#fde293" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M190 0 C 185 80, 200 160, 188 240" stroke="#fde293" strokeWidth="7" fill="none" strokeLinecap="round" />
      <text x="200" y="60" fontSize="7" fill="#5f8d61" fontWeight="700">City Park</text>
      <text x="16" y="270" fontSize="7" fill="#4a86b8" fontWeight="700">Lake</text>
    </>
  );
}

function SchoolPin({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 C -9 -10, -9 -22, 0 -22 C 9 -22, 9 -10, 0 0 Z" fill="#ea4335" stroke="#fff" strokeWidth="1.5" />
      <circle cy="-14" r="3.5" fill="#fff" />
      <rect x="-20" y="3" width="40" height="11" rx="5.5" fill="#fff" stroke="#e2e8f0" />
      <text y="11" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#0f172a">School</text>
    </g>
  );
}

function StopPin({ x, y, kind, done }) {
  const c = kind === 'P' ? '#16a34a' : '#f97316';
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="7" fill={done ? '#94a3b8' : c} stroke="#fff" strokeWidth="2" />
      <text y="2.6" textAnchor="middle" fontSize="7" fontWeight="900" fill="#fff">{kind}</text>
    </g>
  );
}

function BusDot({ color }) {
  return (
    <g>
      <circle r="11" fill={color} opacity=".22"><animate attributeName="r" values="9;14;9" dur="1.8s" repeatCount="indefinite" /></circle>
      <rect x="-7" y="-6" width="14" height="12" rx="3" fill={color} stroke="#fff" strokeWidth="1.6" />
      <rect x="-4.5" y="-3.5" width="9" height="3.5" rx="1" fill="#fff" opacity=".9" />
    </g>
  );
}

function Phone({ children, className = '' }) {
  return (
    <div className={`relative h-[540px] w-[264px] shrink-0 overflow-hidden rounded-[2.6rem] border-[9px] border-slate-900 bg-white shadow-[0_40px_90px_rgba(0,0,0,.45)] ring-1 ring-white/10 ${className}`}>
      <div className="absolute left-1/2 top-1.5 z-30 h-5 w-24 -translate-x-1/2 rounded-full bg-slate-900" />
      {children}
    </div>
  );
}

/* ---------------- Admin: live map of every bus ---------------- */
const adminRoutes = [
  { id: 'A', color: '#2563eb', d: 'M20 40 L40 60 L95 60 L95 105 L140 105 L140 140 L188 150', dur: 11, stops: [[40, 60, 'P'], [95, 105, 'P'], [140, 140, 'D']] },
  { id: 'B', color: '#7c3aed', d: 'M250 20 L235 20 L235 105 L190 105 L188 150', dur: 9, stops: [[235, 60, 'P'], [235, 105, 'P']] },
  { id: 'C', color: '#0d9488', d: 'M10 175 L40 175 L95 175 L140 175 L188 150', dur: 8, stops: [[40, 175, 'P'], [95, 175, 'D']] },
];
const fleet = [
  ['Route A', 'Moving · 34 km/h', 'bg-emerald-500'],
  ['Route B', 'Moving · 28 km/h', 'bg-emerald-500'],
  ['Route C', 'Moving · 22 km/h', 'bg-emerald-500'],
];

function AdminScreen({ animate }) {
  return (
    <div className="flex h-full flex-col bg-slate-50 text-slate-900">
      <div className="bg-white px-4 pb-3 pt-8 shadow-sm">
        <div className="flex items-center justify-between">
          <div><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Admin</p><p className="text-[15px] font-black">Live map</p></div>
          <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-black text-emerald-700"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />3 of 4 live</span>
        </div>
        <div className="mt-2.5 flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-[10px] text-slate-400"><Search size={11} /> Bus number or driver</div>
      </div>
      <div className="relative h-[196px] shrink-0 overflow-hidden">
        <svg viewBox="0 0 260 255" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <MapBase />
          {adminRoutes.map((r) => (
            <path key={r.id} d={r.d} fill="none" stroke={r.color} strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" opacity=".55" />
          ))}
          {adminRoutes.flatMap((r) => r.stops.map(([x, y, k]) => <StopPin key={`${r.id}${x}${y}`} x={x} y={y} kind={k} />))}
          <SchoolPin x={188} y={150} />
          {adminRoutes.map((r) => (
            <g key={r.id} transform={animate ? undefined : 'translate(95 105)'}>
              <BusDot color={r.color} />
              {animate && <animateMotion dur={`${r.dur}s`} repeatCount="indefinite" path={r.d} />}
            </g>
          ))}
        </svg>
        <div className="absolute bottom-2 left-2 flex gap-1 text-[8px] font-bold">
          <span className="flex items-center gap-1 rounded-full bg-white/95 px-1.5 py-0.5 shadow"><span className="h-2 w-2 rounded-full bg-green-600" />Pickup</span>
          <span className="flex items-center gap-1 rounded-full bg-white/95 px-1.5 py-0.5 shadow"><span className="h-2 w-2 rounded-full bg-orange-500" />Drop</span>
        </div>
      </div>
      <div className="-mt-3 flex-1 rounded-t-2xl bg-white px-3 pt-2 shadow-[0_-8px_20px_rgba(15,23,42,.08)]">
        <div className="mx-auto h-1 w-8 rounded-full bg-slate-200" />
        <p className="mt-2 px-1 text-[10px] font-black uppercase tracking-wider text-slate-400">Fleet today</p>
        <div className="mt-1.5 space-y-1">
          {fleet.map(([n, s, dot], k) => (
            <div key={n} className="flex items-center gap-2 rounded-xl px-1.5 py-1">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg text-white" style={{ background: adminRoutes[k]?.color || '#94a3b8' }}><BusFront size={13} /></span>
              <div className="min-w-0 flex-1"><p className="text-[11px] font-bold">{n}</p><p className="text-[9px] text-slate-500">{s}</p></div>
              <span className={`h-2 w-2 rounded-full ${dot}`} />
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-4 border-t border-slate-100 bg-white px-2 pb-3 pt-2 text-[8.5px] font-bold text-slate-400">
        {[[LayoutDashboard, 'Dashboard'], [MapPinned, 'Live'], [Bell, 'Alerts'], [Settings2, 'Manage']].map(([I, t]) => (
          <span key={t} className={`flex flex-col items-center gap-0.5 ${t === 'Live' ? 'text-orange-600' : ''}`}><I size={14} />{t}</span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Driver: own trip, stops and students ---------------- */
const driverPath = 'M18 40 L40 60 L95 60 L95 105 L140 105 L140 175 L188 175 L188 150';
const driverStops = [
  { at: [40, 60], name: 'Stop 1 · Green Avenue', kids: 4 },
  { at: [95, 60], name: 'Stop 2 · Park Road', kids: 3 },
  { at: [95, 105], name: 'Stop 3 · Market Chowk', kids: 5 },
  { at: [140, 175], name: 'Stop 4 · Lake View', kids: 2 },
  { at: [188, 150], name: 'School', kids: 0 },
];

function useTripAnimation(pathRef, busRef, enabled, onStop) {
  useEffect(() => {
    const path = pathRef.current;
    const bus = busRef.current;
    if (!path || !bus) return undefined;
    const total = path.getTotalLength();
    // distance along the path for each stop
    const marks = driverStops.map(({ at: [sx, sy] }) => {
      let best = 0; let bestD = Infinity;
      for (let l = 0; l <= total; l += 1) {
        const p = path.getPointAtLength(l);
        const d = (p.x - sx) ** 2 + (p.y - sy) ** 2;
        if (d < bestD) { bestD = d; best = l; }
      }
      return best;
    });
    const place = (l) => { const p = path.getPointAtLength(l); bus.setAttribute('transform', `translate(${p.x} ${p.y})`); };
    if (!enabled) { place(marks[2]); onStop(2); return undefined; }

    const SPEED = 38; // svg units per second
    const DWELL = 1400; // ms paused at each stop
    let raf; let seg = -1; let segStart = 0; let dwellUntil = 0; let from = 0; let to = marks[0]; let alive = true;
    const tick = (t) => {
      if (!alive) return;
      if (!segStart) segStart = t;
      if (dwellUntil) {
        if (t < dwellUntil) { raf = requestAnimationFrame(tick); return; }
        dwellUntil = 0;
        if (seg === driverStops.length - 1) { seg = -1; from = 0; to = marks[0]; onStop(-1); } else { from = marks[seg]; to = marks[seg + 1]; }
        segStart = t;
      }
      const dur = Math.max(300, ((to - from) / SPEED) * 1000);
      const k = Math.min(1, (t - segStart) / dur);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      place(from + (to - from) * e);
      if (k >= 1) { seg += 1; onStop(seg); dwellUntil = t + (seg === driverStops.length - 1 ? 2600 : DWELL); }
      raf = requestAnimationFrame(tick);
    };
    place(0); onStop(-1);
    raf = requestAnimationFrame(tick);
    return () => { alive = false; cancelAnimationFrame(raf); };
  }, [pathRef, busRef, enabled, onStop]);
}

function DriverScreen({ animate }) {
  const pathRef = useRef(null);
  const busRef = useRef(null);
  const [reached, setReached] = useState(-1);
  const onStopRef = useRef((i) => setReached(i));
  useTripAnimation(pathRef, busRef, animate, onStopRef.current);

  const nextIdx = Math.min(reached + 1, driverStops.length - 1);
  const atSchool = reached === driverStops.length - 1;
  const next = driverStops[nextIdx];
  const boarded = driverStops.slice(0, reached + 1).reduce((n, s) => n + s.kids, 0);
  const totalKids = driverStops.reduce((n, s) => n + s.kids, 0);

  return (
    <div className="flex h-full flex-col bg-slate-50 text-slate-900">
      <div className="bg-slate-950 px-4 pb-3 pt-8 text-white">
        <div className="flex items-center justify-between">
          <div><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Driver</p><p className="text-[15px] font-black">Route A · Pickup</p></div>
          <span className={`rounded-full px-2 py-1 text-[9px] font-black ${atSchool ? 'bg-sky-500/20 text-sky-300' : 'bg-emerald-500/20 text-emerald-300'}`}>{atSchool ? 'Arrived' : 'Running'}</span>
        </div>
        <div className="mt-2 flex gap-1">
          {driverStops.map((s, k) => <span key={s.name} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${k <= reached ? 'bg-orange-400' : 'bg-white/15'}`} />)}
        </div>
      </div>
      <div className="relative h-[220px] shrink-0 overflow-hidden">
        <svg viewBox="0 20 260 232" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <MapBase />
          <path d={driverPath} fill="none" stroke="#ffffff" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
          <path ref={pathRef} d={driverPath} fill="none" stroke="#4285f4" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
          {driverStops.slice(0, -1).map((s, k) => <StopPin key={s.name} x={s.at[0]} y={s.at[1]} kind="P" done={k <= reached} />)}
          <SchoolPin x={188} y={150} />
          <g ref={busRef}><BusDot color="#f97316" /></g>
        </svg>
        <AnimatePresence>
          {reached >= 0 && !atSchool && (
            <motion.div key={reached} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute bottom-4 left-2 right-2 flex items-center gap-1.5 rounded-xl bg-white/95 px-2.5 py-1.5 text-[9.5px] font-bold text-slate-700 shadow-lg">
              <Bell size={11} className="text-orange-500" /> Parents at {driverStops[reached].name.split(' · ')[0]} notified
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="-mt-3 flex-1 rounded-t-2xl bg-white px-3.5 pt-3 shadow-[0_-8px_20px_rgba(15,23,42,.08)]">
        <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">{atSchool ? 'Trip complete' : reached >= 0 ? 'At / next stop' : 'Next stop'}</p>
        <AnimatePresence mode="wait">
          <motion.div key={nextIdx + String(atSchool)} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.25 }} className="mt-1 flex items-center gap-2.5">
            <span className={`flex h-9 w-9 items-center justify-center rounded-xl text-white ${atSchool ? 'bg-sky-500' : 'bg-green-600'}`}>{atSchool ? <CheckCircle2 size={17} /> : <Navigation size={16} />}</span>
            <div className="min-w-0"><p className="truncate text-[12.5px] font-black">{atSchool ? 'Reached school' : next.name}</p><p className="text-[10px] text-slate-500">{atSchool ? `${totalKids} students dropped safely` : `${nextIdx === driverStops.length - 1 ? `Drop ${boarded} students` : `${next.kids} students to pick up`}`}</p></div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-600"><Users size={12} /> On board</span>
          <span className="text-[12px] font-black text-slate-900">{boarded}<span className="text-slate-400">/{totalKids}</span></span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <span className="rounded-xl bg-slate-950 py-2 text-center text-[10px] font-black text-white">Mark attendance</span>
          <span className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 py-2 text-[10px] font-black text-slate-700"><Fuel size={11} /> Add fuel</span>
        </div>
        <p className="mt-2.5 flex items-center justify-center gap-1 text-[9.5px] font-bold text-rose-600"><AlertTriangle size={11} /> Report breakdown / road block</p>
      </div>
    </div>
  );
}

const points = [
  [MapPinned, 'Live map of every bus', 'Bus positions come from the GPS devices and refresh automatically, with moving, idle and parked status.'],
  [Navigation, 'Driver trip mode', 'Start and end trips, see each pickup and drop stop, and mark student attendance on board.'],
  [Bell, 'Instant alerts', 'Parents hear when the bus is near; drivers can flag a breakdown or road block in one tap.'],
  [Fuel, 'Fuel & expenses', 'Drivers log fuel and other expenses with a bill photo, straight to the admin team.'],
];

export default function TransportAppsShowcase() {
  const reduce = useReducedMotion();
  const animate = !reduce;
  const [tab, setTab] = useState('admin');

  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24">
      <div className="hero-grid absolute inset-0" />
      <div className="absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full bg-sky-500/15 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-orange-500/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <span className="brand-kicker brand-kicker-dark gap-2"><BusFront size={14} /> Transport apps · Admin &amp; Driver</span>
          <h2 className="mt-5 text-3xl font-black tracking-tight md:text-5xl">Every bus, every stop, <span className="gradient-text">live on the map.</span></h2>
          <p className="mt-5 max-w-xl leading-7 text-slate-400">Mobile apps for the transport team: admins watch the whole fleet move in real time, while drivers follow their route stop by stop — pickups, drops and attendance all synced to EduBridge.</p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {points.map(([Icon, t, d]) => (
              <div key={t} className="rounded-2xl border border-white/10 bg-white/[.04] p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/15 text-orange-300"><Icon size={17} /></span>
                <p className="mt-3 text-sm font-bold text-white">{t}</p>
                <p className="mt-1 hidden text-xs leading-5 text-slate-400 sm:block">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/school-college-transport-management-software" className="btn-primary">Explore transport management <ArrowRight size={17} /></Link>
            <Link href="/modules/live-bus-tracking" className="inline-flex items-center gap-2 self-center text-sm font-black text-orange-300 hover:text-orange-200">Live bus tracking <ArrowRight size={15} /></Link>
          </div>
        </div>

        <div>
          <div className="mb-6 flex justify-center lg:hidden">
            <div className="flex rounded-full border border-white/10 bg-white/5 p-1">
              {[['admin', 'Admin app'], ['driver', 'Driver app']].map(([v, l]) => (
                <button key={v} onClick={() => setTab(v)} className={`rounded-full px-4 py-2 text-xs font-black transition ${tab === v ? 'bg-orange-500 text-white' : 'text-slate-400'}`}>{l}</button>
              ))}
            </div>
          </div>
          <div className="relative flex justify-center gap-8 lg:h-[600px] lg:items-center">
            <div className={`${tab === 'admin' ? 'block' : 'hidden'} lg:block lg:-rotate-3 lg:translate-y-6`}>
              <p className="mb-3 text-center text-[11px] font-black uppercase tracking-[.18em] text-slate-500">Admin · live fleet</p>
              <Phone><AdminScreen animate={animate} /></Phone>
            </div>
            <div className={`${tab === 'driver' ? 'block' : 'hidden'} lg:block lg:rotate-3 lg:-translate-y-6`}>
              <p className="mb-3 text-center text-[11px] font-black uppercase tracking-[.18em] text-slate-500">Driver · trip mode</p>
              <Phone><DriverScreen animate={animate} /></Phone>
            </div>
          </div>
          <p className="mt-4 text-center text-[11px] text-slate-500">Illustrative screens with sample routes</p>
        </div>
      </div>
    </section>
  );
}
