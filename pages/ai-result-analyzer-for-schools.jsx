import Image from 'next/image';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, BrainCircuit, Calculator, Check, ChevronRight, CirclePlay, Gift, ListChecks, UsersRound } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import LiteYouTube from '../components/LiteYouTube';
import Dashboard from '../components/result-analyzer/Dashboard';
import Compare from '../components/result-analyzer/Compare';
import { FeatureTour, HowItWorks, ReportGallery } from '../components/result-analyzer/Tours';
import { Cta, DemoNote, Head } from '../components/result-analyzer/parts';
import { PATH, actions, aiHelps, audiences, faqs, fixedRules, groupsImage, links, recommendations, registrationNote, registrationOpen, related, student360, support, video } from '../data/resultAnalyzer';
import { track } from '../utils/track';
import s from '../styles/ResultAnalyzer.module.css';

const base = 'https://www.edubridgeerp.in';
const pageUrl = `${base}${PATH}`;
const title = 'AI Result Analyzer for Schools | Free Exam Analysis | EduBridge ERP';
const description = 'Analyze school exam results from Excel: academic dashboards, Pre-Board comparison, report cards and more. First examination free for verified schools.';
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const org = { '@id': `${base}/#organization` };

const schemas = [
  { '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, video: { '@id': `${pageUrl}#video` }, primaryImageOfPage: `${base}/images/og-ai-result-analyzer.jpg`, publisher: org, inLanguage: 'en-IN' },
  {
    '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge AI Result Analyzer', url: links.app, description,
    applicationCategory: 'EducationalApplication', applicationSubCategory: 'School examination result analysis', operatingSystem: 'Web browser', publisher: org, provider: org,
    audience: { '@type': 'EducationalAudience', educationalRole: 'Principals, examination coordinators, academic heads and teachers' },
    screenshot: `${base}/images/result-analyzer/dashboard.webp`, subjectOf: { '@id': `${pageUrl}#video` },
    featureList: ['Excel and CSV result import with validation', 'Principal’s academic dashboard', 'Class-wise, section-wise and subject-wise analysis', 'Student 360 performance page', 'Examination comparison', 'Students needing academic support', 'Rule-based recommendations with evidence', 'Remedial groups and action plans', 'Report cards', 'Editable PowerPoint presentation', 'Excel result register'],
  },
  { '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'AI Result Analyzer for Schools', item: pageUrl }] },
  { '@type': 'VideoObject', '@id': `${pageUrl}#video`, name: video.name, description: video.description, thumbnailUrl: [video.thumbnail], uploadDate: video.date, duration: `PT${Math.floor(video.sec / 60)}M${video.sec % 60}S`, embedUrl: video.embed, publisher: org, inLanguage: 'en' },
];

const facts = [['1', 'complete examination free for every verified school'], ['4', 'report card templates with a live designer'], ['17', 'editable slides in the sample management presentation'], ['0', 'marks calculated by AI. Fixed rules do that']];
const offerSteps = [['Register and get verified', 'EduBridge confirms your school before results can be uploaded.'], ['Analyze one complete examination', 'All classes, all sections and every report. Corrections and re-uploads are included.'], ['Keep your results', 'Dashboards and reports from the free examination stay available.'], ['Subscribe for the next examination', 'Request a subscription and our team activates it. There is no automatic charge.']];

const RegistrationNote = ({ dark }) => !registrationOpen && <p className={`mt-4 max-w-xl text-sm font-semibold leading-6 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{registrationNote}</p>;

export default function AIResultAnalyzerPage() {
  return (
    <div className="bg-white text-slate-700">
      <SEOHead title={title} exactTitle description={description} path={PATH} image="/images/og-ai-result-analyzer.jpg" keywords={['AI result analyzer for schools', 'school result analysis software', 'CBSE result analysis software', 'Excel result analyzer', 'pre-board result analysis', 'subject wise result analysis', 'examination comparison software', 'free school result analyzer']} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': schemas }) }} />
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className={s.hero}>
            <div className={`${wrap} relative grid items-center gap-10 pb-14 pt-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-20`}>
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm font-semibold text-slate-300"><Link href="/" className="hover:text-white">Home</Link><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">AI Result Analyzer</span></nav>
                <h1 className="mt-7 text-4xl font-black leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">AI Result Analyzer for Schools</h1>
                <p className={`mt-5 text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl ${s.goldText}`}>One Excel Upload. Complete Academic Intelligence.</p>
                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-200">Turn your school’s examination results into dashboards, student insights, professional reports and improvement plans, without replacing your existing ERP software.</p>
                <p className={`mt-7 ${s.offer}`}><Gift size={26} aria-hidden="true" className="shrink-0 text-[#f6c453]" /><span><b>First complete examination FREE</b>For verified schools</span></p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Cta href={links.app} cta="hero_analyze">Analyze Your School Results</Cta>
                  <Cta href={links.demo} look="outline" cta="hero_demo">Explore Live Demo</Cta>
                </div>
                <RegistrationNote dark />
                <a href="#video" className={`mt-5 inline-flex min-h-11 items-center gap-2 text-slate-100 ${s.text}`}><CirclePlay size={20} aria-hidden="true" /> Watch Product Demonstration</a>
              </div>
              <div className="min-w-0">
                <div className={s.stage}>
                  <div className={s.screen}><Image src="/images/result-analyzer/dashboard.webp" width={1600} height={1012} priority sizes="(max-width: 639px) 145vw, (max-width: 1023px) 100vw, 640px" alt="Principal’s dashboard in EduBridge AI Result Analyzer showing 503 students, a 94.6% pass rate and subject averages for a fictional school" /></div>
                  <div className={`${s.float} ${s.floatRing}`}><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="15.9155" /><circle cx="22" cy="22" r="15.9155" strokeDasharray="94.6 100" /></svg><span><small>Pass rate</small><b>94.6%</b></span></div>
                  <div className={`${s.float} ${s.floatRise}`}><small>Average since Pre-Board I</small><b>+3.56 points</b><div className={s.rise} aria-hidden="true"><i style={{ height: '62%' }} /><i style={{ height: '92%' }} /></div></div>
                </div>
                <DemoNote dark>Real product screen with a fictional school. Every student and mark is made up.</DemoNote>
              </div>
            </div>
            <div className="relative border-t border-white/15 bg-black/20">
              <dl className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-6 py-7 lg:grid-cols-4`}>{facts.map(([n, t]) => <div key={t} className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4"><dt className={`text-4xl font-black ${s.goldText}`}>{n}</dt><dd className="text-sm font-semibold leading-5 text-slate-200">{t}</dd></div>)}</dl>
            </div>
          </section>

          <section id="dashboard" className="scroll-mt-24 bg-[#eaf0fa] py-16 md:py-24" aria-labelledby="dashboard-title">
            <div className={wrap}>
              <Head kicker="Try the dashboard here" id="dashboard-title" sub="Change the examination, class, section or subject and every figure follows. These are the results of the product’s own demo school.">Ask your results a question</Head>
              <Dashboard />
              <div className="mt-6 flex flex-wrap items-center justify-between gap-5"><DemoNote /><Cta href={links.demo} look="navy" cta="dashboard_demo">Explore Complete Live Dashboard</Cta></div>
            </div>
          </section>

          <section id="video" className="scroll-mt-20 bg-white py-16 md:py-24" aria-labelledby="video-title">
            <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-14`}>
              <div>
                <Head kicker="Under four minutes" id="video-title">See EduBridge AI Result Analyzer in Action</Head>
                <p className="-mt-4 leading-7 text-slate-600">Follow one Excel upload from the first spreadsheet to the staff meeting: checking the data, reading the dashboards, comparing Pre-Boards and creating the reports.</p>
                <p className="mt-6"><Cta href={links.demo} look="light" cta="video_demo">Explore Live Demo</Cta></p>
              </div>
              <Reveal className="aspect-video overflow-hidden rounded-3xl border-4 border-[#0b1f3f] bg-[#0b1f3f] shadow-2xl"><LiteYouTube id={video.id} title={video.title} poster={video.poster} duration="3:43" sizes="(max-width: 1023px) 100vw, 760px" className="h-full w-full" onPlay={() => track('video_play', { video: 'ai_result_analyzer' })} /></Reveal>
            </div>
          </section>

          <section id="how" className="scroll-mt-24 border-y border-slate-200 bg-[#f7f9fc] py-16 md:py-24" aria-labelledby="how-title">
            <div className={wrap}>
              <Head kicker="No ERP replacement required" id="how-title" sub="Your teachers keep their spreadsheets. The analyzer does the checking, the calculating and the reporting.">From Excel sheet to improvement plan in six steps</Head>
              <HowItWorks />
            </div>
          </section>

          <section id="features" className="scroll-mt-24 bg-white py-16 md:py-24" aria-labelledby="features-title">
            <div className={wrap}>
              <Head kicker="School result analysis" id="features-title" sub="Five views of the same verified figures. Open any number to see the students behind it.">See the school, then the class, then the child</Head>
              <FeatureTour />
              <div className="mt-6"><DemoNote>Actual product screens from the fictional demo school.</DemoNote></div>
            </div>
          </section>

          <section className="bg-[#fdf6e4] py-16 md:py-24" aria-labelledby="student-title">
            <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14`}>
              <div>
                <Head kicker="Student performance analysis" id="student-title">Student 360: every subject, one page</Head>
                <div className="-mt-4"><p className="leading-7 text-slate-700">Open a student before a parent meeting and the conversation is ready: marks in each subject and part, the class average beside them, what changed since the last examination, strengths and practical next steps.</p>
                  <ul className="mt-5 grid gap-2.5">{['Theory, practical and internal marks shown separately', 'Change in each subject since the last examination', 'Printed as a one-page report or a full report card'].map((p) => <li key={p} className="flex items-start gap-2.5 font-semibold text-slate-800"><Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#8a5700]" />{p}</li>)}</ul>
                </div>
              </div>
              <Reveal className={s.browser}><Image {...student360.image} alt={student360.image.alt} sizes="(max-width: 1023px) 100vw, 720px" className={s.browserShot} /></Reveal>
            </div>
          </section>

          <section id="compare" className="scroll-mt-24 bg-[#eaf0fa] py-16 md:py-24" aria-labelledby="compare-title">
            <div className={wrap}>
              <Head kicker="Pre-Board I and Pre-Board II" id="compare-title" sub="A fair comparison uses the same students in the same subjects. Everyone else is counted and left out, so an absent student cannot distort the change.">Track Academic Progress Across Every Examination</Head>
              <Compare />
              <div className="mt-6"><DemoNote>Pre-Board results of the fictional demo school. They are not the outcome of any real school or of using this product.</DemoNote></div>
            </div>
          </section>

          <section id="improve" className="scroll-mt-24 bg-white py-16 md:py-24" aria-labelledby="improve-title">
            <div className={wrap}>
              <Head kicker="Academic improvement planning" id="improve-title" sub="Marks matter when somebody acts on them. The analyzer leads from the figure to the student, the group and the date.">From weak marks to a plan with names and dates</Head>
              <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
                <Reveal className="rounded-3xl bg-[#fdf6e4] p-6 md:p-8">
                  <h3 className="text-2xl font-black text-[#0b1f3f]">Students requiring academic support</h3>
                  <p className="mt-3 leading-7">Students below your support level, or close to the passing mark, are listed for each subject. In the demo, 57 of 503 students need help in at least one.</p>
                  <Image {...support.image} alt={support.image.alt} sizes="(max-width: 1023px) 90vw, 440px" className="mt-6 h-auto w-full rounded-2xl" />
                </Reveal>
                <Reveal className="rounded-3xl border border-slate-200 p-6 md:p-8">
                  <h3 className="text-2xl font-black text-[#0b1f3f]">Academic recommendations that show their evidence</h3>
                  <p className="mt-3 leading-7">Each suggestion quotes the figures it came from. Your school approves it before it appears in a report.</p>
                  <ul className="mt-5 divide-y divide-slate-200">{recommendations.map(([where, h, evidence, text]) => <li key={h} className="py-5 last:pb-0"><p className="text-sm font-bold text-[#8a5700]">{where}</p><h4 className="mt-1 text-lg font-black text-[#0b1f3f]">{h}</h4><p className="mt-1 text-sm font-semibold text-slate-600">{evidence}</p><p className="mt-2 leading-7">{text}</p></li>)}</ul>
                </Reveal>
              </div>
              <div className="mt-6 grid gap-6 rounded-3xl bg-[#0b1f3f] p-6 text-white md:p-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
                <div className="min-w-0"><h3 className="flex items-center gap-3 text-2xl font-black"><UsersRound aria-hidden="true" className="shrink-0 text-[#f6c453]" /> Remedial groups</h3><p className="mt-3 leading-7 text-slate-300">Start from suggested groups, choose the students, name a teacher, plan activities and set a review date. Teachers can take the list as Excel or PDF.</p><Image {...groupsImage} alt={groupsImage.alt} sizes="(max-width: 1023px) 90vw, 620px" className="mt-6 h-auto w-full rounded-2xl" /></div>
                <div><h3 className="flex items-center gap-3 text-2xl font-black"><ListChecks aria-hidden="true" className="shrink-0 text-[#f6c453]" /> Improvement plans</h3><p className="mt-3 leading-7 text-slate-300">Turn a recommendation into an action with an owner, a due date and a status. All of it goes into the academic improvement report.</p>
                  <ul className="mt-6 grid gap-3">{actions.map(([t, who, due, status]) => <li key={t} className="rounded-2xl bg-white/10 p-4"><b className="block leading-6">{t}</b><span className="mt-1 block text-sm text-slate-300">{who}, due {due}. <span className="font-bold text-[#f6c453]">{status}</span></span></li>)}</ul></div>
              </div>
              <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
                <div className="grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-2">
                  {[[Calculator, 'Fixed rules do the calculating', fixedRules], [BrainCircuit, 'Optional AI helps with ideas', aiHelps]].map(([Icon, h, items]) => <div key={h} className="bg-white p-6 md:p-8"><h3 className="flex items-center gap-3 text-xl font-black text-[#0b1f3f]"><Icon aria-hidden="true" className="shrink-0 text-[#3466c9]" />{h}</h3><ul className="mt-5 grid gap-2.5">{items.map((p) => <li key={p} className="flex items-start gap-2.5 leading-6"><Check size={17} aria-hidden="true" className="mt-1 shrink-0 text-[#3466c9]" />{p}</li>)}</ul></div>)}
                </div>
                <div className="rounded-3xl bg-[#eaf0fa] p-6 md:p-8"><h3 className="text-xl font-black text-[#0b1f3f]">Question-wise analysis, when you have the marks</h3><p className="mt-4 leading-7">Add an optional file with marks for each question, its chapter and its maximum. The analyzer then shows how much of each chapter students earned, and points to chapters worth teaching again.</p><p className="mt-4 text-sm font-semibold leading-6 text-slate-600">The demo school has no question-wise file, so this view is empty in the live demo.</p></div>
              </div>
            </div>
          </section>

          <section id="reports" className="scroll-mt-24 bg-[#0b1f3f] py-16 md:py-24" aria-labelledby="reports-title">
            <div className={wrap}>
              <Head kicker="School report card and report software" id="reports-title" dark sub="Turn the pages. These documents were generated by the product for its fictional demo school. Yours carry your own name, logo and colours.">Reports you can use at the next meeting</Head>
              <ReportGallery />
            </div>
          </section>

          <section className="bg-white py-16 md:py-24" aria-labelledby="audience-title">
            <div className={wrap}>
              <Head kicker="Made for academic teams" id="audience-title">What each person gets from the same upload</Head>
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {audiences.map(([who, text, uses, c]) => <li key={who} className="overflow-hidden rounded-3xl border border-slate-200 bg-white"><div className={s.crop} aria-hidden="true"><Image src={c.src} alt="" fill sizes="(max-width: 639px) 100vw, 420px" style={{ objectPosition: c.pos }} /></div><div className="p-6"><h3 className="text-xl font-black text-[#0b1f3f]">{who}</h3><p className="mt-2 leading-7">{text}</p><p className="mt-4 text-sm font-bold text-[#8a5700]">{uses}</p></div></li>)}
              </ul>
            </div>
          </section>

          <section id="existing-erp" className="scroll-mt-24 border-y border-slate-200 bg-[#f7f9fc] py-16 md:py-24" aria-labelledby="erp-title">
            <div className={wrap}>
              <Head kicker="Works beside what you have" id="erp-title" sub="Keep your ERP, your registers and your habits. If the marks can reach a spreadsheet, they can be analyzed.">Already Using Another School ERP? No Problem.</Head>
              <ol className={s.route}>
                {[['Your current ERP or register', 'It stays exactly as it is.'], ['Excel or CSV file', 'Export the marks, or use the sheets teachers already keep.'], ['EduBridge AI Result Analyzer', 'Checks, calculates and compares. Used in a web browser, with nothing to install.'], ['Dashboards and reports', 'PDF, PowerPoint and Excel for your team.']].map(([h, t], i) => <li key={h} data-main={i === 2}><h3 className={`font-black ${i === 2 ? 'text-[#f6c453]' : 'text-[#0b1f3f]'}`}>{h}</h3><p className="mt-2 text-sm leading-6">{t}</p></li>)}
              </ol>
              <div className="mt-8 grid items-center gap-6 lg:grid-cols-[1.6fr_1fr]">
                <p className="leading-7"><b className="text-[#0b1f3f]">Already on EduBridge ERP?</b> The AI Result Analyzer is a separate product with its own sign-in, and marks reach it through an Excel or CSV file. EduBridge ERP has its own <Link href="/exam-result-analysis-software" className="font-bold text-[#0b1f3f] underline underline-offset-4">result analysis for marks entered in the ERP</Link>. You can use either one, or both.</p>
                <div className="lg:justify-self-end"><Cta href={links.app} look="navy" cta="erp_try_free">Try Your First Examination Free</Cta></div>
              </div>
            </div>
          </section>

          <section id="free" className={`scroll-mt-24 py-16 md:py-24 ${s.hero}`} aria-labelledby="free-title">
            <div className={`${wrap} relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]`}>
              <div>
                <p className={s.kickerDark}>For verified schools</p>
                <h2 id="free-title" className="mt-3 text-4xl font-black leading-[1.06] tracking-tight md:text-6xl">One complete examination analysis <span className={s.goldText}>FREE</span></h2>
                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">Judge the product on your own results, not on a brochure. The free examination belongs to your school’s UDISE code and covers every analysis view and report for that examination.</p>
                <div className="mt-8 flex flex-wrap gap-3"><Cta href={links.app} cta="offer_analyze">Analyze Your Results</Cta><Cta href={links.contact} look="outline" cta="offer_contact">Contact EduBridge</Cta></div>
                <RegistrationNote dark />
              </div>
              <ol className="grid gap-3">{offerSteps.map(([h, t], i) => <li key={h} className="flex gap-4 rounded-2xl border border-white/15 bg-white/10 p-5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f2b632] font-black text-[#0b1f3f]">{i + 1}</span><div><h3 className="font-black">{h}</h3><p className="mt-1 text-sm leading-6 text-slate-300">{t}</p></div></li>)}</ol>
            </div>
          </section>

          <section id="faq" className="scroll-mt-24 bg-white py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Head kicker="Questions schools ask" id="faq-title" center>AI Result Analyzer: FAQs</Head>
              <div className="space-y-3">{faqs.map(([q, a], i) => <details key={q} className="home-faq group" open={i === 0}><summary><h3>{q}</h3><ArrowRight size={18} aria-hidden="true" className="shrink-0 text-[#8a5700] transition group-open:rotate-90" /></summary><p>{a}</p></details>)}</div>
            </div>
          </section>

          <nav className="border-t border-slate-200 bg-[#f7f9fc] py-14" aria-labelledby="related-title">
            <div className={wrap}>
              <h2 id="related-title" className="text-2xl font-black text-[#0b1f3f]">Which result tool do you need?</h2>
              <p className="mt-2 max-w-3xl leading-7">This page is for internal examinations kept in Excel. For board results or a full ERP, start here.</p>
              <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">{related.map(([href, l, t]) => <li key={href}><Link href={href} className="font-bold text-[#0b1f3f] underline decoration-[#f2b632] decoration-2 underline-offset-4 hover:decoration-[#0b1f3f]">{l}</Link><p className="mt-1 text-sm text-slate-600">{t}</p></li>)}</ul>
            </div>
          </nav>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
