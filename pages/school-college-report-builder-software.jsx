import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { BarChart3, CalendarCheck, Download, MessageCircle, MousePointerClick } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import { Head } from '../components/invigilation/ui';
import Studio from '../components/reports/Studio';
import Sheet, { managementPdf } from '../components/reports/Sheet';
import { Access, Ask, Campuses, Changes, Desk, Flow, Hero, Library, Today } from '../components/reports/Sections';
import { setup } from '../components/reports/engine';
import { Truth } from '../components/tasks/ui';
import { faqs, path, related } from '../data/reportBuilder';
import { openDemo, track } from '../utils/track';
import s from '../styles/Reports.module.css';

const site = 'https://www.edubridgeerp.in';
const pageUrl = `${site}${path}`;
const pageTitle = 'School & College Report Builder Software | EduBridge ERP';
const description = 'Create customized student, attendance, fee, examination and management reports with interactive analytics and connected ERP data.';
const ogImage = '/images/og-report-builder.jpg';
const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: pageTitle, description, isPartOf: { '@id': `${site}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${site}${ogImage}`, inLanguage: 'en-IN' },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge ERP reports for schools and colleges', url: pageUrl, applicationCategory: 'BusinessApplication', applicationSubCategory: 'Education reporting software', operatingSystem: 'Web', description, publisher: { '@id': `${site}/#organization` }, featureList: ['Student strength and student list reports', 'Attendance registers for students and staff', 'Fee collection, dues and concession reports', 'Class, subject and teacher result analysis', 'Filters for session, class, section, dates and status', 'Excel, PDF, CSV or print, depending on the report'] },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${site}/`], ['Modules', `${site}/modules`], ['Report builder', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
];
const demo = (where) => { track('cta_click', { cta: `reports_${where}` }); openDemo(`reports_${where}`, { enquirySource: `report-builder:${where}` }); };
const use = (action) => track('report_demo', { action });
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const whatsapp = `https://wa.me/919417873297?text=${encodeURIComponent('Hi, I would like to see the reports in EduBridge ERP.')}`;
const link = 'inline-flex min-h-[44px] items-center font-bold text-[var(--main)] underline underline-offset-4';
const big = 'inline-flex min-h-[52px] items-center gap-2 rounded-xl px-6 font-bold';
const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

export default function ReportBuilderPage() {
  const [c, setC] = useState(() => setup('school', 'fees', { view: 'stacked', by2: 'head' }));
  const open = (x) => { setC(x); jump('studio'); use('open'); };
  // Below 1600 px the WhatsApp button and the analyzer link would sit on the demo controls, so they step aside there.
  useEffect(() => {
    const c = document.documentElement.classList; const seen = new Set(); const narrow = window.matchMedia('(max-width: 1599px)');
    const apply = () => c.toggle('studio-in-view', narrow.matches && seen.size > 0);
    const io = new IntersectionObserver((list) => { for (const e of list) seen[e.isIntersecting ? 'add' : 'delete'](e.target); apply(); }, { rootMargin: '-55% 0px 0px 0px' });
    document.querySelectorAll('main [data-nosnippet], main [data-enquiry]').forEach((x) => io.observe(x)); narrow.addEventListener('change', apply);
    return () => { io.disconnect(); narrow.removeEventListener('change', apply); c.remove('studio-in-view'); };
  }, []);
  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={pageTitle} exactTitle description={description} path={path} image={ogImage} keywords={['school report builder software', 'college report builder software', 'school management reporting software', 'education ERP reporting software', 'custom report generator for schools', 'school analytics dashboard', 'college management analytics', 'school MIS reporting software', 'institutional reporting software', 'education business intelligence software']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main className={s.root}>
          <Hero onDemo={() => demo('hero')} onTry={() => track('cta_click', { cta: 'reports_try' })} />
          <section id="studio" className={`${s.night} ${sec}`} aria-labelledby="st-title"><div className="mx-auto max-w-[96rem] px-3 md:px-8"><div className="px-2 md:px-0"><Head id="st-title" dark sub="Choose a report, filter it, group it and pick the columns. The figures, the chart and the table change together.">Build your first sample report</Head></div><div className="mt-10"><Studio c={c} setC={setC} track={use} onGenerate={() => { use('generate'); jump('print'); }} /></div><div className="mt-8 px-2 md:px-0"><Truth dark>This studio is a demonstration. The ERP has ready reports, each with its own filters and downloads, and the student list lets you choose columns. A single screen that builds any report, with saved templates and cross tables, is not part of the ERP today. <a href="#library" className="font-bold underline underline-offset-4">See which reports are ready</a></Truth></div></div></section>
          <section id="print" className={`${s.table} ${sec}`} aria-labelledby="pr-title"><div className={wrap}><Head id="pr-title" sub="This is the report you just made. Put your name on it, turn the page, and download it.">From the screen to the meeting table</Head><div className="mt-8"><Sheet c={c} track={use} /></div><div className="mt-10"><Truth>The files on this page are made in your browser from fictional records, and hold the same figures as the studio. In the ERP, each report has its own set of downloads: some give Excel and PDF, others CSV or print. Your letterhead is set up during the rollout. Colours, the chart choice and page direction are part of this demonstration.</Truth></div></div></section>
          <section id="desk" className={sec} aria-labelledby="de-title"><div className={wrap}><Head id="de-title" sub="Eight figures a principal or director asks for. Open one to see what it is made of.">Every total can explain itself</Head><div className="mt-10"><Desk onOpen={open} track={use} /></div><div className="mt-8"><Truth>Sample dashboard. The ERP has its own principal and role dashboards, and each person can arrange the cards on theirs.</Truth></div><p className="mt-4 flex flex-wrap gap-x-7"><Link href="/roles/principal" className={link}>The principal’s dashboard</Link><Link href="/roles/management" className={link}>The management workspace</Link></p></div></section>
          <section id="library" className={`${s.table} ${sec}`} aria-labelledby="lb-title"><div className={wrap}><Head id="lb-title" sub="We checked every type against the ERP. The list says what you can download, what you see on screen, and what is not ready made.">The report library</Head><div className="mt-10 rounded-2xl bg-white p-5 md:p-10"><Library onOpen={open} /></div></div></section>
          <section id="ai" className={`${s.night} ${sec}`} aria-labelledby="ai-title"><div className={wrap}><Head id="ai-title" dark sub="A good answer names its source. Choose a question and check the figures under it.">Ask a question, see the evidence</Head><div className="mt-10"><Ask onOpen={open} /></div><div className="mt-8"><Truth dark>The answers here are calculated on this page, without AI. In the ERP, the principal can ask the school assistant about attendance, students, fees, admissions, library and other records. It reads and links to the source. It does not design reports, and decisions stay with people.</Truth></div></div></section>
          <section id="campuses" className={sec} aria-labelledby="ca-title"><div className={wrap}><Head id="ca-title" sub="Two schools and two colleges, first as one group and then one at a time.">Reports for one campus or all of them</Head><div className="mt-10"><Campuses /></div><div className="mt-8"><Truth>In the ERP, authorised people choose one campus or all campuses, and the reports follow. Schools and colleges mixed in one table, and institutions side by side, are a demonstration.</Truth></div><p className="mt-4"><Link href="/group-of-colleges-management-software" className={link}>Software for groups of colleges</Link></p></div></section>
          <section id="access" className={`${s.table} ${sec}`} aria-labelledby="ac-title"><div className={wrap}><Head id="ac-title" sub="Choose a role, then try to open a report.">The right report for the right person</Head><div className="mt-10"><Access /></div><div className="mt-8"><Truth>Sample roles. In the ERP your administrator gives access by role and campus, and the server checks it each time. Download can be a separate permission, as it is for the student list. Hiding single columns by role is part of this demonstration.</Truth></div></div></section>
          <section id="connected" className={`${s.night} ${sec}`} aria-labelledby="co-title"><div className={wrap}><Head id="co-title" dark sub="The class teacher marks attendance and the cashier prints a receipt. The report is already written.">Nobody compiles anything</Head><div className="mt-12"><Flow /></div></div></section>
          <section id="change" className={sec} aria-labelledby="ch-title"><div className={wrap}><Head id="ch-title">The week before the management meeting</Head><Changes /></div></section>
          <section id="today" className={`${s.table} ${sec}`} aria-labelledby="to-title"><div className={wrap}><Head id="to-title">What you get, and what you saw here</Head><Today /></div></section>
          <section id="related" className={sec} aria-labelledby="re-title"><div className={wrap}><Head id="re-title">Where the figures begin</Head><ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{related.map(([h, a, t]) => <li key={h} className="border-t border-slate-400"><Link href={h} className="block py-4 hover:underline"><b className="block text-lg text-slate-950">{a}</b><span className="text-slate-700">{t}</span></Link></li>)}</ul></div></section>
          <section id="faq" className={`${s.table} ${sec}`} aria-labelledby="faq-title"><div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions about reports</Head><div className="mt-10 space-y-3">{faqs.map(([q, a], n) => <details key={q} className="home-faq group" open={n === 0}><summary><h3>{q}</h3><span aria-hidden="true" className="text-2xl leading-none text-slate-500 transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 leading-7 text-slate-700">{a}</p></details>)}</div></div></section>
          <section id="demo" className={`${s.night} ${sec}`} aria-labelledby="cta-title"><div className={wrap}><h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Bring the report you make by hand</h2><p className="mt-6 max-w-2xl text-lg leading-8 text-white/90">Show us one Excel sheet from your last meeting. We will open the ERP report closest to it, and tell you plainly if something has to be built.</p><div className="mt-8 flex flex-wrap gap-3"><button type="button" onClick={() => demo('final')} className={`${big} bg-[var(--mark)] text-slate-950 hover:bg-white`}><CalendarCheck size={19} aria-hidden="true" /> Book a Personalized Demo</button><a href="#studio" className={`${big} bg-white text-slate-950 hover:bg-slate-100`}><MousePointerClick size={19} aria-hidden="true" /> Build Your First Sample Report</a><a href="#desk" className={`${big} ring-1 ring-inset ring-white/60 hover:bg-white/10`}><BarChart3 size={19} aria-hidden="true" /> Explore Live Analytics</a><button type="button" onClick={() => { managementPdf('school'); use('management_pdf'); }} className={`${big} ring-1 ring-inset ring-white/60 hover:bg-white/10`}><Download size={19} aria-hidden="true" /> Download Sample Management Report</button></div><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-[48px] items-center gap-2 text-lg font-bold underline underline-offset-4"><MessageCircle size={20} aria-hidden="true" /> WhatsApp +91 9417873297</a></div></section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
