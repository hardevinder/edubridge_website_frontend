import { useEffect, useReducer, useState } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { CalendarCheck, Download, MessageCircle, Phone, SlidersHorizontal } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import LiteYouTube from '../components/LiteYouTube';
import { BrochurePairCTA } from '../components/brochure/BrochureCTA';
import { Head } from '../components/invigilation/ui';
import { Command, Evidence, Hero, Profile } from '../components/appraisal/Overview';
import { Analytics, Insights, Journey, Studio } from '../components/appraisal/Studio';
import { ReportStudio, startBrand } from '../components/appraisal/Report';
import { Compare, Flow, Kinds, Privacy, Roles } from '../components/appraisal/People';
import { initial, reducer } from '../components/appraisal/store';
import { faqs } from '../data/appraisal';
import { openDemo, track } from '../utils/track';
import s from '../styles/Appraisal.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/teacher-performance-appraisal-software';
const pageUrl = `${base}${path}`;
const title = 'Teacher Performance & Appraisal Software | EduBridge ERP';
const description = 'Build evidence-based teacher appraisals with configurable weightage, academic activity records, AI-assisted insights and professional PDF reports.';
const ogImage = '/images/og-teacher-appraisal.jpg';
const whatsapp = `https://wa.me/919417873297?text=${encodeURIComponent('Hi, I would like to see EduBridge teacher performance and appraisal for our institution.')}`;

const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge Teacher Performance and Appraisal', url: pageUrl, applicationCategory: 'BusinessApplication', applicationSubCategory: 'Teacher performance appraisal software', operatingSystem: 'Web, Android, iOS', description, publisher: { '@id': `${base}/#organization` }, featureList: ['Nine factors scored from everyday ERP records', 'Configurable weightage that must total 100%', 'Evidence and calculation shown for each factor', 'Evidence coverage and provisional status', 'Dated exceptions for leave, training and official duty', 'AI-assisted growth insight', 'A4 PDF performance report', 'Teachers see their own record on web and app'] },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${base}/`], ['Modules', `${base}/modules`], ['Teacher Performance', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
];

const demo = (where) => { track('cta_click', { cta: `tpa_${where}` }); openDemo(`tpa_${where}`, { enquirySource: `teacher-appraisal:${where}` }); };
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const ghost = 'inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 font-bold ring-1 ring-inset ring-white/70 hover:bg-white/10';

export default function TeacherAppraisalPage() {
  const [st, act] = useReducer(reducer, null, initial);
  const [on, setOn] = useState('PLN'); const [brand, setBrand] = useState(startBrand);
  const pdf = () => track('tpa_sample_pdf');
  // On smaller laptops the WhatsApp button would sit on the demo controls, so it steps aside there.
  useEffect(() => {
    const c = document.documentElement.classList; const seen = new Set(); const narrow = window.matchMedia('(max-width: 1439px)');
    const set = () => c.toggle('studio-in-view', narrow.matches && seen.size > 0);
    const io = new IntersectionObserver((list) => { for (const e of list) seen[e.isIntersecting ? 'add' : 'delete'](e.target); set(); }, { rootMargin: '-55% 0px 0px 0px' });
    document.querySelectorAll('main [data-nosnippet]').forEach((x) => io.observe(x)); narrow.addEventListener('change', set);
    return () => { io.disconnect(); narrow.removeEventListener('change', set); c.remove('studio-in-view'); };
  }, []);
  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage} keywords={['teacher performance appraisal software', 'teacher appraisal software for schools', 'faculty performance appraisal software', 'teacher evaluation software India', 'teacher performance management system', 'college faculty appraisal software', 'school HR appraisal management system']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main className={s.page}>
          <Hero st={st} onDemo={() => demo('hero')} onTry={() => track('cta_click', { cta: 'tpa_explore' })} />

          <section id="dashboard" className={`${s.tint} ${sec}`} aria-labelledby="dash-title">
            <div className={wrap}><Head id="dash-title" sub="A working sample with a fictional school and college. Change a filter and every figure follows. Nothing you enter is saved or sent.">The principal’s view of the whole staff room</Head><div className="mt-10"><Command st={st} act={act} /></div></div>
          </section>

          <section id="profile" className={sec} aria-labelledby="prof-title">
            <div className={wrap}><Head id="prof-title" sub="A science mentor, a sports organiser and a reading teacher do not contribute in the same way. Their records should not look the same either.">Every teacher has a different strength</Head><div className="mt-10"><Profile st={st} act={act} /></div></div>
          </section>

          <section id="evidence" className={`bg-[#f1ede4] ${sec}`} aria-labelledby="ev-title">
            <div className={wrap}><Head id="ev-title" sub="Pick a part of the work, then read the records behind it. Student results appear next to their context, as one factor among several.">Open any score and see the evidence</Head><div className="mt-10"><Evidence st={st} act={act} on={on} setOn={setOn} onOpen={(factor) => track('tpa_demo_evidence', { factor })} /></div></div>
          </section>

          <section id="weightage" className={`${s.dark} ${sec}`} aria-labelledby="st-title">
            <div className={wrap}><Head id="st-title" dark sub="Move a slider. The wheel, the coverage and the sample score change with it.">Your institution decides what counts, and how much</Head><div className="mt-10"><Studio st={st} act={act} onPolicy={(policy) => track('tpa_demo_policy', { policy })} /></div></div>
          </section>

          <section id="analytics" className={`${s.tint} ${sec}`} aria-labelledby="an-title">
            <div className={wrap}><Head id="an-title" sub="Each chart compares a teacher with their own earlier months.">Progress over a session, not a snapshot</Head><div className="mt-10"><Analytics st={st} act={act} /></div></div>
          </section>

          <section id="insights" className={sec} aria-labelledby="ai-title">
            <div className={wrap}><Head id="ai-title" sub="AI prepares the first draft of an appraisal conversation. The reviewer edits it, and nothing is used until a person has read it.">AI helps you prepare. People decide.</Head><div className="mt-10"><Insights st={st} act={act} /></div></div>
          </section>

          <section id="journey" className={`bg-[#f1ede4] ${sec}`} aria-labelledby="jo-title">
            <div className={wrap}><Head id="jo-title" sub="Take a sample teacher through all eight steps. Approved leave, official duty and missing entries are dealt with before anyone talks about a score.">A fair appraisal, step by step</Head><div className="mt-10"><Journey st={st} act={act} onStep={(step) => track('tpa_demo_step', { step })} onDone={() => track('tpa_demo_done')} /></div>
              <div className="mt-10"><button type="button" onClick={() => demo('journey')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a Personalized Demo</button></div></div>
          </section>

          <section id="report" className={`bg-[#e3e5e6] ${sec}`} aria-labelledby="re-title">
            <div className={wrap}><Head id="re-title" sub="Three A4 pages for the appraisal meeting. Add your name, logo and colour, then print it or download the sample.">A report worth signing</Head><div className="mt-10"><ReportStudio st={st} act={act} brand={brand} setBrand={setBrand} onPrint={() => track('tpa_demo_print')} onPdf={pdf} /></div></div>
          </section>

          <section id="school-college" className={sec} aria-labelledby="ki-title">
            <div className={wrap}><Head id="ki-title">School teachers and college faculty do different work</Head><div className="mt-8"><Kinds st={st} act={act} /></div></div>
          </section>

          <section id="roles" className={`${s.tint} ${sec}`} aria-labelledby="ro-title">
            <div className={wrap}><Head id="ro-title">The same records, seen by four people</Head><div className="mt-8"><Roles st={st} act={act} onPick={(role) => track('tpa_demo_role', { role })} /></div></div>
          </section>

          <section id="erp" className={`${s.dark} ${sec}`} aria-labelledby="erp-title">
            <div className={wrap}><Head id="erp-title" dark sub="Attendance marked in the morning, a diary posted after class, a substitution published at nine. The profile is built from work that is already recorded.">Connected everywhere. No duplicate data entry.</Head><div className="mt-10"><Flow st={st} /></div></div>
          </section>

          <section id="video" className={sec} aria-labelledby="vi-title">
            <div className={`${wrap} grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.3fr]`}><div><Head id="vi-title">See the real screen</Head><p className="mt-5 text-lg leading-8">This walkthrough of the Principal Dashboard opens the Teacher Performance Board in the ERP, with its evidence coverage, teaching records and score adjustments. It uses a demo school.</p><Link href="/roles/principal" className="mt-4 inline-flex min-h-[44px] items-center font-bold text-[var(--main)] underline underline-offset-4">More about the principal dashboard</Link></div><LiteYouTube id="c3UYCTGikMM" title="EduBridge Principal Dashboard walkthrough with the Teacher Performance Board" className="aspect-video w-full rounded-3xl" /></div>
          </section>

          <section id="compare" className={`${s.tint} ${sec}`} aria-labelledby="co-title">
            <div className={wrap}><Head id="co-title">What changes in the appraisal meeting</Head><div className="mt-10"><Compare /></div></div>
          </section>

          <section id="privacy" className={sec} aria-labelledby="pr-title">
            <div className={wrap}><Head id="pr-title" sub="An appraisal is personal. The login decides what opens, and people make every decision about employment.">A teacher’s record is not public</Head><div className="mt-10"><Privacy /></div></div>
          </section>

          <section id="faq" className={`${s.tint} ${sec}`} aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions principals and teachers ask</Head><div className="mt-10 space-y-3">{faqs.map(([q, a], i) => <details key={q} className="home-faq group" open={i === 0}><summary><h3>{q}</h3><span aria-hidden="true" className="text-2xl leading-none text-slate-500 transition group-open:rotate-45">+</span></summary><p>{a}</p></details>)}</div></div>
          </section>

          <BrochurePairCTA location="teacher_appraisal_page" className="bg-[var(--tint)] pb-16 md:pb-24" />

          <section className="bg-[var(--main)] py-16 text-white md:py-24" aria-labelledby="cta-title">
            <div className={wrap}><h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Bring your appraisal form. We will build it with you.</h2><p className="mt-6 max-w-2xl text-lg leading-8">In the demo we set your weightage in EduBridge and open a sample teacher’s record against it.</p>
              <div className="mt-9 flex flex-wrap items-center gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-bold text-slate-950 hover:bg-slate-100"><CalendarCheck size={18} aria-hidden="true" /> Book a Personalized Demo</button><a href="#weightage" onClick={() => track('cta_click', { cta: 'tpa_configure' })} className={ghost}><SlidersHorizontal size={18} aria-hidden="true" /> Configure Sample Appraisal</a><a href="/downloads/teacher-appraisal-report-sample.pdf" download onClick={pdf} className={ghost}><Download size={18} aria-hidden="true" /> Download Sample Appraisal Report</a><a href={whatsapp} target="_blank" rel="noopener noreferrer" className={ghost}><MessageCircle size={18} aria-hidden="true" /> WhatsApp Us</a><a href="tel:+919417873297" className={ghost}><Phone size={18} aria-hidden="true" /> +91 9417873297</a></div></div>
          </section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
