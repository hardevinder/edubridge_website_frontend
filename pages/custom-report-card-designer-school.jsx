import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Baby, CheckCircle2, FileText, GraduationCap, Layers3, Palette, Settings2, Sparkles } from 'lucide-react';
import { PrePrimaryCard, ScaledA4, SeniorCard } from '../components/ReportCardMockups';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import SEOHead from '../components/SEOHead';

const base = 'https://www.edubridgeerp.in';
const path = '/custom-report-card-designer-school';
const title = 'Custom Report Card Designer for Schools | Visual Report Card Editing | EduBridge';
const description = 'Design and customize school report cards visually with EduBridge: school branding, student profile fields, scholastic and co-scholastic layouts, grading scales, attendance, remarks, signatures, term formats and bulk PDF generation.';

const features = [
  'Visual report card editing for school-specific layouts and presentation',
  'School logo, identity, address, contact details and header customization',
  'Choose and arrange student profile fields such as class, section, roll number and admission details',
  'Flexible scholastic subject, exam component, marks, grade and total structures',
  'Separate co-scholastic activities, skills, grades and descriptive areas',
  'Custom grading scales, grade bands and result presentation rules',
  'Attendance, height, weight, blood group, teacher remarks and other supported profile information',
  'Signature areas for class teacher, co-checker, head or principal according to school format',
  'Different report card formats for Pre-Primary, Primary and higher classes',
  'Term-I, Half-Yearly, Annual and other school-defined reporting formats',
  'Dynamic subject and assessment-component handling from configured examination schemes',
  'Generate print-ready report cards and bulk student PDFs from the connected ERP data',
];

const sections = [
  {
    icon: Palette,
    title: 'Design the report card around your school identity',
    text: 'A report card is also an official school document. EduBridge supports school-specific presentation so the report can reflect the institution logo, school name, address, contact information, session details, headings and other approved branding rather than forcing every school into one fixed design.',
  },
  {
    icon: Layers3,
    title: 'Control scholastic and co-scholastic presentation',
    text: 'Schools can present academic subjects, exam components, marks and grades separately from co-scholastic activities and skills. This supports different evaluation structures across classes while keeping the final report clear for students and parents.',
  },
  {
    icon: Settings2,
    title: 'Adapt fields, grades and sections without rebuilding the whole workflow',
    text: 'Report formats can include the student information and result sections a school actually needs, including attendance, remarks, grading scales, signatures and declaration details. The goal is to make routine format changes manageable while keeping marks and student data connected with the ERP.',
  },
  {
    icon: FileText,
    title: 'Generate consistent print-ready results at scale',
    text: 'Once the format and examination rules are configured, schools can generate report cards from centralized student and marks data instead of manually preparing separate documents. This helps maintain consistency across a class, section or larger result cycle.',
  },
];

const faqs = [
  { q: 'Can a school customize the report card format in EduBridge?', a: 'Yes. EduBridge supports school-specific report card formats, including branding, student information, academic and co-scholastic sections, grades, attendance, remarks, signatures and other supported layout elements.' },
  { q: 'Does EduBridge support visual report card editing?', a: 'EduBridge supports configurable visual report-card presentation so schools can adapt the final layout to their approved format instead of relying on a single rigid template.' },
  { q: 'Can different classes use different report card designs?', a: 'Yes. Schools may need different structures for Pre-Primary, Primary and senior classes. EduBridge can support class-appropriate report card formats and assessment structures.' },
  { q: 'Can Pre-Primary report cards use grades instead of marks?', a: 'Yes. Grade-oriented and descriptive formats can be used for appropriate classes and subjects, depending on the school examination setup.' },
  { q: 'Can scholastic and co-scholastic areas be shown separately?', a: 'Yes. Academic subjects and co-scholastic activities can be presented in separate sections so the report reflects both assessment types clearly.' },
  { q: 'Can grading scales be customized?', a: 'Yes. Schools can configure grading structures and display the relevant grading scale according to their approved result policy.' },
  { q: 'Can attendance and teacher remarks appear on the report card?', a: 'Yes. Supported report formats can include attendance, teacher remarks and other student profile or result information configured by the school.' },
  { q: 'Can the report card show school logo and contact details?', a: 'Yes. School identity information such as logo, name, address and supported contact details can be included in the report-card header.' },
  { q: 'Can report cards include signatures and declaration dates?', a: 'Yes. Formats can include designated signature areas and result declaration or result-date information as required by the school.' },
  { q: 'Can EduBridge generate report cards in bulk?', a: 'Yes. Because result data is connected with the ERP, authorized users can generate report cards for multiple students rather than creating each report manually.' },
  { q: 'Is custom report-card design connected with marks entry?', a: 'Yes. The report-card output can use marks, grades and examination components already configured and entered in the connected examination workflow.' },
  { q: 'Is this useful for CBSE and other school formats?', a: 'Yes. The flexible design is intended for institutions that need school-specific reporting structures, including CBSE-style and other configured academic formats.' },
];

const designs = [
  {
    id: 'pre', label: 'Pre-Primary', sub: 'Nursery to UKG', icon: Baby, defaultAccent: '#ec4899',
    swatches: ['#ec4899', '#8b5cf6', '#0ea5e9', '#22c55e', '#f97316'],
    points: ['Colourful, child-friendly layout', 'Development domains graded component by component', 'Pen-paper marks alongside activity grades', 'Attendance and health details (height, weight, dental, vision)', 'Grading key and class teacher’s remarks'],
  },
  {
    id: 'senior', label: 'Senior', sub: 'CBSE-style, Classes 1 to 12', icon: GraduationCap, defaultAccent: '#1e3a8a',
    swatches: ['#1e3a8a', '#7f1d1d', '#14532d', '#4c1d95', '#0f172a'],
    points: ['External and internal assessment columns (PT, HY, NSM, PAW, EI, CRD)', 'Subject totals and grades calculated automatically', 'Co-scholastic areas in a separate section', 'Subject-wise growth chart', 'Attendance, BMI, marks and percentage in one band'],
  },
];

function HeroStack() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto h-[460px] w-full max-w-[520px] sm:h-[560px]">
      <motion.div className="absolute right-0 top-0 w-[62%] rotate-6 overflow-hidden rounded-xl shadow-2xl shadow-black/60 ring-1 ring-white/10" initial={{ opacity: 0, x: 40 }} animate={reduce ? { opacity: 1, x: 0 } : { opacity: 1, x: 0, y: [0, -8, 0] }} transition={reduce ? { duration: 0.6 } : { opacity: { duration: 0.8 }, x: { duration: 0.8 }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}>
        <ScaledA4><SeniorCard /></ScaledA4>
      </motion.div>
      <motion.div className="absolute bottom-0 left-0 w-[62%] -rotate-3 overflow-hidden rounded-xl shadow-[0_30px_90px_-10px_rgba(249,115,22,.5)] ring-1 ring-white/10" initial={{ opacity: 0, x: -40 }} animate={reduce ? { opacity: 1, x: 0 } : { opacity: 1, x: 0, y: [0, 8, 0] }} transition={reduce ? { duration: 0.6 } : { opacity: { duration: 0.8, delay: 0.15 }, x: { duration: 0.8, delay: 0.15 }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 } }}>
        <ScaledA4><PrePrimaryCard /></ScaledA4>
      </motion.div>
      <span className="absolute left-[56%] top-[44%] z-10 hidden items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white shadow-xl backdrop-blur-xl sm:flex"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500"><FileText size={14} /></span>Generated from ERP marks</span>
    </div>
  );
}

function DesignGallery() {
  const [active, setActive] = useState('pre');
  const [school, setSchool] = useState('Your School Name');
  const [accents, setAccents] = useState({ pre: designs[0].defaultAccent, senior: designs[1].defaultAccent });
  const d = designs.find((x) => x.id === active);
  const accent = accents[active];
  const name = school.trim() || 'Your School Name';
  return (
    <section id="designs" className="scroll-mt-20 bg-slate-950 pb-16 text-white md:pb-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="border-t border-white/10 pt-16 md:pt-24">
          <div className="max-w-3xl">
            <span className="brand-kicker brand-kicker-dark">Sample designs</span>
            <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Try it with <span className="gradient-text">your school’s name.</span></h2>
            <p className="mt-4 leading-7 text-slate-400">Two formats schools use with EduBridge today. Switch between them, type your school’s name and pick a colour. The students and marks shown are sample data.</p>
          </div>
          <div className="mt-10 grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <div className="grid grid-cols-2 gap-2" role="tablist">
                {designs.map((x) => {
                  const I = x.icon;
                  const on = x.id === active;
                  return (
                    <button key={x.id} type="button" role="tab" aria-selected={on} onClick={() => setActive(x.id)} className={`relative rounded-2xl px-4 py-3 text-left transition ${on ? 'text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
                      {on && <motion.span layoutId="rc-tab" className="absolute inset-0 rounded-2xl border border-orange-400/40 bg-orange-500/15" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                      <span className="relative flex items-center gap-2 text-sm font-black"><I size={17} className={on ? 'text-orange-400' : ''} />{x.label}</span>
                      <span className="relative mt-0.5 block text-xs font-semibold text-slate-400">{x.sub}</span>
                    </button>
                  );
                })}
              </div>
              <label htmlFor="rc-school" className="mt-8 block text-xs font-black uppercase tracking-widest text-slate-400">School name</label>
              <input id="rc-school" value={school} maxLength={34} onChange={(e) => setSchool(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 font-bold text-white outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-500/20" />
              <p className="mt-6 text-xs font-black uppercase tracking-widest text-slate-400">Theme colour</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {d.swatches.map((c) => <button key={c} type="button" onClick={() => setAccents({ ...accents, [active]: c })} aria-label={`Use colour ${c}`} aria-pressed={accent === c} className={`h-10 w-10 rounded-full ring-offset-2 ring-offset-slate-950 transition hover:scale-110 ${accent === c ? 'ring-2 ring-white' : ''}`} style={{ background: c }} />)}
              </div>
              <ul className="mt-8 space-y-3">
                {d.points.map((p) => <li key={p} className="flex gap-3 text-sm font-semibold leading-6 text-slate-200"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-orange-400" />{p}</li>)}
              </ul>
            </div>
            <div className="relative">
              <div aria-hidden className="absolute inset-0 m-auto h-3/4 w-3/4 rounded-full blur-3xl transition-colors duration-500" style={{ background: `${accent}55` }} />
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, y: 20, rotateX: 8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }} className="relative mx-auto max-w-[640px] overflow-hidden rounded-xl shadow-2xl shadow-black/60 ring-1 ring-white/10">
                  <ScaledA4>{active === 'pre' ? <PrePrimaryCard school={name} accent={accent} /> : <SeniorCard school={name} accent={accent} />}</ScaledA4>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CustomReportCardDesignerSchool() {
  const pageUrl = `${base}${path}`;
  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
  };
  const softwareSchema = {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${base}/#software`,
    name: 'EduBridge ERP + LMS', url: base, applicationCategory: 'EducationalApplication', operatingSystem: 'Web, Android, iOS',
    description, featureList: features,
    provider: { '@type': 'Organization', name: 'EduBridge ERP', url: base },
  };
  const webPageSchema = {
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description,
    about: [{ '@type': 'Thing', name: 'Custom School Report Card Design' }, { '@type': 'Thing', name: 'Visual Report Card Editing' }], inLanguage: 'en-IN',
  };

  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} description={description} path={path} keywords={[
        'custom report card designer school','visual report card editor school','custom school report card software','report card template software school','CBSE report card generator','school report card builder','dynamic report card software','custom report card ERP'
      ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main>
        <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24">
          <div className="hero-grid absolute inset-0" />
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-orange-400/60 to-transparent" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.05fr_.95fr]">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <span className="brand-kicker brand-kicker-dark"><Sparkles size={13} className="mr-1.5" />Custom Report Cards</span>
              <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Custom Report Card Designer <span className="gradient-text">with Visual Editing for Schools</span></h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Create school-specific report cards without being locked into one rigid format. Configure branding, student information, scholastic and co-scholastic sections, grades, attendance, remarks, signatures and print-ready output while keeping the design connected with live ERP examination data.</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {['Pre-Primary, Primary & Senior formats', 'Your logo & colours', 'Print-ready A4 PDFs'].map((x) => <span key={x} className="pill-dark flex items-center gap-1.5"><CheckCircle2 size={13} className="text-orange-400" />{x}</span>)}
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary">Request Report Card Demo <ArrowRight size={18} /></Link>
                <a href="#designs" className="btn-secondary-dark">See sample designs</a>
              </div>
            </motion.div>
            <HeroStack />
          </div>
        </section>

        <DesignGallery />

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="max-w-4xl"><span className="brand-kicker">Visual report card customization</span><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Make the report card fit the school—not the other way around.</h2><p className="mt-5 text-lg leading-8 text-slate-600">Schools often have approved formats, board expectations and class-specific presentation rules. EduBridge keeps those requirements connected with the same marks, grades, attendance and student records already maintained in the ERP.</p></div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {sections.map(({icon:Icon,title,text}) => <article key={title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600"><Icon size={22}/></span><h3 className="mt-5 text-xl font-black text-slate-950">{title}</h3><p className="mt-3 leading-7 text-slate-600">{text}</p></article>)}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="max-w-3xl"><span className="brand-kicker">What can be customized</span><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">From school header to final signatures.</h2></div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {features.map((item,index) => <div key={item} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-white">{String(index+1).padStart(2,'0')}</span><p className="font-bold leading-6 text-slate-800">{item}</p></div>)}
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-16 text-white md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
              <div><span className="brand-kicker brand-kicker-dark">Connected examination workflow</span><h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">The design is only one part of result management.</h2><p className="mt-5 leading-7 text-slate-300">Connect report cards with exam scheduling, marks entry, grading, result preparation and examination workflows across the same EduBridge platform.</p></div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ['/school-exam-marks-entry-software','Marks Entry Software'],
                  ['/school-exam-scheduling-software','Exam Scheduling'],
                  ['/exam-seating-plan-software','Seating Plan Software'],
                  ['/exam-invigilation-management-software','Invigilation Management'],
                  ['/school-answer-script-management-software','Answer Script Management'],
                  ['/school-report-card-software','Report Card Software'],
                  ['/exam-result-analysis-software','Result Analysis'],
                ].map(([href,label]) => <Link key={href} href={href} className="rounded-2xl border border-white/10 bg-white/[.055] p-5 font-black hover:bg-white/[.08] hover:text-orange-300">{label}</Link>)}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-5 md:px-8"><div className="text-center"><span className="brand-kicker">FAQ</span><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Custom report card questions</h2></div><div className="mt-10 space-y-4">{faqs.map((item)=><div key={item.q} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-7"><h3 className="text-lg font-black text-slate-950">{item.q}</h3><p className="mt-3 leading-7 text-slate-600">{item.a}</p></div>)}</div></div>
        </section>
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
