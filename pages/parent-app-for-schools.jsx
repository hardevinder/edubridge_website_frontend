import { useState } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, CalendarCheck, Check, Minus, Phone as PhoneIcon } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import BrochureCTA from '../components/brochure/BrochureCTA';
import { Head } from '../components/invigilation/ui';
import { Points } from '../components/smartcampus/ui';
import { AppProvider, useApp } from '../components/parentapp/context';
import Hero from '../components/parentapp/Hero';
import Simulator, { Status } from '../components/parentapp/Simulator';
import { AttendancePhone, BrandStudio, BusDemo, DayTimeline, ExamPanels, Family, FeeJourney, LearningQuestions, MessageDesk, StudentRecord } from '../components/parentapp/sections';
import * as d from '../data/parentApp';
import { openDemo, track } from '../utils/track';
import s from '../styles/ParentApp.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/parent-app-for-schools';
const pageUrl = `${base}${path}`;
const title = 'Parent App for Schools | Attendance, Fees, GPS & Results | EduBridge';
const description = 'Connect parents and schools with EduBridge Parent App. Access attendance, homework, fees, exam results, school notices and live bus tracking in one connected mobile app.';
const ogImage = '/images/og-parent-app.jpg';

const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge Parent App', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'School parent app', operatingSystem: 'Android, iOS', image: `${base}${ogImage}`, description, provider: { '@id': `${base}/#organization` }, areaServed: { '@type': 'Country', name: 'India' }, isPartOf: { '@type': 'SoftwareApplication', name: 'EduBridge ERP', url: `${base}/` }, featureList: d.screens.filter((x) => x.status === 'live' || x.status === 'setup').map((x) => x.label) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${base}/`], ['Parent App for Schools', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

const demo = (where) => { track('cta_click', { cta: `parent_app_${where}` }); openDemo(`parent_app_${where}`, { product: 'School ERP', institutionGroup: 'SCHOOL', enquirySource: `parent-app:${where}` }); };
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const link = 'font-bold text-slate-950 underline decoration-slate-400 underline-offset-4 hover:decoration-slate-950';

function Page() {
  const { vars } = useApp();
  const [screen, go] = useState('home');
  const show = (id) => { go(id); track('parent_app_screen', { screen: id }); document.getElementById('simulator')?.scrollIntoView(); };
  return (
    <main className={s.page} style={vars}>
      <Hero onDemo={() => demo('hero')} onTry={() => track('cta_click', { cta: 'parent_app_try' })} />

      <section id="simulator" className={`${s.brandBg} scroll-mt-16 py-14 md:py-20`} aria-labelledby="sim-title">
        <div className={wrap}><Head id="sim-title" dark sub="This is an interactive product demonstration with fictional data. Nothing is installed and no school’s records are connected.">Use the school parent app, right here</Head><div className="mt-10"><Simulator screen={screen} go={go} onDemo={() => demo('simulator')} /></div></div>
      </section>

      <section id="family" className={`${s.tintBg} ${sec}`} aria-labelledby="fam-title">
        <div className={wrap}><Head id="fam-title" sub="The school links brothers and sisters once. After that, a parent changes child with one tap and without a second account. Switch here and every phone on this page follows.">One app for all your children</Head><div className="mt-12"><Family /></div></div>
      </section>

      <section id="day" className={sec} aria-labelledby="day-title">
        <div className={wrap}><Head id="day-title" sub="Six alerts and two quick looks. That is a whole school day, on one phone.">A day with a connected parent</Head><div className="mt-14"><DayTimeline show={show} /></div></div>
      </section>

      <section id="student-360" className={`${s.tintBg} ${sec}`} aria-labelledby="s360-title">
        <div className={wrap}><Head id="s360-title" sub="Marks alone never tell the full story. Attendance, homework, teacher feedback, achievements and health sit beside them.">See the whole child, not just the score</Head><div className="mt-10"><StudentRecord /></div><p className="mt-6 leading-7 text-slate-700">School leaders see this as one timeline in the <Link href="/student-360-view" className={link}>Student 360° View</Link>.</p></div>
      </section>

      <section id="attendance" className={sec} aria-labelledby="att-title">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20`}>
          <div><Head id="att-title" sub="The teacher marks the register. The family is told as soon as it is saved.">A school attendance app parents actually read</Head>
            <Points className="mt-8" items={[['A month at a glance', 'Present, absent, leave and holidays on one calendar, with the percentage and totals.'], ['An alert when it is marked', 'The notification carries the status, so a parent can act on an absence straight away.'], ['Leave without a paper note', 'Send dates and a reason from the app, then follow the request until it is approved.']]} />
            <p className="mt-6 leading-7 text-slate-700">Tap a red or amber day to see what happened. For the school’s side, see <Link href="/school-attendance-management-software" className={link}>attendance management</Link>.</p></div>
          <AttendancePhone />
        </div>
      </section>

      <section id="fees" className="scroll-mt-20 bg-slate-100 py-16 md:py-24" aria-labelledby="fee-title">
        <div className={`${wrap} grid items-start gap-12 xl:grid-cols-[.8fr_1.2fr] xl:gap-16`}>
          <div><Head id="fee-title" sub="Parents see what is due, for what, and by when. Your accounts team answers fewer calls.">School fees, from due date to receipt</Head>
            <Points className="mt-8 [&>div]:border-slate-300" items={[['A clear breakdown', 'Each fee head, transport fees and any previous balance are listed separately.'], ['Pay from the phone', 'Online payment runs through the payment gateway your school has connected.'], ['Receipts that stay', 'Every payment has a PDF receipt, including payments made at the counter.'], ['A confirmation', 'The family is notified when the payment is recorded.']]} />
            <p className="mt-6 leading-7 text-slate-700">Built on EduBridge <Link href="/school-fee-management-software" className={link}>fee management</Link>.</p></div>
          <FeeJourney />
        </div>
      </section>

      <section id="bus" className={`${s.brandBg} ${sec} text-white`} aria-labelledby="bus-title">
        <div className={wrap}>
          <Head id="bus-title" dark sub="Watch the bus come closer, get an alert near your stop and hear about delays from the school.">A school bus tracking app for calmer mornings</Head>
          <div className="mt-10"><BusDemo /></div>
          <div className="mt-8 grid gap-6 leading-7 text-white/90 md:grid-cols-2"><p><b className="text-white">What families see:</b> the assigned bus, its live position while the driver shares the trip, pickup and drop stops, distance alerts and delay notices. The app does not guess an arrival time. Driver details stay with the transport team.</p><p><b className="text-white">What it needs:</b> live GPS depends on your school’s transport setup, including routes, stops and drivers sharing trips. See <Link href="/modules/live-bus-tracking" className="font-bold underline underline-offset-4">live bus tracking</Link> and <Link href="/school-college-transport-management-software" className="font-bold underline underline-offset-4">transport management</Link>.</p></div>
        </div>
      </section>

      <section id="learning" className={sec} aria-labelledby="learn-title">
        <div className={wrap}><Head id="learn-title" sub="The app is connected to the EduBridge LMS, so the answers come from the teacher’s own plan, diary and assignments.">Six questions parents no longer need to phone in</Head><div className="mt-12"><LearningQuestions /></div><p className="mt-8 leading-7 text-slate-700">See what teachers and students use in the <Link href="/lms" className={link}>AI-powered LMS</Link>.</p></div>
      </section>

      <section id="exams" className={`${sec} border-t border-slate-200`} aria-labelledby="exam-title">
        <div className={wrap}>
          <Head id="exam-title" sub="A mark says how much. The feedback beside it says what to do next.">Results a family can act on</Head><div className="mt-12"><ExamPanels /></div>
          <p className="mt-10 max-w-3xl leading-7 text-slate-700">In EduBridge, AI can help a teacher check answers and draft strengths, gaps and practice for each topic. The teacher reviews it, and nothing reaches a family until it is released. Read about <Link href="/ai-assessment-evaluation-school" className={link}>AI assessment</Link>, <Link href="/school-examination-management-software" className={link}>examination management</Link>, <Link href="/custom-report-card-designer-school" className={link}>report card software</Link> and <Link href="/exam-result-analysis-software" className={link}>result analytics</Link>.</p>
        </div>
      </section>

      <section id="communication" className="scroll-mt-20 bg-slate-100 py-16 md:py-24" aria-labelledby="com-title">
        <div className={wrap}>
          <Head id="com-title" sub="Important news should not depend on scrolling back through a busy WhatsApp group, a slip in a school bag or a phone call.">One place for everything the school says</Head>
          <div className="mt-10 rounded-[2rem] bg-white p-5 md:p-9"><MessageDesk show={show} /></div>
          <p className="mt-6 max-w-3xl leading-7 text-slate-700">Teachers and families write to each other in the school’s own app, and no phone number is shown. See who can message whom in <Link href="/secure-school-chat-app" className={link}>secure school chat</Link>.</p>
        </div>
      </section>

      <section id="brand" className={`${s.brandBg} ${sec} text-white`} aria-labelledby="brand-title">
        <div className={wrap}>
          <Head id="brand-title" dark sub="Families should see your name on their phone, not a software company’s. EduBridge builds school apps with your name, logo, icon, splash screen and colours.">Your School. Your Brand. Your App.</Head>
          <div className="mt-10"><BrandStudio /></div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"><button type="button" onClick={() => demo('brand')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-bold text-slate-950 hover:bg-slate-100">Get Your School’s Branded App</button><Link href="/branded-mobile-apps-for-schools-colleges" className="font-bold underline underline-offset-4">About branded mobile apps</Link></div>
          <p className="mt-5 text-sm leading-6 text-white/85">Branded apps are subject to your subscription and the deployment arrangements agreed with you.</p>
        </div>
      </section>

      <section id="campus" className={sec} aria-labelledby="cam-title">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
          <div><Head id="cam-title" sub="The parent app is the family’s side of EduBridge Smart Campus.">Part of a smarter campus</Head><p className="mt-6"><Link href="/smart-campus" className={link}>Explore Smart Campus</Link></p><p className="mt-6 border-t border-slate-200 pt-5 text-sm leading-6 text-slate-700"><b>Scoped implementation:</b> confirmed with your institution before work starts, and not part of a standard setup.</p></div>
          <ul>{d.campus.map(([t, status, x]) => <li key={t} className="border-t border-slate-200 py-5 last:border-b"><div className="flex flex-wrap items-center gap-3"><h3 className="text-lg font-black text-slate-950">{t}</h3><Status status={status} /></div><p className="mt-1.5 leading-7 text-slate-700">{x}</p></li>)}</ul>
        </div>
      </section>

      <section id="benefits" className={`${s.tintBg} ${sec}`} aria-labelledby="ben-title">
        <div className={wrap}><Head id="ben-title">What changes, and for whom</Head><div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{d.stakeholders.map(([who, items], i) => <Reveal key={who} delay={i * 0.06}><h3 className="border-b-2 border-[var(--b2)] pb-3 text-xl font-black text-slate-950">{who}</h3><ul>{items.map((x) => <li key={x} className="border-b border-slate-300 py-3 leading-6 text-slate-800">{x}</li>)}</ul></Reveal>)}</div></div>
      </section>

      <section id="privacy" className="scroll-mt-20 bg-slate-950 py-16 text-white md:py-24" aria-labelledby="sec-title">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}><div><Head id="sec-title" dark sub="A parent app holds information about children. Who can see what is the first thing we set up, not the last.">Private by role, controlled by the school</Head><p className="mt-6"><Link href="/privacy-policy" className="font-bold underline underline-offset-4">Read our privacy policy</Link></p></div><Points dark items={d.security} className="md:grid md:grid-cols-2 md:gap-x-10" /></div>
      </section>

      <section id="compare" className={sec} aria-labelledby="cmp-title">
        <div className={wrap}><Head id="cmp-title">Traditional school communication and the EduBridge Parent App</Head>
          <table className="mt-10 w-full text-left"><thead className="hidden md:table-header-group"><tr className="border-b-2 border-slate-950"><th scope="col" className="w-[18%] py-3 pr-6">What</th><th scope="col" className="w-[38%] py-3 pr-6 text-slate-600">Traditional way</th><th scope="col" className="py-3">EduBridge Parent App</th></tr></thead><tbody>{d.compare.map(([w, a, b]) => <tr key={w} className="block border-b border-slate-200 py-4 align-top leading-7 md:table-row md:py-0"><th scope="row" className="block font-black text-slate-950 md:table-cell md:py-4 md:pr-6">{w}</th><td className="block text-slate-600 md:table-cell md:py-4 md:pr-6"><Minus size={16} className="mr-2 inline text-slate-500" aria-hidden="true" /><span className="sr-only">Traditional: </span>{a}</td><td className="block font-semibold text-slate-950 md:table-cell md:py-4"><Check size={17} className="mr-2 inline text-[var(--b2)]" aria-hidden="true" /><span className="sr-only">EduBridge: </span>{b}</td></tr>)}</tbody></table>
          <p className="mt-5 text-sm leading-6 text-slate-600">What is available depends on the modules your school switches on.</p></div>
      </section>

      <section id="faq" className="scroll-mt-20 bg-slate-50 py-16 md:py-24" aria-labelledby="faq-title">
        <div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions schools ask about the parent app</Head><div className="mt-10 space-y-3">{d.faqs.map((f, i) => <details key={f.q} className="home-faq group" open={i === 0}><summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-orange-700 transition group-open:rotate-90" aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div></div>
      </section>

      <BrochureCTA location="parent_app_page" className="pt-16" demo={false} />

      <section className="py-16" aria-labelledby="rel-title">
        <div className={wrap}><Head id="rel-title">What the app is connected to</Head><ul className="mt-8 grid gap-x-12 md:grid-cols-2">{d.related.map(([href, t, x]) => <li key={href} className="border-t border-slate-200"><Link href={href} className="group flex items-center justify-between gap-4 py-4"><span><b className="block text-slate-950 group-hover:text-orange-800">{t}</b><span className="leading-6 text-slate-600">{x}</span></span><ArrowRight size={18} className="shrink-0 text-orange-700" aria-hidden="true" /></Link></li>)}</ul></div>
      </section>

      <section className="bg-[#b43c0b] py-16 text-white md:py-24" aria-labelledby="cta-title">
        <div className={wrap}><h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">See the parent app with your school’s name on it</h2><p className="mt-6 max-w-2xl text-lg leading-8">Tell us about your school. We will show you the app for families and the ERP behind it, live.</p>
          <div className="mt-9 flex flex-wrap items-center gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-slate-950 px-7 font-bold hover:bg-slate-800"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Live Demo</button><a href="#simulator" className="inline-flex min-h-[52px] items-center rounded-full bg-white px-7 font-bold text-slate-950 hover:bg-orange-50">Experience the Parent App</a><Link href="/contact" className="inline-flex min-h-[52px] items-center gap-2 px-3 font-bold underline underline-offset-4"><PhoneIcon size={17} aria-hidden="true" /> Talk to Our Team</Link></div></div>
      </section>
    </main>
  );
}

export default function ParentAppPage() {
  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage} keywords={['parent app for schools', 'school parent app', 'school mobile app', 'school communication app', 'parent teacher communication app', 'school fee payment app', 'school bus tracking app for parents', 'school homework app', 'digital school diary app', 'branded school mobile app']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user"><AppProvider><Page /></AppProvider></MotionConfig>
      <Footer />
    </div>
  );
}
