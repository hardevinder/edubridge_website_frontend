import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, Check, MessageCircle, PlayCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import BrochureCTA from '../components/brochure/BrochureCTA';
import SectionNav from '../components/school-system/SectionNav';
import Videos from '../components/school-system/Videos';
import { Heading } from '../components/school-system/ui';
import WorkflowTour from '../components/cbse/WorkflowTour';
import ReportStructures from '../components/cbse/ReportStructures';
import { academics, aiSplit, erpLms, examSteps, faqs, operations, related, reportPoints, sections, videos } from '../data/cbseErp';
import { openDemo, track } from '../utils/track';
import s from '../styles/CbseErp.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/cbse-school-erp-lms';
const pageUrl = `${base}${path}`;
const ogImage = '/images/og-cbse-school-erp.jpg';
const title = 'CBSE School ERP Software with LMS | EduBridge';
const description = 'CBSE school management software with a built-in LMS: syllabus planning, AI-assisted assessment, exams, report cards and fees. Request a live demo.';

const org = { '@id': `${base}/#organization` };
const iso = (n) => `PT${Math.floor(n / 60)}M${n % 60}S`;
const schemas = [
  { '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${base}/#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  {
    '@type': 'SoftwareApplication', '@id': `${base}/#software`, name: 'EduBridge ERP + LMS', url: `${base}/`, applicationCategory: 'EducationalApplication', applicationSubCategory: 'School ERP and LMS', operatingSystem: 'Web, Android, iOS', description,
    provider: { '@type': 'Organization', ...org, name: 'EduBridge ERP', url: `${base}/`, address: { '@type': 'PostalAddress', addressLocality: 'SAS Nagar', addressRegion: 'Punjab', addressCountry: 'IN' } },
    areaServed: { '@type': 'Country', name: 'India' },
    featureList: ['Configurable terms, assessment components, grading and report cards', 'AI-assisted question papers and answer evaluation with teacher review', 'Syllabus breakup, lesson plans, assignments and LMS', 'Exam seating, invigilation, marks entry and locking'],
  },
  { '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'CBSE School ERP + LMS', item: pageUrl }] },
  ...videos.map((v) => ({ '@type': 'VideoObject', '@id': `${pageUrl}#video-${v.id}`, name: v.title, description: v.text, thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`], uploadDate: v.date, duration: iso(v.sec), embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, publisher: org })),
  { '@type': 'FAQPage', '@id': `${pageUrl}#faq`, mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

const demo = (where) => {
  track('cta_click', { cta: `cbse_erp_${where}_demo` });
  openDemo(`cbse_erp_${where}`, { product: 'School ERP', institutionGroup: 'SCHOOL', enquirySource: `cbse-school-erp-lms:${where}` });
};
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const pad = 'py-16 md:py-24';
const More = ({ href, children }) => <Link href={href} className={s.link}>{children} <ArrowRight size={15} aria-hidden="true" /></Link>;

export default function CbseSchoolErp() {
  const [pick, setPick] = useState(null);
  const watch = (id, label, dark) => (
    <a href="#videos" onClick={() => setPick({ id })} className={dark ? 'btn-secondary-dark gap-2' : 'hx-btn-light gap-2'}><PlayCircle size={18} aria-hidden="true" /> {label}</a>
  );
  return (
    <div className={`bg-white text-slate-700 ${s.page}`}>
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage} keywords={['CBSE school ERP', 'CBSE school management software', 'CBSE ERP with LMS', 'CBSE exam software', 'CBSE report card software']} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': schemas }) }} />
      <Navbar />
      <main>
        <section className={s.hero} aria-labelledby="page-title">
          <div className={`${wrap} pb-14 pt-8 md:pb-20 md:pt-10`}>
            <nav aria-label="Breadcrumb" className="mb-8 text-sm font-semibold text-slate-300"><Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-white">CBSE School ERP + LMS</span></nav>
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.02fr] lg:gap-14">
              <div className="min-w-0">
                <h1 id="page-title" className="text-balance text-4xl font-black leading-[1.06] tracking-tight md:text-5xl lg:text-[3.5rem]">CBSE School ERP + LMS, <span className="text-amber-300">connected from syllabus to report card</span></h1>
                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-200">EduBridge is school management software for CBSE schools with a built-in LMS. Plan the syllabus, assess learning, run exams and prepare report cards, with fees, attendance and transport on the same platform.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => demo('hero')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Request a Live Demo</button>
                  <a href="#platform" className="btn-secondary-dark">Explore the Platform</a>
                </div>
                <p className="mt-6 text-slate-300">Prefer to look first? <a href="#videos" className="font-bold text-white underline decoration-amber-400 underline-offset-4">Watch the videos</a> or <a href="#brochure" className="font-bold text-white underline decoration-amber-400 underline-offset-4">get the free brochure</a>.</p>
              </div>
              <WorkflowTour />
            </div>
          </div>
        </section>

        <SectionNav sections={sections} />

        <section id="platform" className={pad} aria-labelledby="platform-title">
          <div className={wrap}>
            <Heading id="platform-title" title="One CBSE ERP with LMS, instead of separate tools" sub="CBSE schools plan by term, assess in several ways and report to parents through the year. EduBridge keeps that academic work connected to everyday administration." />
            <div className={`mt-10 grid gap-8 md:grid-cols-3 md:gap-10 ${s.rise}`}>
              {erpLms.map((x) => <div key={x.t} className="border-t-4 border-[#0b1736] pt-5"><h3 className="text-xl font-black text-[#0b1736]">{x.t}</h3><p className="mb-2 mt-2 leading-7">{x.x}</p><More href={x.href}>{x.link}</More></div>)}
            </div>
          </div>
        </section>

        <section id="academics" className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="academics-title">
          <div className={wrap}>
            <Heading id="academics-title" title="Academics and LMS that follow your syllabus" sub="Each step starts from what the step before it recorded, so teachers do not type the same topic again." className="mb-12" />
            <ol className={`${s.path} ${s.rise}`}>
              {academics.map((x) => <li key={x.t}><h3 className="text-lg font-black text-[#0b1736]">{x.t}</h3><p className="mb-2 mt-2 leading-7">{x.x}</p><More href={x.href}>{x.link}</More></li>)}
            </ol>
            <div className="mt-12">{watch('7OnB0fdPtGc', 'Watch lesson plans and tests')}</div>
          </div>
        </section>

        <section id="assessment" className={pad} aria-labelledby="assessment-title">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-16`}>
            <div>
              <Heading id="assessment-title" title="AI assistance, with the teacher in charge" sub="AI takes on the slow parts of testing. It never has the last word on a student’s marks." />
              <p className="mt-5 leading-7">Tests can run online in the app or browser, or on paper with scanned answer sheets. Students see results only after they are released.</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                {watch('jX8am6fMDHk', 'Watch answer evaluation')}
                <More href="/ai-assessment-evaluation-school">AI assessment and evaluation</More>
              </div>
            </div>
            <table className={s.duty}>
              <caption className="sr-only">What AI does and what the teacher decides</caption>
              <thead><tr><th scope="col"><span className="sr-only">Task</span></th><th scope="col">What AI does</th><th scope="col">What the teacher does</th></tr></thead>
              <tbody>{aiSplit.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td data-label="AI">{b}</td><td data-label="Teacher">{c}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section id="exams" className={`bg-[#0b1736] ${pad}`} aria-labelledby="exams-title">
          <div className={wrap}>
            <Heading dark id="exams-title" title="Examination management, from date sheet to results" sub="Marks entry is one step of six. Open any step to see how it works." className="mb-10" />
            <ol className={s.exam}>
              {examSteps.map(([t, x, h], i) => <li key={t}><Link href={h}><small>Step {i + 1}</small><b>{t} <ArrowRight size={17} aria-hidden="true" /></b><span className="mt-1 block leading-7 text-slate-300">{x}</span></Link></li>)}
            </ol>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {watch('JGlX1PpvmOI', 'Watch exam seating and duties', true)}
              <Link href="/school-examination-management-software" className="inline-flex min-h-[44px] items-center gap-2 px-2 font-bold text-white underline decoration-amber-400 underline-offset-4">Explore exam management <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section id="report-cards" className={`bg-[#f4f6fb] ${pad}`} aria-labelledby="report-title">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16`}>
            <div className="min-w-0">
              <Heading id="report-title" title="Report cards for every stage of school" sub="Design the format once for each class group. Marks, grades and attendance come from the records your staff already keep." />
              <ul className="mt-6 grid gap-3">{reportPoints.map((x) => <li key={x} className="flex gap-3 leading-7"><Check size={20} className="mt-1 shrink-0 text-[#cc4a10]" aria-hidden="true" />{x}</li>)}</ul>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/custom-report-card-designer-school" className="btn-primary">Open the report card designer <ArrowRight size={17} aria-hidden="true" /></Link>
                {watch('Mrq-GG5RZnQ', 'Watch marks to report card')}
              </div>
              <p className="mt-7 border-t border-slate-300 pt-5 leading-7">Have a board result file? The <Link href="/cbse-analyzer" className={s.link}>free CBSE Result Analyzer</Link> summarises official Class 10 and Class 12 result files.</p>
            </div>
            <ReportStructures />
          </div>
        </section>

        <section id="operations" className={pad} aria-labelledby="operations-title">
          <div className={wrap}>
            <Heading id="operations-title" title="The rest of the school, on the same records" sub="Academics are only part of the day. These departments use the same student and staff details." />
            <ul className={`mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4 ${s.rise}`}>
              {operations.map(([t, x, h]) => <li key={h} className="border-t border-slate-300 py-5"><h3><Link href={h} className={`${s.link} text-lg`}>{t}</Link></h3><p className="mt-1 leading-7">{x}</p></li>)}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="button" onClick={() => demo('operations')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Request a Live Demo</button>
              <More href="/modules">Browse all modules</More>
            </div>
          </div>
        </section>

        <section id="videos" className={`bg-[#071026] ${pad}`} aria-labelledby="videos-title">
          <div className={wrap}>
            <Heading dark id="videos-title" title="Watch the academic workflows in EduBridge" sub="Product demonstrations of assessment, exams and report cards. Nothing loads from YouTube until you press play." className="mb-10" />
            <Videos videos={videos} pick={pick} />
          </div>
        </section>

        <section id="brochure" className="pt-16">
          <BrochureCTA location="cbse_erp_page" />
        </section>

        <section id="faq" className={pad} aria-labelledby="faq-title">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16`}>
            <div className="lg:sticky lg:top-40 lg:self-start">
              <Heading id="faq-title" title="Questions CBSE schools ask" />
              <p className="mt-4 leading-7">Something else? <Link href="/contact" className={s.link}>Ask our team</Link></p>
            </div>
            <div className="grid content-start gap-3">
              {faqs.map((f, i) => (
                <details key={f.q} className="home-faq group" open={i === 0}>
                  <summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-[#cc4a10] transition group-open:rotate-90" aria-hidden="true" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
              <h3 className="mt-8 font-black text-[#0b1736]">Related pages</h3>
              <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">{related.map(([h, l]) => <li key={h}><Link href={h} className={s.link}>{l}</Link></li>)}</ul>
            </div>
          </div>
        </section>

        <section className="bg-[#0b1736] py-16 text-white md:py-20" aria-labelledby="demo-title">
          <div className={`${wrap} grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]`}>
            <Heading dark id="demo-title" title="Bring your syllabus and report card format" sub="We will show you how your CBSE school’s own terms, exams and report cards can be set up in EduBridge." />
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <button type="button" onClick={() => demo('final')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Request a Live Demo</button>
              <a href="https://wa.me/919417873297" target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { source: 'cbse_erp_final' })} className="btn-secondary-dark gap-2"><MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
