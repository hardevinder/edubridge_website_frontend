import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  BookOpen,
  BrainCircuit,
  BusFront,
  CalendarRange,
  ClipboardCheck,
  DoorOpen,
  GraduationCap,
  Landmark,
  LayoutDashboard,
  Library,
  Search,
  Smartphone,
  Sparkles,
  UserPlus,
  UsersRound,
  Wallet,
} from 'lucide-react';

// Glimpses of the real role dashboards in the EduBridge web ERP and mobile apps.
// Every figure is illustrative sample data, never customer data.
const ROLE_MS = 6500;
const TICK_MS = 2600;

const dashboards = [
  {
    slug: 'principal',
    role: 'Principal',
    icon: Landmark,
    screen: 'School Command Center',
    summary: 'Attendance, approvals, fees, exams and buses on one leadership screen.',
    kpis: [
      { label: 'Student attendance', value: 94.2, fmt: 'pct', step: 0.1 },
      { label: 'Staff present', value: 86, fmt: 'num', suffix: '/91' },
      { label: 'Fees collected today', value: 342000, fmt: 'inr', step: 4500 },
      { label: 'Pending approvals', value: 7, fmt: 'num' },
    ],
    chart: { type: 'bars', title: 'Attendance this week', labels: ['M', 'T', 'W', 'T', 'F', 'S'], data: [92, 95, 91, 96, 94, 89] },
    feed: [
      ['Leave request awaiting approval', 'Science dept · 2 days'],
      ['Syllabus 86% complete', 'Class 10 · Science'],
      ['Bus 7 started trip', 'Route 3 · 38 students'],
      ['Seating plan published', 'Term 2 · 18 rooms'],
      ['Circular acknowledged', '92% of parents'],
    ],
    ai: ['Attendance dip flagged', 'Class 9-B · 3 days in a row'],
    mobile: ['Approve leave', 'Today at a glance', 'Exam progress'],
  },
  {
    slug: 'teacher',
    role: 'Teacher',
    icon: BookOpen,
    screen: 'Teacher Workspace',
    summary: 'Timetable, attendance, diary, lesson plans and marks in one daily view.',
    kpis: [
      { label: "Today's periods", value: 6, fmt: 'num' },
      { label: 'Attendance marked', value: 4, fmt: 'num', suffix: '/6' },
      { label: 'Assignments to check', value: 23, fmt: 'num', step: -1 },
      { label: 'New circulars', value: 2, fmt: 'num' },
    ],
    chart: { type: 'progress', title: 'Syllabus progress', rows: [['8-A Maths', 82], ['8-B Maths', 74], ['9-A Maths', 68], ['10-A Maths', 88]] },
    feed: [
      ['Attendance marked', '8-A · 32 of 34 present'],
      ['Lesson plan approved', 'Chapter 7 · Linear equations'],
      ['Substitution assigned', 'Period 5 · 7-C'],
      ['Diary entry sent', 'Homework · 8-B'],
      ['Parent message', 'Reply from the secure chat'],
    ],
    ai: ['Worksheet drafted', 'Fractions · 20 questions · review'],
    mobile: ['Mark attendance', 'My timetable', 'Digital diary'],
  },
  {
    slug: 'student-parent',
    role: 'Student / Parent',
    icon: GraduationCap,
    screen: 'Student & Parent App',
    summary: 'Attendance, homework, results, fees and live bus location for every family.',
    kpis: [
      { label: 'Attendance', value: 96, fmt: 'pct' },
      { label: 'Homework due', value: 3, fmt: 'num' },
      { label: 'Fees', text: 'Paid' },
      { label: 'Bus arriving in', value: 6, fmt: 'num', suffix: ' min', step: -1, min: 1 },
    ],
    chart: { type: 'line', title: 'Test results trend', labels: ['UT1', 'UT2', 'Mid', 'UT3', 'UT4'], data: [68, 72, 79, 81, 87] },
    feed: [
      ['Marked present', 'Today · 8:02 AM'],
      ['New diary entry', 'Science · bring lab file'],
      ['Result published', 'Unit Test 4 · 87%'],
      ['Fee receipt ready', 'Term 2 · download PDF'],
      ['Bus 7 is nearby', 'Pickup point in ~6 min'],
    ],
    ai: ['Practice set ready', 'Based on Unit Test 4 gaps'],
    mobile: ['Live bus tracking', 'Pay fees online', 'Homework & diary'],
  },
  {
    slug: 'accounts',
    role: 'Accounts',
    icon: Wallet,
    screen: 'Accounts Dashboard',
    summary: 'Fee collection, dues, concessions and reports that export to Excel and PDF.',
    kpis: [
      { label: "Today's collection", value: 286000, fmt: 'inr', step: 12500 },
      { label: 'Receipts issued', value: 142, fmt: 'num', step: 1 },
      { label: 'Paid online', value: 61, fmt: 'pct' },
      { label: 'Pending dues', value: 1840000, fmt: 'inr', step: -12500 },
    ],
    chart: { type: 'bars', title: 'Collection this week (₹ lakh)', labels: ['M', 'T', 'W', 'T', 'F', 'S'], data: [2.1, 3.4, 2.8, 4.2, 2.9, 1.6] },
    feed: [
      ['Receipt issued', '₹12,500 · paid online'],
      ['Fee reminders sent', 'SMS, email, WhatsApp & app'],
      ['Concession approved', 'Sibling concession · 10%'],
      ['Day summary exported', 'Excel & PDF'],
      ['Transport fee collected', 'Route 3 · Term 2'],
    ],
    ai: ['Dues risk spotted', '38 students overdue 60+ days'],
    mobile: ['Collect fee', 'Fee due report', 'Day summary'],
  },
  {
    slug: 'examination',
    role: 'Examination',
    icon: ClipboardCheck,
    screen: 'Examination Dashboard',
    summary: 'Schedules, seating, invigilation, answer scripts, marks and report cards.',
    kpis: [
      { label: 'Total exams', value: 24, fmt: 'num' },
      { label: 'Exams locked', value: 9, fmt: 'num' },
      { label: 'Marks entered', value: 78, fmt: 'pct', step: 1, max: 100 },
      { label: 'Rooms allotted', value: 18, fmt: 'num' },
    ],
    chart: { type: 'progress', title: 'Marks entry by class', rows: [['Class 9', 92], ['Class 10', 81], ['Class 11', 66], ['Class 12', 74]] },
    feed: [
      ['Seating plan generated', '640 students · 18 rooms'],
      ['Invigilator acknowledged duty', 'Room 12 · 9:30 AM'],
      ['Answer scripts received', '312 of 320 · Room-wise'],
      ['Evaluator bundle assigned', 'English · 40 scripts'],
      ['Report cards generated', 'Class 9 · Term 2'],
    ],
    ai: ['Question paper drafted', 'Blueprint matched · review'],
    mobile: ['Invigilation duty', 'Room roster', 'Marks entry'],
  },
  {
    slug: 'transport',
    role: 'Transport',
    icon: BusFront,
    screen: 'Transport Live Operations',
    summary: 'Live bus GPS, driver trips and pickup/drop attendance for every route.',
    kpis: [
      { label: 'Buses live', value: 12, fmt: 'num', suffix: '/14' },
      { label: 'Students on board', value: 486, fmt: 'num', step: 3 },
      { label: 'Pickup marked', value: 92, fmt: 'pct', step: 1, max: 100 },
      { label: 'Routes active', value: 9, fmt: 'num' },
    ],
    chart: { type: 'route', title: 'Route 3 · live' },
    feed: [
      ['Driver started trip', 'Bus 7 · Route 3'],
      ['Pickup attendance marked', 'Stop 4 · 6 students'],
      ['Bus 12 reached school', 'On time · 7:48 AM'],
      ['Parents notified', 'Bus 7 arriving at Stop 5'],
      ['Drop trip completed', 'Bus 3 · all students dropped'],
    ],
    ai: ['Route summary ready', 'Bus-wise attendance today'],
    mobile: ['Driver: start trip', 'Pickup / drop list', 'Live location'],
  },
  {
    slug: 'hr',
    role: 'HR',
    icon: UsersRound,
    screen: 'HR Dashboard',
    summary: 'Staff attendance, leave, payroll with PF and TDS, and payslips.',
    kpis: [
      { label: 'Present', value: 86, fmt: 'num', step: 1, max: 88 },
      { label: 'Absent', value: 3, fmt: 'num' },
      { label: 'On leave', value: 2, fmt: 'num' },
      { label: 'Leave requests', value: 4, fmt: 'num' },
    ],
    chart: { type: 'donut', title: 'Staff attendance today', value: 94, caption: 'present' },
    feed: [
      ['Punched in from the mobile app', 'Maths dept · 7:52 AM'],
      ['Leave approved', 'Casual leave · 1 day'],
      ['Payroll run prepared', 'November · PF & TDS'],
      ['Payslips published', '91 employees'],
      ['New employee added', 'Login account created'],
    ],
    ai: ['Leave pattern noticed', '3 requests for the same Friday'],
    mobile: ['Punch in / out', 'Apply for leave', 'My payslips'],
  },
  {
    slug: 'admission',
    role: 'Admissions',
    icon: UserPlus,
    screen: 'Admissions CRM',
    summary: 'Enquiries, follow-ups, registrations and confirmed admissions in one funnel.',
    kpis: [
      { label: 'Total leads', value: 1284, fmt: 'num', step: 2 },
      { label: 'Pending follow-ups', value: 46, fmt: 'num', step: -1 },
      { label: 'Registrations', value: 312, fmt: 'num' },
      { label: 'Confirmed', value: 198, fmt: 'num' },
    ],
    chart: { type: 'progress', title: 'Admission funnel', rows: [['Enquiries', 100], ['Registrations', 64], ['Assessments', 48], ['Confirmed', 41]] },
    feed: [
      ['New enquiry via QR', 'Class 6 · campus visit'],
      ['Follow-up scheduled', 'Tomorrow · 11:00 AM'],
      ['Admission assessment booked', 'Class 9 · Saturday'],
      ['Admission confirmed', 'Class 1 · fee paid'],
      ['Projection report updated', 'Session 2027-28'],
    ],
    ai: ['Hot leads ranked', '12 likely to confirm this week'],
    mobile: ['Add enquiry', 'Today’s follow-ups', 'Lead status'],
  },
  {
    slug: 'front-office',
    role: 'Front Office',
    icon: DoorOpen,
    screen: 'Front Office',
    summary: 'Visitors, gate passes and walk-in enquiries recorded at the desk.',
    kpis: [
      { label: 'Visitors inside', value: 8, fmt: 'num' },
      { label: 'Gate passes', value: 14, fmt: 'num', step: 1 },
      { label: 'Enquiries today', value: 11, fmt: 'num' },
      { label: 'Checked out', value: 23, fmt: 'num', step: 1 },
    ],
    chart: { type: 'bars', title: 'Visitors by hour', labels: ['8', '9', '10', '11', '12', '1'], data: [6, 11, 8, 5, 9, 4] },
    feed: [
      ['Visitor checked in', 'Meeting · Class teacher 5-A'],
      ['Gate pass issued', 'Student · early leave'],
      ['Walk-in enquiry saved', 'Class 3 · sent to admissions'],
      ['Visitor checked out', 'Vendor · 25 min'],
      ['Calendar reminder', 'PTM on Saturday'],
    ],
    ai: ['Busy hour ahead', 'PTM day · plan extra desk'],
    mobile: ['Visitor check-in', 'Gate pass', 'Enquiries'],
  },
  {
    slug: 'library',
    role: 'Library',
    icon: Library,
    screen: 'Library Dashboard',
    summary: 'Issue, return, overdue books and fines across the catalogue.',
    kpis: [
      { label: 'Total books', value: 12480, fmt: 'num' },
      { label: 'Issued', value: 640, fmt: 'num', step: 1 },
      { label: 'Overdue', value: 37, fmt: 'num' },
      { label: 'Fines', value: 1240, fmt: 'inr' },
    ],
    chart: { type: 'donut', title: 'Books available now', value: 95, caption: 'on shelf' },
    feed: [
      ['Book issued', 'Class 8 · 14-day loan'],
      ['Book returned', 'On time · no fine'],
      ['Overdue reminder sent', '37 members'],
      ['New request', 'Reference book · Physics'],
      ['Stock added', '24 new titles'],
    ],
    ai: ['Popular titles', 'Fiction requests up this month'],
    mobile: ['My library', 'Due dates', 'Request a book'],
  },
  {
    slug: 'coordinator',
    role: 'Coordinator',
    icon: CalendarRange,
    screen: 'Academic Operations',
    summary: 'Timetables, substitutions, syllabus approvals and class diaries.',
    kpis: [
      { label: 'Students present', value: 1148, fmt: 'num', step: 4 },
      { label: 'Not marked yet', value: 3, fmt: 'num', step: -1, min: 0 },
      { label: 'Syllabus approvals', value: 5, fmt: 'num' },
      { label: 'Substitutions today', value: 4, fmt: 'num' },
    ],
    chart: { type: 'line', title: 'Lesson plans submitted', labels: ['W1', 'W2', 'W3', 'W4', 'W5'], data: [71, 78, 84, 80, 93] },
    feed: [
      ['Substitution covered', 'Period 3 · 6-B'],
      ['Syllabus breakup approved', 'Class 7 · English'],
      ['Diary reviewed', 'All classes · today'],
      ['Teacher workload balanced', 'Timetable updated'],
      ['PTM schedule shared', 'Saturday · 9 AM'],
    ],
    ai: ['Pending work spotted', '4 lesson plans due today'],
    mobile: ['Attendance snapshot', 'Approvals', 'Substitutions'],
  },
];

function format(value, fmt, suffix = '') {
  if (fmt === 'pct') return `${Number(value).toFixed(value % 1 ? 1 : 0)}%`;
  if (fmt === 'inr') {
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)}L`;
    return `₹${Math.round(value).toLocaleString('en-IN')}`;
  }
  return `${Math.round(value).toLocaleString('en-IN')}${suffix}`;
}

function initialLive(role) {
  const x = dashboards[role];
  return { role, vals: x.kpis.map((k) => k.value), feed: x.feed.slice(0, 3).map((f, i) => ({ f, id: `${role}-${i}` })) };
}

function nudge(kpi, value) {
  const next = Math.round((value + kpi.step) * 10) / 10;
  if (kpi.max !== undefined && next > kpi.max) return kpi.value;
  if (kpi.min !== undefined && next < kpi.min) return kpi.value;
  if (next < 0) return kpi.value;
  return next;
}

function Chart({ chart, still }) {
  if (chart.type === 'bars') {
    const max = Math.max(...chart.data);
    return (
      <div className="hd-bars">
        {chart.data.map((v, i) => (
          <span key={i} className="hd-bar">
            <motion.i
              initial={{ scaleY: 0 }}
              animate={{ scaleY: v / max }}
              transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
            <small>{chart.labels[i]}</small>
          </span>
        ))}
      </div>
    );
  }
  if (chart.type === 'line') {
    const w = 240;
    const h = 86;
    const min = Math.min(...chart.data) - 6;
    const max = Math.max(...chart.data) + 4;
    const pts = chart.data.map((v, i) => [(i / (chart.data.length - 1)) * w, h - ((v - min) / (max - min)) * h]);
    const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const [lx, ly] = pts[pts.length - 1];
    return (
      <div className="hd-line">
        <svg viewBox={`-6 -8 ${w + 12} ${h + 16}`} preserveAspectRatio="none" aria-hidden="true">
          <path d={`${d} L${w},${h + 8} L0,${h + 8} Z`} className="hd-line-area" />
          <motion.path d={d} className="hd-line-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease: 'easeOut' }} />
          <circle cx={lx} cy={ly} r="4.5" className="hd-line-dot" />
        </svg>
        <div className="hd-line-labels">{chart.labels.map((l) => <small key={l}>{l}</small>)}</div>
      </div>
    );
  }
  if (chart.type === 'progress') {
    return (
      <div className="hd-progress">
        {chart.rows.map(([label, v], i) => (
          <div key={label}>
            <p><span>{label}</span><b>{v}%</b></p>
            <span className="hd-track">
              <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: v / 100 }} transition={{ delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
            </span>
          </div>
        ))}
      </div>
    );
  }
  if (chart.type === 'donut') {
    const c = 2 * Math.PI * 34;
    return (
      <div className="hd-donut">
        <svg viewBox="0 0 84 84" aria-hidden="true">
          <circle cx="42" cy="42" r="34" className="hd-donut-track" />
          <motion.circle
            cx="42" cy="42" r="34" className="hd-donut-value"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c * (1 - chart.value / 100) }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </svg>
        <p><b>{chart.value}%</b><span>{chart.caption}</span></p>
      </div>
    );
  }
  // route: a stylised live map with a bus moving between stops
  return (
    <div className="hd-route">
      <svg viewBox="0 0 240 96" aria-hidden="true">
        <path id="hd-route-path" d="M10,78 C50,78 48,24 96,26 S150,74 188,58 S226,18 232,16" className="hd-route-road" />
        {[[10, 78], [96, 26], [188, 58], [232, 16]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" className="hd-route-stop" />)}
        <g className="hd-route-bus">
          <circle r="7" cx={still ? 96 : 0} cy={still ? 26 : 0} />
          {!still && <animateMotion dur="7s" repeatCount="indefinite" rotate="0">
            <mpath href="#hd-route-path" />
          </animateMotion>}
        </g>
      </svg>
      <p><span>Stop 4</span><span>School</span></p>
    </div>
  );
}

export default function HeroDashboards() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Start the live updates a moment after load so they don't compete with first paint and hydration.
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setStarted(true), 3500);
    return () => clearTimeout(t);
  }, []);
  const [live, setLive] = useState(() => initialLive(0));
  const tick = useRef(3);
  const rail = useRef(null);
  const d = dashboards[index];
  // Until the effect below resets the live state, fall back to the new role's defaults.
  const { vals: values, feed } = live.role === index ? live : initialLive(index);

  useEffect(() => {
    setLive(initialLive(index));
    tick.current = 3;
    const pill = rail.current?.children[index];
    if (pill && rail.current.scrollWidth > rail.current.clientWidth) {
      rail.current.scrollTo({ left: pill.offsetLeft - rail.current.clientWidth / 2 + pill.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
  }, [index, reduce]);

  // Rotate through roles.
  useEffect(() => {
    if (reduce || paused || !started) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % dashboards.length), ROLE_MS);
    return () => clearTimeout(t);
  }, [index, paused, reduce, started]);

  // Live ticks: nudge counters and push new activity.
  useEffect(() => {
    if (reduce || !started) return undefined;
    const t = setInterval(() => {
      if (document.hidden) return;
      const cur = dashboards[index];
      const n = tick.current++;
      setLive((prev) => {
        if (prev.role !== index) return prev;
        return {
          role: index,
          vals: prev.vals.map((v, i) => (cur.kpis[i].step ? nudge(cur.kpis[i], v) : v)),
          feed: [{ f: cur.feed[n % cur.feed.length], id: `${index}-${n}` }, ...prev.feed].slice(0, 3),
        };
      });
    }, TICK_MS);
    return () => clearInterval(t);
  }, [index, reduce, started]);

  const RoleIcon = d.icon;

  return (
    <div
      className="hx-visual hd"
      onMouseEnter={() => { setPaused(true); setStarted(true); }}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hx-orbit" aria-hidden="true"><i /><i /><i /></div>

      <div className="hd-rail" role="tablist" aria-label="Role dashboards" ref={rail}>
        {dashboards.map((x, i) => {
          const Icon = x.icon;
          const active = i === index;
          return (
            <button
              key={x.slug}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="hd-panel"
              className={`hd-pill ${active ? 'is-active' : ''}`}
              onClick={() => setIndex(i)}
            >
              <Icon size={13} />
              {x.role}
              {active && !reduce && started && (
                <span className="hd-pill-progress" style={{ animationDuration: `${ROLE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }} aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      <motion.div
        className="hx-shell"
        initial={{ y: 40, scale: 0.96 }}
        animate={{ y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hx-shell-inner">
          <div className="hx-browser-bar">
            <div className="hx-dots"><span /><span /><span /></div>
            <div className="hx-browser-label">EduBridge ERP · {d.screen}</div>
            <span className="hx-live"><i /> Live preview</span>
          </div>

          <div className="hd-screen" id="hd-panel" role="tabpanel" aria-label={`${d.role} dashboard preview with sample data`}>
            <aside className="hd-side" aria-hidden="true">
              <span className="hd-side-logo">E</span>
              <LayoutDashboard size={14} className="is-on" />
              {dashboards.slice(0, 6).map((x) => <x.icon key={x.slug} size={14} />)}
            </aside>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={d.slug}
                className="hd-main"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.32, ease: 'easeOut' }}
              >
                <div className="hd-top">
                  <span className="hd-top-icon"><RoleIcon size={16} /></span>
                  <p><small>{d.role} dashboard</small><b>{d.screen}</b></p>
                  <span className="hd-search" aria-hidden="true"><Search size={11} /> Search</span>
                  <span className="hd-bell" aria-hidden="true"><Bell size={13} /><i /></span>
                </div>

                <div className="hd-kpis">
                  {d.kpis.map((k, i) => (
                    <div key={k.label} className="hd-kpi">
                      <span>{k.label}</span>
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.b
                          key={k.text || values[i]}
                          initial={{ y: 8, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -8, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          {k.text || format(values[i] ?? k.value, k.fmt, k.suffix)}
                        </motion.b>
                      </AnimatePresence>
                      {k.step ? <i className="hd-kpi-live" aria-hidden="true" /> : null}
                    </div>
                  ))}
                </div>

                <div className="hd-ai" aria-live="polite">
                  <span><BrainCircuit size={14} /></span>
                  <p><small><Sparkles size={10} /> AI insight</small><b>{d.ai[0]}</b><em>{d.ai[1]}</em></p>
                </div>

                <div className="hd-lower">
                  <div className="hd-card">
                    <p className="hd-card-title">{d.chart.title}</p>
                    <Chart chart={d.chart} still={reduce} />
                  </div>
                  <div className="hd-card">
                    <p className="hd-card-title">Live activity</p>
                    <ul className="hd-feed">
                      <AnimatePresence initial={false}>
                        {feed.map(({ f, id }) => (
                          <motion.li
                            key={id}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <i />
                            <span><b>{f[0]}</b><small>{f[1]}</small></span>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="hx-shell-footer">
            <span><Sparkles size={13} /> Sample data · tap a role above</span>
            <span>Web</span><i /><span>iOS</span><i /><span>Android</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="hd-phone"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        aria-hidden="true"
      >
        <div className="hd-phone-notch" />
        <p className="hd-phone-head"><Smartphone size={11} /> {d.role} app</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={d.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            <div className="hd-phone-stat">
              <small>{d.kpis[0].label}</small>
              <b>{d.kpis[0].text || format(values[0] ?? d.kpis[0].value, d.kpis[0].fmt, d.kpis[0].suffix)}</b>
            </div>
            {d.mobile.map((m, i) => (
              <span key={m} className="hd-phone-row" style={{ '--d': `${i * 0.12}s` }}>{m}<ArrowRight size={10} /></span>
            ))}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="hd-caption">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={d.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <b>{d.role}:</b> {d.summary}{' '}
            <Link href={`/roles/${d.slug}`}>See the {d.role.toLowerCase()} dashboard <ArrowRight size={13} /></Link>
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
