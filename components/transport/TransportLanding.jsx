import { useState } from 'react';
import Link from 'next/link';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Bell, BusFront, Check, ChevronDown, Fuel, MapPinned, Navigation, RotateCcw, ShieldCheck, Smartphone, Sparkles, Users, Wallet } from 'lucide-react';
import TransportVideo from '../TransportVideo';
import FinalCTA from '../FinalCTA';
import { BrochurePairCTA } from '../brochure/BrochureCTA';
import styles from './TransportLanding.module.css';

const stops = [
  { name: 'Green Avenue', x: 90, y: 250, onboard: 4, time: '7:35 AM', message: 'Pickup recorded at Green Avenue.' },
  { name: 'Park Road', x: 230, y: 250, onboard: 9, time: '7:42 AM', message: 'Arrival alert for families at Park Road.' },
  { name: 'Lake View', x: 360, y: 160, onboard: 14, time: '7:50 AM', message: 'Pickup list updated for Lake View.' },
  { name: 'School campus', x: 510, y: 160, onboard: 0, time: '8:00 AM', message: 'Trip complete. Drop attendance recorded.' },
];
const featureIcons = [Bell, ShieldCheck, Sparkles, MapPinned, Navigation, Users, BusFront, Wallet, RotateCcw, Fuel, Smartphone];
const roleIcons = [MapPinned, Navigation, Smartphone];

function JourneyMap() {
  const [stop, setStop] = useState(0);
  const reduce = useReducedMotion();
  const current = stops[stop];
  return (
    <div className={styles.console} id="route-demo">
      <div className={styles.consoleBar}><span><span className={styles.statusDot} /> TRANSPORT CONTROL</span><small>Interactive sample</small></div>
      <div className={styles.consoleTitle}><div><small>MORNING PICKUP</small><h2>Route 07 <span>· North campus</span></h2></div><BusFront size={25} /></div>
      <div className={styles.map}>
        <svg viewBox="0 0 600 360" role="img" aria-label={`Illustrative route map. Bus at ${current.name}. Select a stop using the buttons below.`}>
          <defs><pattern id="transport-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#ffffff09" /></pattern></defs>
          <rect width="600" height="360" fill="#0c1b2c" /><rect width="600" height="360" fill="url(#transport-grid)" />
          <path d="M390 -20Q300 80 430 250T430 390" fill="none" stroke="#164e63" strokeWidth="40" opacity=".45" />
          <g fill="#18342f" stroke="#245047"><rect x="50" y="55" width="110" height="80" rx="20" /><rect x="245" y="45" width="80" height="65" rx="18" /><rect x="480" y="235" width="90" height="85" rx="18" /></g>
          <g fill="none" stroke="#25364a" strokeWidth="13"><path d="M0 190H600M180 0V360M0 310H600M465 0V360" /><path d="M30 0V360M0 30H600" /></g>
          <path d="M90 250H230L360 160H510" fill="none" stroke="#22d3ee" strokeWidth="18" opacity=".08" />
          <path d="M90 250H230L360 160H510" fill="none" stroke="#67e8f9" strokeWidth="3" strokeDasharray="7 7" />
          <g fontFamily="inherit" fontSize="10" fill="#8097ab"><text x="64" y="95">GREEN DISTRICT</text><text x="252" y="85">CITY PARK</text><text x="475" y="290">CAMPUS GROUNDS</text></g>
          {stops.map((s, i) => <g key={s.name}><circle cx={s.x} cy={s.y} r="9" fill={i <= stop ? '#fb923c' : '#0c1b2c'} stroke={i <= stop ? '#fed7aa' : '#67e8f9'} strokeWidth="3" /><text x={s.x} y={s.y + 30} textAnchor="middle" fill="#cbd5e1" fontSize="12">{s.name}</text></g>)}
          <motion.g initial={false} animate={{ x: current.x, y: current.y - 28 }} transition={{ duration: reduce ? 0 : .65, ease: 'easeInOut' }}>
            <circle r="25" fill="#fb923c" opacity=".12" /><rect x="-16" y="-17" width="32" height="30" rx="9" fill="#fb923c" /><rect x="-10" y="-11" width="20" height="11" rx="3" fill="#172033" /><circle cx="-7" cy="7" r="2" fill="white" /><circle cx="7" cy="7" r="2" fill="white" />
          </motion.g>
        </svg>
        <span className={styles.mapLabel}><Navigation size={12} /> Sample geography · simulated trip</span>
      </div>
      <div className={styles.stopButtons} aria-label="Select a sample route stop">{stops.map((s, i) => <button type="button" key={s.name} aria-pressed={i === stop} onClick={() => setStop(i)}><span>{i < stop ? <Check size={13} /> : `0${i + 1}`}</span>{s.name}</button>)}</div>
      <div className={styles.tripSummary} aria-live="polite" aria-atomic="true"><div><small>{current.time} · SAMPLE UPDATE</small><p>{current.message}</p></div><div><b>{current.onboard}</b><small>ON BOARD</small></div></div>
      <div className={styles.consoleBottom}><span><ShieldCheck size={14} /> Pickup & drop visibility</span><button type="button" onClick={() => setStop((stop + 1) % stops.length)}>{stop === 3 ? 'Replay trip' : 'Next stop'} <ArrowRight size={14} /></button></div>
    </div>
  );
}

export default function TransportLanding({ data }) {
  const [role, setRole] = useState(0);
  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={styles.container}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><span>/</span><span>School & college transport software</span></nav>
            <div className={styles.heroGrid}>
              <div>
                <span className={styles.kicker}><span className={styles.statusDot} /> THE CONNECTED CAMPUS JOURNEY</span>
                <h1>School &amp; College<br /><span>Transport Management Software</span></h1>
                <p className={styles.subtitle}>Every journey. Every student. One connected view.</p>
                <p className={styles.heroText}>EduBridge connects school bus GPS tracking, driver navigation, pickup and drop attendance, parent alerts and transport fees in one ERP for schools, colleges and universities in India.</p>
                <div className={styles.actions}><Link href="/contact" className={styles.primary}>Book a transport demo <ArrowRight size={17} /></Link><a href="#transport-video" className={styles.secondary}>Watch the walkthrough <ArrowRight size={16} /></a></div>
                <div className={styles.heroTags}><span><MapPinned size={14} /> Live GPS tracking</span><span><ShieldCheck size={14} /> Role-based access</span><span><Smartphone size={14} /> Three connected apps</span></div>
              </div>
              <div><JourneyMap /><p className={styles.demoHint}>Take the wheel: select a stop to explore the journey.</p></div>
            </div>
            <div className={styles.signalStrip}>{[[MapPinned, '01', 'Plan the route'], [Navigation, '02', 'Guide the driver'], [Bell, '03', 'Keep families informed'], [Check, '04', 'Review every trip']].map(([Icon, number, title]) => <a href="#transport-apps" key={number}><Icon size={20} /><span><small>{number} / CONNECTED WORKFLOW</small><b>{title}</b></span><ArrowRight size={15} /></a>)}</div>
          </div>
        </section>

        <section id="transport-apps" className={styles.appsSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeading}><div><span className={styles.lightKicker}>THREE APPS. ONE TRANSPORT SYSTEM.</span><h2>School bus tracking apps.<br />For admins, drivers &amp; parents.</h2></div><p>Switch perspectives to see how your transport team and families stay connected.</p></div>
            <div className={styles.appGrid}>
              <div className={styles.roleOptions}>{data.transportApps.map(([title, description], i) => { const Icon = roleIcons[i]; return <button type="button" key={title} aria-pressed={role === i} aria-controls={`transport-app-panel-${i}`} onClick={() => setRole(i)}><Icon size={23} /><span><b>{title}</b><small>{description}</small></span><ArrowRight size={19} /></button>; })}<p><ShieldCheck size={17} /> Focused information for authorized users.</p></div>
              <div aria-live="polite" aria-atomic="true">
                {data.transportApps.map(([title, description, features], i) => {
                  const RoleIcon = roleIcons[i];
                  return <div key={title} id={`transport-app-panel-${i}`} hidden={role !== i} className={styles.appPanel}>
                    <div className={styles.appPanelTop}><span className={styles.appIcon}><RoleIcon size={28} /></span><span>EDUBRIDGE / {['OPERATIONS', 'ON THE ROAD', 'FAMILY CONNECT'][i]}</span></div>
                    <h3>{title}: {description}</h3><ul>{features.map(item => <li key={item}><Check size={17} />{item}</li>)}</ul><Link href="/contact">See this app in a live demo <ArrowRight size={16} /></Link>
                  </div>;
                })}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.features} id="transport-features"><div className={styles.container}>
          <div className={styles.sectionHeading}><div><span className={styles.kicker}>BEYOND THE MOVING DOT</span><h2>Your entire transport operation.<br /><span>Connected from end to end.</span></h2></div><p>Explore tracking, attendance, expenses and the everyday details that keep your fleet running.</p></div>
          <div className={styles.featureGrid}>{data.transportSections.map((section, i) => { const Icon = featureIcons[i]; return <article key={section.title} className={`${styles.featureCard} ${i === 0 || i === 10 ? styles.wideCard : ''}`}><div className={styles.featureTop}><Icon size={24} /><span>{String(i + 1).padStart(2, '0')}</span></div><h3>{section.title}</h3><p>{section.text}</p><div className={styles.pills}>{section.bullets.map(bullet => <span key={bullet}>{bullet}</span>)}</div></article>; })}</div>
          <div className={styles.moduleLinks}>{[['live-bus-tracking', 'Live school bus GPS tracking'], ['transport-attendance', 'Bus pickup and drop attendance'], ['transport-expenses', 'Transport fuel and expense management'], ['transport-staff', 'Driver and conductor management']].map(([slug, label]) => <Link key={slug} href={`/modules/${slug}`}>{label}<ArrowRight size={16} /></Link>)}</div>
        </div></section>

        <section className={styles.appsSection} aria-labelledby="transport-evaluation-title"><div className={styles.container}>
          <div className={styles.sectionHeading}><div><span className={styles.lightKicker}>PLAN YOUR TRANSPORT SOFTWARE DEMO</span><h2 id="transport-evaluation-title">What to check before choosing<br />a school transport system.</h2></div><p>Use your own routes and daily workflows to assess the fit for your institution.</p></div>
          <div className={styles.audienceGrid}>
            <article><h3>Tracking, access and daily trips</h3><ul>
              <li><Check size={16} />Confirm the GPS source, compatible devices, connectivity requirements and location update frequency for your deployment.</li>
              <li><Check size={16} />Walk through a pickup and drop trip, including student lists, attendance, parent arrival alerts and delay notifications.</li>
              <li><Check size={16} />Check which routes, students and bus locations each authorized role can access.</li>
            </ul></article>
            <article><h3>Fees, operating costs and rollout</h3><ul>
              <li><Check size={16} />Review route charges, month-wise transport skips, student route changes and your institution’s fee adjustment policy.</li>
              <li><Check size={16} />Ask to see fuel receipts, odometer evidence, expense review and vehicle document reminders.</li>
              <li><Check size={16} />Discuss fleet size, route setup, staff training, GPS hardware or integration needs and the scope of your quote.</li>
            </ul></article>
          </div>
          <p className={styles.contextLinks}>Connect transport with your <Link href="/school-management-software">school management software</Link>, <Link href="/college-erp">college ERP</Link>, <Link href="/school-fee-management-software">student fee management</Link> and <Link href="/parent-app-for-schools">school parent app</Link>. <Link href="/contact">Request a transport demo and quote.</Link></p>
        </div></section>

        <TransportVideo />

        <section className={styles.audiences}><div className={styles.container}><span className={styles.lightKicker}>BUILT AROUND YOUR INSTITUTION</span><h2>From the school run<br />to the university network.</h2><div className={styles.audienceGrid}>{data.transportAudiences.map(([name, title, bullets]) => <article key={name}><span>{name}</span><h3>{title}</h3><ul>{bullets.map(bullet => <li key={bullet}><Check size={16} />{bullet}</li>)}</ul></article>)}</div></div></section>

        <section className={styles.faq}><div className={styles.container}><div className={styles.sectionHeading}><div><span className={styles.lightKicker}>A FEW THINGS YOU MAY BE WONDERING</span><h2>School transport software FAQs.</h2></div><p>Have a specific fleet or workflow in mind? <Link href="/contact">Talk to our team <ArrowRight size={14} /></Link></p></div><div className={styles.faqList}>{data.faqs.map(({ q, a }) => <details key={q}><summary>{q}<ChevronDown size={18} /></summary><p>{a}</p></details>)}</div></div></section>
        <BrochurePairCTA location="module_page" className="py-12" />
        <FinalCTA />
      </div>
    </MotionConfig>
  );
}
