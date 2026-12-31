import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, CalendarCheck, Download, Laptop, MessageSquare, Smartphone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import BrochureDownloadButton from '../components/brochure/BrochureDownloadButton';
import HeroYear from '../components/syllabus/HeroYear';
import { FeatureList, Head } from '../components/invigilation/ui';
import * as d from '../data/syllabus';
import { openDemo, track } from '../utils/track';
// Plain imports on purpose: next/dynamic can leave a section out of the server HTML when many pages build at once.
import Planner from '../components/syllabus/Planner';
import CalendarLab from '../components/syllabus/CalendarLab';
import DocumentReader from '../components/syllabus/DocumentReader';
import { Tracker, DueCheck } from '../components/syllabus/ProgressDesk';
import ApprovalDesk from '../components/syllabus/ApprovalDesk';
import { RoleDesks, WeekMatch, UnitThread } from '../components/syllabus/SidePanels';
import { socialProfiles } from '../data/social';

const base = 'https://www.edubridgeerp.in';
const path = '/ai-syllabus-breakup-school';
const pageUrl = `${base}${path}`;
const title = 'AI Syllabus Breakup & School Academic Planning | EduBridge';
const description = 'Create AI-assisted syllabus breakup, allocate teaching periods and track class-wise syllabus completion with EduBridge School ERP.';
const ogImage = '/images/og-ai-syllabus-breakup.jpg';

const schemas = [
  { '@type': 'Organization', '@id': `${base}/#organization`, name: 'EduBridge ERP', url: `${base}/`, logo: `${base}/logo.png`, email: 'info@edubridgeerp.in', telephone: '+91 94178 73297', sameAs: socialProfiles }, // same identity as the home page
  { '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  { '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge Syllabus Breakup and Monitoring', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'Syllabus management software', operatingSystem: 'Web, iOS, Android', image: `${base}${ogImage}`, description, provider: { '@id': `${base}/#organization` }, areaServed: { '@type': 'Country', name: 'India' }, featureList: [d.documentFeatures, d.approvalFeatures, d.trackFeatures, d.calendarFeatures].flat().map((f) => f[0]) },
  { '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${base}/`], ['AI Syllabus Breakup', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@type': 'FAQPage', mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

const demo = (where) => { track('cta_click', { cta: `syllabus_${where}_demo` }); openDemo(`syllabus_${where}`, { product: 'LMS', institutionGroup: 'SCHOOL', enquirySource: `syllabus:${where}` }); };
const cta = (name) => () => track('cta_click', { cta: `syllabus_${name}` });
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const link = 'font-bold text-orange-800 underline decoration-orange-300 underline-offset-4 hover:decoration-orange-700';
const twoCol = 'mt-12 md:columns-2 md:gap-12 md:divide-y-0 md:border-y-0 [&>li]:break-inside-avoid md:[&>li]:!border-t md:[&>li]:border-slate-200';

export default function SyllabusBreakupPage() {
  return (
    <div className="bg-white text-slate-700">
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage}
        keywords={['AI syllabus breakup software for schools', 'syllabus management software for schools', 'school syllabus planning software', 'AI syllabus planner', 'syllabus completion tracking software', 'syllabus monitoring software', 'academic planning software for schools', 'CBSE syllabus breakup software', 'period-wise syllabus breakup']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...x }) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className="bg-slate-950 pb-16 text-white md:pb-24"><div className={`${wrap} pt-8 md:pt-12`}>
            <nav aria-label="Breadcrumb" className="mb-7 text-sm font-semibold text-slate-300"><Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-white">AI Syllabus Breakup</span></nav>
            <h1 className="max-w-5xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-5xl lg:text-[3.6rem]">AI Syllabus Breakup &amp; Academic Planning Software for Schools</h1>
            <div className="mt-6 grid items-end gap-x-14 gap-y-7 lg:grid-cols-[1.1fr_.9fr]">
              <div><p className="text-xl font-black leading-7 text-orange-300">Plan the entire academic year. Know what has been taught.</p><p className="mt-3 max-w-2xl text-lg leading-8 text-slate-200">Transform your annual curriculum into structured, manageable teaching plans with AI. Connect syllabus breakup, teaching periods, lesson plans and syllabus completion tracking through one academic management platform.</p></div>
              <div className="flex flex-wrap items-center gap-3 lg:justify-end"><button type="button" onClick={() => demo('hero')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Live Demo</button><a href="#planner" onClick={cta('hero_try')} className="inline-flex min-h-[48px] items-center rounded-full bg-white px-6 font-bold text-slate-950 hover:bg-orange-50">Try AI Syllabus Planning</a><BrochureDownloadButton location="syllabus_hero" className="inline-flex min-h-[48px] items-center gap-2 font-bold underline decoration-orange-400 underline-offset-4"><Download size={17} aria-hidden="true" /> Download School ERP Brochure</BrochureDownloadButton></div>
            </div>
            <div className="mt-10"><HeroYear /></div>
          </div></section>

          <section className={sec} aria-labelledby="what-title"><div className={`${wrap} grid gap-12 lg:grid-cols-[1.1fr_.9fr]`}>
            <div><Head id="what-title">What is syllabus breakup software?</Head>{d.definition.map((p) => <p key={p} className="mt-5 max-w-2xl text-lg leading-8">{p}</p>)}</div>
            <dl>{d.quickFacts.map(([k, v]) => <div key={k} className="grid gap-x-6 border-t border-slate-200 py-4 sm:grid-cols-[9rem_1fr]"><dt className="font-black text-slate-950">{k}</dt><dd className="leading-7">{v}</dd></div>)}</dl>
          </div></section>

          <section id="planner" className={`${sec} bg-orange-100`} aria-labelledby="plan-title"><div className={wrap}>
            <Head id="plan-title" sub="Choose a class, your dates and the periods you get each week. The plan spreads the chapters over the days your school is open.">Try it: plan a full session in a minute</Head>
            <div className="mt-10"><Planner /></div>
            <p className="mt-6 max-w-3xl leading-7">This free planner runs in your browser with sample units and a sample holiday list. It is a calculator, not an AI service. In EduBridge, AI reads the units from your document, and the teacher sets the periods and month.</p>
          </div></section>

          <section id="document" className={`${sec} bg-orange-50`} aria-labelledby="doc-title"><div className={wrap}>
            <Head id="doc-title" sub="Upload the syllabus you already have, even a handwritten page. AI turns it into rows that the teacher can check.">From a syllabus document to a teaching plan</Head>
            <div className="mt-10"><DocumentReader /></div><FeatureList items={d.documentFeatures} className={twoCol} />
          </div></section>

          <section id="calendar" className={`${sec} bg-slate-100`} aria-labelledby="cal-title"><div className={wrap}>
            <Head id="cal-title" sub="A few closed days can push the last chapter past your target. Mark the dates and see the new finish.">See what a holiday does to your syllabus</Head>
            <div className="mt-10"><CalendarLab /></div>
            <div className="mt-12 grid gap-x-14 gap-y-8 lg:grid-cols-[.7fr_1.3fr]"><div><h3 className="text-2xl font-black text-slate-950">The academic calendar in EduBridge</h3><p className="mt-3 leading-7">The school keeps its session dates in one calendar, and teachers check it when they plan. The count above is a tool on this page. EduBridge does not calculate periods from the calendar or move a plan by itself.</p><p className="mt-4"><Link href="/modules/academic-calendar" className={link}>Academic calendar module</Link></p></div><FeatureList items={d.calendarFeatures} /></div>
          </div></section>

          <section id="monitoring" className={`${sec} bg-slate-950`} aria-labelledby="mon-title"><div className={wrap}>
            <Head id="mon-title" dark sub="Pick a class, open a subject and find the unit that is holding it back.">Know exactly how your academic session is progressing</Head>
            <div className="mt-10"><Tracker /></div>
            <div className="mt-10 grid gap-x-12 gap-y-6 text-slate-200 md:grid-cols-3">{[['Teachers record the work', 'They mark the lesson plan completed and link a worksheet and a test to the unit.'], ['The status follows', 'EduBridge reads those records and the marks. Nobody types in a percentage.'], ['Leaders follow up', 'A unit below the target stays open, so the class gets more practice first.']].map(([t, x]) => <div key={t} className="border-t-4 border-orange-500 pt-3"><h3 className="text-lg font-black text-white">{t}</h3><p className="mt-1 leading-7">{x}</p></div>)}</div>
          </div></section>
          <section className="py-14" aria-label="Monitoring features"><div className={wrap}><FeatureList items={d.trackFeatures} className={twoCol.replace('mt-12 ', '')} /></div></section>

          <section id="planned-actual" className={`${sec} bg-orange-50`} aria-labelledby="due-title"><div className={wrap}>
            <Head id="due-title" sub="A class at 40% may be on time in August and late in November. Compare what was planned by a month with what has been taught by the end of August.">Planned against taught, month by month</Head>
            <div className="mt-10"><DueCheck /></div>
            <div className="mt-10 grid gap-x-14 gap-y-6 md:grid-cols-2"><div><h3 className="text-xl font-black text-slate-950">Before an exam</h3><p className="mt-2 leading-7">Select the last month in the exam syllabus. The units still open are the ones to teach, revise or leave out of the paper. Exam dates stay in the <Link href="/school-examination-management-software" className={link}>examination module</Link> and the academic calendar.</p></div><div><h3 className="text-xl font-black text-slate-950">Read it with care</h3><p className="mt-2 leading-7">A lower figure can mean illness, a school event or a class that needed more time. It shows where to ask a question. It does not measure how well someone teaches.</p></div></div>
          </div></section>

          <section id="approval" className={`${sec} bg-slate-100`} aria-labelledby="app-title"><div className={wrap}>
            <Head id="app-title" sub="Play both sides. Submit the plan, return it with a reason, fix it and approve it.">Every plan is reviewed before the class begins</Head>
            <div className="mt-10"><ApprovalDesk /></div><FeatureList items={d.approvalFeatures} className={twoCol} />
          </div></section>

          <section id="roles" className={sec} aria-labelledby="role-title"><div className={wrap}><Head id="role-title">Four people, one syllabus plan</Head><div className="mt-8"><RoleDesks /></div></div></section>

          <section id="timetable" className={`${sec} bg-orange-100`} aria-labelledby="tt-title"><div className={`${wrap} grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]`}>
            <div><Head id="tt-title" sub="The timetable says when the class meets. The syllabus says what to teach.">Match the plan to the weekly timetable</Head><p className="mt-5 leading-7">Both use the same classes, subjects and teachers in EduBridge. The timetable shows how many periods a subject gets in a week, and the teacher uses that number when planning. The two are not calculated together automatically.</p><p className="mt-5"><Link href="/school-timetable-software" className={link}>School timetable software</Link></p></div>
            <WeekMatch />
          </div></section>

          <section id="connected" className={`${sec} bg-slate-950`} aria-labelledby="con-title"><div className={wrap}>
            <Head id="con-title" dark sub="Follow one unit from the breakup to a finished lesson and its test.">One syllabus unit, used all the way to the result</Head>
            <div className="mt-10"><UnitThread /></div>
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/ai-lesson-plan-generator-school" onClick={cta('lesson')} className="btn-primary">Explore AI Lesson Planning <ArrowRight size={17} aria-hidden="true" /></Link><Link href="/lms" onClick={cta('lms')} className="inline-flex min-h-[48px] items-center rounded-full bg-white px-6 font-bold text-slate-950 hover:bg-orange-50">Experience EduBridge LMS</Link></div>
          </div></section>

          <section id="reports" className={sec} aria-labelledby="rep-title"><div className={`${wrap} grid gap-14 lg:grid-cols-[1.25fr_.75fr]`}>
            <div><Head id="rep-title">Reports for academic review</Head><dl className="mt-8 grid gap-x-10 sm:grid-cols-2">{d.reports.map(([t, x]) => <div key={t} className="border-t border-slate-200 py-4"><dt className="font-black text-slate-950">{t}</dt><dd className="leading-7">{x}</dd></div>)}</dl></div>
            <div className="self-start rounded-3xl bg-slate-100 p-6 md:p-8"><h3 className="text-xl font-black text-slate-950">Not in EduBridge today</h3><p className="mt-2 leading-7">We would rather tell you now than in the demo.</p><ul className="mt-3">{d.notYet.map((x) => <li key={x} className="border-t border-slate-300 py-2.5 leading-6">{x}</li>)}</ul></div>
          </div></section>

          <section id="curriculum" className={`${sec} bg-orange-50`} aria-labelledby="cur-title"><div className={wrap}>
            <Head id="cur-title" sub="Schools following CBSE, CISCE or a state board enter their own syllabus, class by class. EduBridge has no board affiliation, so check your plan against the official syllabus.">Plans that fit your board and your classes</Head>
            <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">{d.stages.map(([t, c, x]) => <div key={t} className="border-t-4 border-slate-950 pt-3"><dt className="text-xl font-black text-slate-950">{t}</dt><dd><b className="text-orange-800">{c}</b><p className="mt-1 leading-7">{x}</p></dd></div>)}</dl>
            <p className="mt-8"><Link href="/cbse-school-erp-lms" className={link}>EduBridge for CBSE schools</Link></p>
          </div></section>

          <section id="devices" className={sec} aria-labelledby="dev-title"><div className={`${wrap} grid gap-12 lg:grid-cols-[.7fr_1.3fr]`}>
            <Head id="dev-title" sub="Planning needs a larger screen. Approvals and lesson updates fit on a phone.">On the web and in the staff app</Head>
            <table className="w-full text-left"><thead><tr className="align-bottom text-slate-950"><td /><th scope="col" className="pb-3 pr-3"><Laptop size={24} className="mb-1 text-orange-700" aria-hidden="true" />Web</th><th scope="col" className="pb-3"><Smartphone size={24} className="mb-1 text-orange-700" aria-hidden="true" />Android and iOS</th></tr></thead><tbody>{d.devices.map(([t, ...v]) => <tr key={t} className="border-t border-slate-200"><th scope="row" className="py-3 pr-3 font-bold text-slate-950">{t}</th>{v.map((x, i) => <td key={i} className={`py-3 pr-3 font-semibold ${x === 'No' ? 'text-slate-600' : 'text-emerald-800'}`}>{x}</td>)}</tr>)}</tbody></table>
          </div></section>

          <section id="compare" className={`${sec} bg-slate-100`} aria-labelledby="cmp-title"><div className={wrap}>
            <Head id="cmp-title" sub="A spreadsheet works for one teacher. It gets harder when a school has forty plans to follow.">Manual planning compared with EduBridge</Head>
            <table className="mt-10 w-full text-left text-sm max-[359px]:text-xs md:text-base"><thead><tr className="align-bottom"><td /><th scope="col" className="pb-3 pr-3 md:pr-8">Manual syllabus planning</th><th scope="col" className="pb-3 text-orange-800">EduBridge AI-assisted</th></tr></thead><tbody>{d.comparison.map(([k, a, b]) => <tr key={k} className="border-t border-slate-300 align-top"><th scope="row" className="w-[27%] py-3.5 pr-3 font-black text-slate-950 md:pr-8">{k}</th><td className="w-[33%] py-3.5 pr-3 leading-6 md:pr-8">{a}</td><td className="py-3.5 font-semibold leading-6 text-slate-950">{b}</td></tr>)}</tbody></table>
          </div></section>

          <section id="faq" className={sec} aria-labelledby="faq-title"><div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions about syllabus breakup</Head><div className="mt-10 space-y-3">{d.faqs.map((f, i) => <details key={f.q} className="home-faq group" open={i === 0}><summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-orange-700 transition group-open:rotate-90" aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div></div></section>

          <section className="bg-orange-50 py-16 md:py-20" aria-labelledby="hub-title"><div className={wrap}><Head id="hub-title">Works with the rest of the school</Head><div className="mt-9 grid gap-10 md:grid-cols-3">{d.hub.map(([h, l]) => <div key={h}><h3 className="text-xl font-black text-slate-950">{h}</h3><ul className="mt-3">{l.map(([href, t]) => <li key={href} className="border-t border-orange-200"><Link href={href} className="flex min-h-[48px] items-center justify-between gap-3 font-semibold text-slate-900 hover:text-orange-800">{t}<ArrowRight size={16} className="shrink-0 text-orange-700" aria-hidden="true" /></Link></li>)}</ul></div>)}</div></div></section>

          <section id="demo" className="scroll-mt-20 bg-[#b43c0b] py-16 text-white md:py-24" aria-labelledby="cta-title"><div className={wrap}>
            <h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Send us one syllabus. See it become a plan.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8">Bring a syllabus file to the demo. We will import it, correct it with you and send it for approval.</p>
            <div className="mt-9 flex flex-wrap gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-slate-950 px-7 font-bold hover:bg-slate-800"><CalendarCheck size={18} aria-hidden="true" /> Request a Free Demo</button><a href="#monitoring" onClick={cta('final_monitoring')} className="inline-flex min-h-[52px] items-center rounded-full bg-white px-7 font-bold text-slate-950 hover:bg-orange-50">Explore Academic Monitoring</a></div>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-1"><BrochureDownloadButton location="syllabus_final" className="inline-flex min-h-[44px] items-center gap-2 font-bold underline underline-offset-4"><Download size={17} aria-hidden="true" /> Download School ERP Brochure</BrochureDownloadButton><Link href="/contact" onClick={cta('final_contact')} className="inline-flex min-h-[44px] items-center gap-2 font-bold underline underline-offset-4"><MessageSquare size={17} aria-hidden="true" /> Contact EduBridge</Link></div>
          </div></section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
