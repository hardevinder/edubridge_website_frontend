import { useRef, useState } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, CalendarCheck, MessageCircle, PenTool } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import LiteYouTube from '../components/LiteYouTube';
import BrochureCTA from '../components/brochure/BrochureCTA';
import { Head } from '../components/invigilation/ui';
import { defaults } from '../components/reportcard/model';
import { CardButton, usePrint, Viewer } from '../components/reportcard/Sheet';
import Studio from '../components/reportcard/Studio';
import { Collections, Contexts, Customise, Gallery, Import, Insights, MarksDemo, Reality, Remarks, Workflow } from '../components/reportcard/sections';
import { faqs, links, software } from '../data/reportCards';
import { videos } from '../data/schoolSystem';
import { openDemo, track } from '../utils/track';
import s from '../styles/ReportCards.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/custom-report-card-designer-school';
const pageUrl = `${base}${path}`;
const title = 'School Report Card Software & Custom Designer | EduBridge';
const description = 'School report card software with a custom report card designer. Marks, grades, attendance and remarks fill your own format, from Nursery to Class XII, as PDFs.';
const ogImage = '/images/og-report-card-designer.jpg';
const whatsapp = `https://wa.me/919417873297?text=${encodeURIComponent('Hi, I would like to see EduBridge report cards designed for our school.')}`;

const video = videos.find((v) => v.id === 'Mrq-GG5RZnQ');

const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge Report Card Software and Designer', alternateName: 'Custom Report Card Designer for Schools', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'School report card software', operatingSystem: 'Web', description, image: `${base}${ogImage}`, audience: { '@type': 'EducationalAudience', educationalRole: 'administrator' },
    featureList: ['Drag and resize visual designer for A4 report cards', 'School logo, headings and student photographs', 'Marks table with configurable assessment columns', 'School-defined grade bands', 'Co-scholastic grades, attendance, health details and remarks', 'Subject-wise bar charts from live marks', 'AI import of an existing PDF, Word or image format', 'Class-wise and term-wise templates that can be cloned', 'Marks, grades, attendance and remarks filled from exam records', 'Promotion status and signature lines', 'Bulk PDF generation'], provider: { '@type': 'Organization', name: 'EduBridge ERP', url: base } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${base}/`], ['Examination Management', `${base}/school-examination-management-software`], ['Report Card Software', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@context': 'https://schema.org', '@type': 'VideoObject', '@id': `${pageUrl}#video`, name: video.title, description: video.text, thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`, uploadDate: video.date, duration: `PT${Math.floor(video.sec / 60)}M${video.sec % 60}S`, embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}` },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
];

const demo = (where) => { track('cta_click', { cta: `report_card_${where}` }); openDemo(`report_card_${where}`, { enquirySource: `report-card-designer:${where}` }); };
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const heroCards = [['pre', 'little', 'Nursery'], ['middle', 'excellence', 'Middle school'], ['senior', 'senior', 'Senior secondary']];

export default function ReportCardDesignerPage() {
  const [o, setO] = useState(() => defaults('middle'));
  const [open, setOpen] = useState(null);
  const [print, printNode] = usePrint();
  const studio = useRef(null);
  const view = (x) => { setOpen(x); track('report_card_open', { design: x.design }); };
  const edit = (x) => { setOpen(null); setO((p) => ({ ...x, school: p.school, address: p.address, logo: p.logo })); setTimeout(() => studio.current.scrollIntoView(), 30); };
  const doPrint = (x) => { track('report_card_print', { design: x.design }); print(x); };
  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage} keywords={['custom report card designer for schools', 'school report card software', 'dynamic report card software', 'student report card generator', 'online report card system', 'nursery report card software', 'kindergarten progress report software', 'CBSE report card software', 'customizable report card templates']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className={`${s.mat} overflow-hidden pb-16 pt-8 md:pb-24 md:pt-10`}>
            <div className={wrap}>
              <nav aria-label="Breadcrumb" className="text-sm text-white/90"><Link href="/" className="hover:underline">Home</Link> / <Link href="/school-examination-management-software" className="hover:underline">Examination Management</Link> / <span aria-current="page" className="font-bold text-white">Report Card Software</span></nav>
              <div className="mx-auto mt-8 max-w-5xl text-center"><h1 className="text-balance text-[2.500rem] font-black leading-[1.020] tracking-tight md:text-[4.250rem]">Beautifully Designed Report Cards. Uniquely Yours.</h1>
                <p className="mt-5 text-balance text-xl font-bold leading-8 text-white">School report card software with a custom report card designer</p>
                <p className="mx-auto mt-5 max-w-3xl text-pretty text-lg leading-8 text-white/95">Create personalized, visually engaging, performance-rich report cards for every stage of education, from Nursery to Class XII, designed around your school’s identity and assessment requirements.</p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3"><a href="#studio" onClick={() => track('cta_click', { cta: 'report_card_design' })} className="btn-primary"><PenTool size={18} aria-hidden="true" /> Design Your Sample Report Card</a><button type="button" onClick={() => demo('hero')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-6 font-bold text-slate-950 hover:bg-orange-50"><CalendarCheck size={18} aria-hidden="true" /> Book a Personalized Demo</button></div>
                <label className="mx-auto mt-7 flex max-w-xl flex-col gap-2 text-base font-bold sm:flex-row sm:items-center sm:gap-4"><span className="shrink-0">See it with your name</span><input type="text" maxLength={44} value={o.school === 'Your School Name' ? '' : o.school} placeholder="Type your school’s name" onChange={(e) => setO({ ...o, school: e.target.value || 'Your School Name' })} className="h-[52px] w-full rounded-xl border-0 bg-white px-4 text-base font-semibold text-slate-950 placeholder:text-slate-600 focus:outline-none focus:ring-4 focus:ring-orange-500" /></label></div>
              <ul className={`${s.scroll} -mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 pt-3 md:mx-auto md:mt-14 md:max-w-[1060px] md:gap-0 md:overflow-visible md:px-0`}>{heroCards.map(([stage, design, name], i) => <li key={design} className={`${s.drop} w-[74vw] shrink-0 snap-center md:w-[37%] md:shrink ${i ? 'md:-ml-[5.500%]' : ''} ${i === 1 ? 'md:z-[2] md:-mt-3' : 'md:mt-8'}`} style={{ animationDelay: `${0.1 + i * 0.16}s` }}><div className={`relative max-md:!transform-none ${s[`hero${i + 1}`]}`}><CardButton lazy={false} name={name} o={{ ...defaults(stage, design), school: o.school, logo: o.logo, address: o.address }} onOpen={view} /></div></li>)}</ul>
              <p className="mt-10 text-center text-sm text-white/90">Click any card to read it full size. Students, photos and marks are fictional samples.</p>
            </div>
          </section>

          <section id="studio" ref={studio} className="scroll-mt-16 bg-[#0a2c29] py-14 text-white md:py-20" aria-labelledby="studio-title">
            <div className="mx-auto max-w-[1520px] px-3 md:px-8"><div className="mx-auto max-w-7xl px-2 md:px-0"><Head id="studio-title" dark sub="Pick a stage and make it yours. Every change appears on the page at once. This is a marketing demo with fictional students, and nothing you type is saved or sent.">Design a school report card, live</Head></div>
              <div className="mt-10"><Studio o={o} setO={setO} onOpen={view} onPrint={doPrint} /></div>
              <p className="mx-auto mt-5 max-w-4xl text-center text-sm leading-6 text-white/85">For a PDF of your version, choose Print preview, then Save as PDF. Sample PDF downloads the design as it was first drawn.</p>
              <div className="mx-auto mt-16 max-w-7xl px-2 md:px-0"><h3 className="text-2xl font-black md:text-3xl">What is a demo here, and what the real designer does</h3><div className="mt-7"><Reality /></div></div></div>
          </section>

          <section id="collections" className={`${s.desk} ${sec}`} aria-labelledby="col-title"><div className={wrap}><Head id="col-title" sub="A four-year-old and a Class XII student should not get the same page. Sections and grading follow your school’s own assessment policy.">Report cards for every stage of school</Head><div className="mt-10"><Collections o={o} onOpen={view} /></div></div></section>

          <section id="marks" className={`${s.mat} ${sec}`} aria-labelledby="marks-title"><div className={wrap}><Head id="marks-title" dark sub="Type a different mark and watch the total, grade, chart and printed page follow.">From marks entry to finished report card</Head><div className="mt-12"><MarksDemo base={o} onOpen={view} /></div></div></section>

          <section id="performance" className={`${s.desk} ${sec}`} aria-labelledby="perf-title"><div className={wrap}><Head id="perf-title" sub="Growth in words and colour for the youngest. Comparison and trends for the oldest. Change the student or term to see the figures move.">Student performance parents can understand</Head><div className="mt-10"><Insights /></div><p className="mt-5 text-sm leading-6 text-slate-700">Bar charts are built into the ERP’s report card designer. Growth lines, rings and wheels are shown as design ideas and are set up as custom work.</p></div></section>

          <section id="customise" className={sec} aria-labelledby="cus-title"><div className={wrap}><Head id="cus-title" sub="Choose an item to find it on the page.">Everything your school can configure</Head><div className="mt-10"><Customise o={o} /></div></div></section>

          <section id="import" className={`${s.desk} ${sec}`} aria-labelledby="imp-title"><div className={wrap}><Head id="imp-title" sub="You do not have to give up a format that parents already know. Slide from paper to editable.">Bring your existing report card format</Head><div className="mt-12"><Import o={o} /></div></div></section>

          <section id="templates" className={`${s.mat} ${sec}`} aria-labelledby="tpl-title"><div className={wrap}><Head id="tpl-title" dark sub="These are demonstration designs made for this page. They are not a ready-made library inside the ERP. Your own template can be built in the same spirit.">Eight report card designs to explore</Head><div className="mt-12"><Gallery o={o} onOpen={view} onEdit={edit} /></div></div></section>

          <section id="remarks" className="bg-[#0a2c29] py-16 text-white md:py-24" aria-labelledby="ai-title"><div className={wrap}><Head id="ai-title" dark sub="After a class test, EduBridge’s AI can draft a remark for each student from the marks and topic, in English, Hindi or Punjabi. The teacher edits and decides.">AI remarks that a teacher always reviews</Head><div className="mt-12"><Remarks /></div></div></section>

          <section id="workflow" className={sec} aria-labelledby="flow-title"><div className={wrap}><Head id="flow-title" sub="Names, photos and marks are entered once and used at every step, so nobody retypes them into a report card.">How a class of report cards gets made</Head><div className="mt-14"><Workflow /></div></div></section>

          <section id="software" className={`${s.desk} ${sec}`} aria-labelledby="soft-title"><div className={wrap}><Head id="soft-title" sub="The designer decides how the page looks. The software behind it makes sure nobody types a mark twice.">School report card software that fills itself in</Head>
            <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.15fr_1fr]"><ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">{software.map(([n, t]) => <li key={n} className="border-t border-slate-400 py-4"><h3 className="text-lg font-black leading-snug text-slate-950">{n}</h3><p className="mt-1.5 leading-7 text-slate-800">{t}</p></li>)}</ul>
              <div><LiteYouTube id={video.id} title={video.title} className="aspect-video w-full rounded-3xl" /><p className="mt-4 leading-7 text-slate-800">See marks entry, PDF report cards and exam comparisons in the ERP, in two minutes.</p><Link href="/case-studies/custom-report-card-school" className="mt-2 inline-flex min-h-[44px] items-center font-bold text-orange-800 underline underline-offset-4">Read how one school kept its own report card</Link></div></div></div></section>

          <section id="output" className={sec} aria-labelledby="out-title"><div className={wrap}><Head id="out-title">Sharp on paper and on a parent’s phone</Head><div className="mt-10"><Contexts o={o} onOpen={view} /></div></div></section>

          <section id="faq" className={`${s.desk} ${sec}`} aria-labelledby="faq-title"><div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions about report card software</Head><div className="mt-10 space-y-3">{faqs.map(([q, a], i) => <details key={q} className="home-faq group" open={i === 0}><summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-lg font-bold text-slate-950">{q}<span aria-hidden="true" className="text-2xl font-normal text-orange-700 transition group-open:rotate-45">+</span></summary><p className="mt-3 leading-7 text-slate-700">{a}</p></details>)}</div></div></section>

          <section className="py-16 md:py-20" aria-labelledby="rel-title"><div className={wrap}><h2 id="rel-title" className="text-2xl font-black text-slate-950 md:text-3xl">Connected to the rest of EduBridge</h2><ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{links.map(([href, n, t]) => <li key={href} className="border-t border-slate-300"><Link href={href} className="group flex items-center justify-between gap-4 py-4"><span><b className="block text-slate-950 group-hover:text-orange-800">{n}</b><span className="text-sm text-slate-600">{t}</span></span><ArrowRight size={18} className="shrink-0 text-slate-500 transition group-hover:translate-x-1" aria-hidden="true" /></Link></li>)}</ul></div></section>

          <BrochureCTA location="report_card_designer" className="pb-16 md:pb-24" demo={false} />

          <section className="bg-[#b43c0b] py-16 text-white md:py-24" aria-labelledby="cta-title"><div className={wrap}><h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.050] tracking-tight md:text-6xl">Show us the report card you use today</h2><p className="mt-6 max-w-2xl text-lg leading-8">Bring it to a demo. We will show you how it can look, print and fill itself in with EduBridge.</p><div className="mt-9 flex flex-wrap items-center gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-slate-950 px-7 font-bold hover:bg-slate-800"><CalendarCheck size={18} aria-hidden="true" /> Book a Personalized Demo</button><a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { location: 'report_card_final' })} className="inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-white px-6 font-bold hover:bg-white hover:text-slate-950"><MessageCircle size={18} aria-hidden="true" /> WhatsApp us</a></div></div></section>
        </main>
      </MotionConfig>
      <Footer />
      <Viewer o={open} onClose={() => setOpen(null)} onPrint={doPrint} onEdit={edit} />
      {printNode}
    </div>
  );
}
