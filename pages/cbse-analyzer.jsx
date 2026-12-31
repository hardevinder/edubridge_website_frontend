import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight, Award, BarChart3, CheckCircle2, Download, ExternalLink, FileText, Filter, GraduationCap, Layers, MessageCircle,
  PieChart, School, Sparkles, Trophy, Upload, Users,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import RequestDemoForm from '../components/RequestDemoForm';
import AnalyzerPreview from '../components/cbse/AnalyzerPreview';
import ReturnPrompt, { useAnalyzerLaunch } from '../components/cbse/ReturnPrompt';
import ResultDashboard from '../components/results/ResultDashboard';
import { track } from '../utils/track';

const base = 'https://www.edubridgeerp.in';
const path = '/cbse-analyzer';
const pageUrl = `${base}${path}`;
const title = 'Free CBSE Result Analyzer for Class 10 & 12 Schools | EduBridge';
const description = 'Free CBSE result analysis for Class 10 & 12: upload the result TXT file, see toppers, subject-wise averages, grade distribution, Excel, PPT and a topper poster.';
const WA = 'https://wa.me/919417873297?text=' + encodeURIComponent('Hi, I used the free CBSE Result Analyzer. I want to see EduBridge result analysis for our school.');

const tools = [
  { id: 'x', cls: 'Class X', href: 'https://cbse10.edubridgeerp.in', pts: ['Best five subjects percentage', 'Top 10 students and subject toppers', 'Boys vs girls subject averages'] },
  { id: 'xii', cls: 'Class XII', href: 'https://cbse12.edubridgeerp.in', pts: ['Stream detection from subject codes', 'Top students and subject toppers', 'Students 90%+ and 80–90%'] },
];

const steps = [
  [FileText, 'Keep the result TXT file ready', 'Use the official CBSE result data file for your school, in TXT format.'],
  [School, 'Open Class X or Class XII', 'Choose the analyzer for your class and enter your school’s name.'],
  [Upload, 'Upload the file', 'The analyzer reads every student, subject, mark and grade in seconds.'],
  [Download, 'Download your reports', 'Excel, CSV, PPT reports, subject pie charts and a topper poster.'],
];

const features = [
  [Trophy, 'Toppers', 'Top students on best five subjects, plus subject-wise toppers.'],
  [BarChart3, 'Subject-wise averages', 'Average marks for every subject, all students and boys vs girls.'],
  [PieChart, 'Grade distribution', 'Grade-wise counts for each subject, with pie charts to download.'],
  [Layers, 'Stream detection (XII)', 'Science, Commerce and Humanities found from subject codes.'],
  [Filter, 'Score bands', 'Lists of students scoring 90% and above, and 80% to 90%.'],
  [Download, 'Excel, CSV & PPT', 'Formatted Excel and CSV, a detailed PPT report and subject PPTs.'],
  [Award, 'Topper poster', 'A ready-to-share poster of your topper for social media and the notice board.'],
  [GraduationCap, 'Class X and XII', 'Separate analyzers built for each board class.'],
];

const faqs = [
  { q: 'Is the CBSE Result Analyzer free?', a: 'Yes. The Class X and Class XII analyzers are free to use for any CBSE school.' },
  { q: 'Which file do I need?', a: 'The official CBSE result data file for your school in TXT format. Upload it as it is; the analyzer reads the students, subjects, marks and grades from it.' },
  { q: 'Does it work for Class 10 and Class 12?', a: 'Yes. There is a separate analyzer for each. Class XII also detects the stream from subject codes.' },
  { q: 'How is the percentage calculated?', a: 'The analyzer calculates the percentage on the best five subjects and ranks students on it.' },
  { q: 'What reports can I download?', a: 'Excel and CSV result sheets, a detailed PPT report, subject-wise Excel, CSV and PPT reports, subject pie charts and a topper poster.' },
  { q: 'Can I see subject-wise toppers?', a: 'Yes. Each subject shows its toppers, along with average marks and grade distribution.' },
  { q: 'Can I compare boys and girls?', a: 'Yes. Subject-wise average marks are shown for all students together and for boys and girls separately.' },
  { q: 'Do I need to sign up?', a: 'No sign-up is needed. Open the analyzer for your class, enter your school name and upload the file.' },
  { q: 'Can we analyse our internal exams the same way?', a: 'Yes, with EduBridge ERP. PT-1, Half-Yearly and pre-board results are analysed class, student, subject and teacher-wise as soon as marks are entered, so weak students are found before the board exam.' },
  { q: 'Who makes the CBSE Result Analyzer?', a: 'EduBridge ERP, a school and college ERP company based in Mohali, Punjab. The analyzer is a free tool for schools.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#app` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, inLanguage: 'en-IN' },
  {
    '@context': 'https://schema.org', '@type': 'WebApplication', '@id': `${pageUrl}#app`, name: 'EduBridge CBSE Result Analyzer', url: pageUrl,
    applicationCategory: 'EducationalApplication', operatingSystem: 'Web browser', isAccessibleForFree: true, description,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, provider: { '@id': `${base}/#organization` },
    featureList: features.map(([, h]) => h),
  },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'CBSE Result Analyzer', item: pageUrl }] },
  { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to analyse CBSE Class 10 and 12 results', step: steps.map(([, name, text], i) => ({ '@type': 'HowToStep', position: i + 1, name, text })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

function Head2({ kicker, id, children, sub, center, dark }) {
  return (
    <Reveal className={`mb-10 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <span className={dark ? 'brand-kicker brand-kicker-dark' : 'brand-kicker'}>{kicker}</span>
      <h2 id={id} className={`mt-4 text-3xl font-black tracking-tight md:text-5xl ${dark ? 'text-white' : 'text-slate-950'}`}>{children}</h2>
      {sub && <p className={`mt-5 text-lg leading-8 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{sub}</p>}
    </Reveal>
  );
}

function ToolCards({ onLaunch, dark }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {tools.map((t) => (
        <a key={t.id} href={t.href} target="_blank" rel="noopener noreferrer" onClick={() => onLaunch(t.id)} className={`group rounded-3xl p-5 transition hover:-translate-y-1 ${dark ? 'border border-white/10 bg-white/5 hover:bg-white/10' : 'border border-orange-200 bg-white shadow-lg shadow-orange-500/10 hover:shadow-xl'}`}>
          <span className="flex items-center gap-2">
            <b className={`text-xl font-black ${dark ? 'text-white' : 'text-slate-950'}`}>{t.cls} Analyzer</b>
            <ExternalLink size={16} className="ml-auto text-orange-500" />
          </span>
          <ul className="mt-3 grid gap-1.5">
            {t.pts.map((p) => <li key={p} className={`flex items-start gap-2 text-sm font-semibold ${dark ? 'text-slate-300' : 'text-slate-600'}`}><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-orange-500" /> {p}</li>)}
          </ul>
          <span className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#cc4a10] px-5 py-3 text-sm font-bold text-white group-hover:bg-[#b8400c]">Analyse {t.cls} results free <ArrowRight size={16} /></span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}

export default function CBSEAnalyzer() {
  const launch = useAnalyzerLaunch();

  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        keywords={['CBSE result analyzer', 'CBSE result analysis', 'class 10 result analysis', 'class 12 result analysis', 'CBSE result analysis software', 'CBSE toppers list', 'CBSE board result analysis for schools', 'free CBSE result analysis tool', 'best five subjects percentage']}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className="relative overflow-hidden bg-[radial-gradient(900px_520px_at_92%_0%,rgba(249,115,22,.14),transparent_60%),radial-gradient(700px_460px_at_0%_100%,rgba(14,165,233,.1),transparent_60%),linear-gradient(180deg,#fffaf5,#fff)]">
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 md:px-8 md:pt-16 lg:grid-cols-[1fr_1fr]">
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-5 text-xs font-bold text-slate-500">
                  <Link href="/" className="hover:text-orange-700">Home</Link> <span aria-hidden="true">/</span> <span className="text-slate-700">CBSE Result Analyzer</span>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-orange-800"><Sparkles size={14} /> Free tool for CBSE schools</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.04em] text-slate-950 md:text-5xl lg:text-[3.3rem]">
                  Free CBSE Result Analyzer for <span className="text-orange-600">Class 10 &amp; 12</span>
                </h1>
                <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                  Upload your school’s CBSE result TXT file and get toppers, subject-wise averages, grade distribution, boys vs girls comparison, Excel and PPT reports and a topper poster, in seconds. No sign-up.
                </p>
                <div className="mt-7"><ToolCards onLaunch={launch} /></div>
              </div>
              <Reveal delay={0.1} y={40} className="min-w-0"><AnalyzerPreview /></Reveal>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-white py-14 md:py-20" aria-labelledby="how-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="How to use it" id="how-title">Analyse your CBSE result in four steps</Head2>
              <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {steps.map(([Icon, h, t], i) => (
                  <Reveal as="li" key={h} delay={i * 0.05} className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <span className="absolute right-5 top-4 text-4xl font-black text-slate-100">{i + 1}</span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600"><Icon size={20} /></span>
                    <h3 className="mt-4 text-lg font-black text-slate-950">{h}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{t}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="features-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Head2 kicker="What you get" id="features-title" sub="Everything a principal needs for the result meeting, the newsletter and the notice board.">Your board result, fully analysed</Head2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {features.map(([Icon, h, t], i) => (
                  <Reveal key={h} delay={(i % 4) * 0.05} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{h}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{t}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24" aria-labelledby="next-title">
            <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_10%_20%,#4f46e5_0,transparent_30%),radial-gradient(circle_at_90%_80%,#f97316_0,transparent_28%)]" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[.9fr_1.1fr]">
              <div>
                <Head2 kicker="The next step" id="next-title" dark sub="The board result tells you what happened. Your PT-1, Half-Yearly and pre-board results tell you what is going to happen, while there is still time to help.">
                  Don’t wait for the board result to find weak students
                </Head2>
                <ul className="grid gap-3">
                  {['Every internal exam analysed the moment marks are entered', 'Class, student, subject and teacher-wise views', 'PT-1 vs Half-Yearly: who improved, who slipped', 'Students below 60% flagged with an AI summary'].map((p) => (
                    <li key={p} className="flex gap-3 font-semibold text-slate-200"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-orange-400" /> {p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#demo" className="btn-primary hx-btn-glow">Get this for my school <ArrowRight size={18} /></a>
                  <Link href="/exam-result-analysis-software" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold hover:bg-white/10">Try the internal exam analyzer</Link>
                </div>
              </div>
              <Reveal className="min-w-0"><ResultDashboard /></Reveal>
            </div>
          </section>

          <section id="demo" className="scroll-mt-24 bg-gradient-to-b from-orange-50 to-white py-16 md:py-24" aria-labelledby="demo-title">
            <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1fr]">
              <div>
                <Head2 kicker="Free demo" id="demo-title" sub="See your own classes, exams and report cards in EduBridge. We show the result analysis, marks entry and report cards built for CBSE schools.">
                  Get result analysis for every exam, not just the board
                </Head2>
                <ul className="grid gap-3">
                  {['Free demo with your school’s workflows', 'CBSE report cards in your format', 'All modules and your branded app from ₹10,000/month (up to 1,000 students)'].map((p) => (
                    <li key={p} className="flex gap-3 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-orange-500" /> {p}</li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={WA} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { source: 'cbse-analyzer' })} className="inline-flex items-center gap-2 rounded-full bg-[#128C4B] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#0f7a41]"><MessageCircle size={17} /> WhatsApp us</a>
                  <a href="tel:+919417873297" onClick={() => track('phone_click', { source: 'cbse-analyzer' })} className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 hover:border-slate-400">Call +91 94178 73297</a>
                </div>
              </div>
              <Reveal className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl md:p-8">
                <p className="mb-4 flex items-center gap-2 text-lg font-black text-slate-950"><Users size={20} className="text-orange-600" /> Book a free demo</p>
                <RequestDemoForm />
              </Reveal>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Head2 kicker="FAQ" id="faq-title" center>CBSE Result Analyzer: FAQs</Head2>
              <div className="space-y-3">
                {faqs.map((f, i) => (
                  <details key={f.q} className="home-faq group" open={i === 0}>
                    <summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-orange-500 transition group-open:rotate-90" /></summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
              <div className="mt-12 rounded-3xl bg-slate-950 p-6 text-white md:p-8">
                <h2 className="text-2xl font-black">Analyse your result now</h2>
                <p className="mt-2 text-slate-300">Free, no sign-up. Opens in a new tab.</p>
                <div className="mt-5"><ToolCards onLaunch={launch} dark /></div>
              </div>
              <nav aria-label="Related pages" className="mt-8 rounded-3xl border border-slate-200 bg-white p-6">
                <h2 className="font-black text-slate-950">Related</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {[['/ai-result-analyzer-for-schools', 'Pre-Board and school exam analysis from Excel'], ['/exam-result-analysis-software', 'Exam result analysis software'], ['/custom-report-card-designer-school', 'CBSE report card software'], ['/cbse-school-erp-lms', 'ERP for CBSE schools'], ['/school-exam-marks-entry-software', 'Marks entry'], ['/blog/how-to-analyse-exam-results', 'How to analyse exam results'], ['/school-management-software', 'School management software']].map(([href, label]) => (
                    <li key={href}><Link href={href} className="inline-flex items-center gap-1.5 font-bold text-orange-700 hover:underline"><ArrowRight size={14} /> {label}</Link></li>
                  ))}
                </ul>
              </nav>
            </div>
          </section>
        </main>
      </MotionConfig>
      <ReturnPrompt />
      <Footer />
    </div>
  );
}
