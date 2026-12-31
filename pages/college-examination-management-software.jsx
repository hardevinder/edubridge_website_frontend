import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, CalendarCheck, Download, MessageSquare } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import BrochureDownloadButton from '../components/brochure/BrochureDownloadButton';
import Videos from '../components/school-system/Videos';
import { FeatureList, Head } from '../components/invigilation/ui';
import { collegeErpBrochure } from '../data/brochures';
import { videos as systemVideos } from '../data/schoolSystem';
import * as d from '../data/collegeExam';
import { openDemo, track } from '../utils/track';
// Plain imports on purpose: next/dynamic can leave a section out of the server HTML when many pages build at once.
import HeroBoard from '../components/collegeexam/HeroBoard';
import CommandCenter from '../components/collegeexam/CommandCenter';
import Lifecycle from '../components/collegeexam/Lifecycle';
import SchemeBuilder from '../components/collegeexam/SchemeBuilder';
import DateSheet from '../components/collegeexam/DateSheet';
import PaperMaker from '../components/collegeexam/PaperMaker';
import HallPlan from '../components/collegeexam/HallPlan';
import DutyDesk from '../components/collegeexam/DutyDesk';
import ScriptTrail from '../components/collegeexam/ScriptTrail';
import SheetReview from '../components/collegeexam/SheetReview';
import { MarksDesk, MarksProgress } from '../components/collegeexam/MarksDesk';
import ResultLab from '../components/collegeexam/ResultLab';
import { Insights, RoleDesks } from '../components/collegeexam/Insights';
import { socialProfiles } from '../data/social';

const base = 'https://www.edubridgeerp.in';
const path = '/college-examination-management-software';
const pageUrl = `${base}${path}`;
const title = 'College & University Examination Management Software | EduBridge';
const description = 'Manage semester exams, seating, faculty duties, answer scripts, marks, SGPA, CGPA and results with EduBridge College Examination Management Software.';
const ogImage = '/images/og-college-examination.jpg';
const videos = d.videoIds.map((id) => systemVideos.find((v) => v.id === id));

const schemas = [
  { '@type': 'Organization', '@id': `${base}/#organization`, name: 'EduBridge ERP', url: `${base}/`, logo: `${base}/logo.png`, email: 'info@edubridgeerp.in', telephone: '+91 94178 73297', sameAs: socialProfiles }, // same identity as the home page
  { '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  { '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge College Examination Management', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'Examination management software', operatingSystem: 'Web, iOS, Android', description, provider: { '@id': `${base}/#organization` }, audience: { '@type': 'EducationalAudience', educationalRole: 'College and university examination staff' }, featureList: [...d.setupFeatures, ...d.dateFeatures, ...d.seatFeatures, ...d.dutyFeatures, ...d.scriptFeatures, ...d.marksFeatures, ...d.resultFeatures].filter((f) => f[1] === 'live').map((f) => f[0]) },
  { '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${base}/`], ['College ERP', `${base}/college-erp`], ['College Examination Management', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@type': 'FAQPage', mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  { '@type': 'ItemList', name: 'EduBridge examination videos', itemListElement: videos.map((v, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'VideoObject', name: v.title, description: v.text, thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`, uploadDate: v.date, duration: `PT${Math.floor(v.sec / 60)}M${v.sec % 60}S`, embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, url: `https://www.youtube.com/watch?v=${v.id}` } })) },
];

const demo = (where) => { track('cta_click', { cta: `college_exam_${where}_demo` }); openDemo(`college_exam_${where}`, { product: 'College ERP', institutionGroup: 'COLLEGE', enquirySource: `college-exam:${where}` }); };
const cta = (name) => () => track('cta_click', { cta: `college_exam_${name}` });
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const link = 'font-bold text-orange-800 underline decoration-orange-300 underline-offset-4 hover:decoration-orange-700';
const linkDark = 'font-bold text-orange-300 underline underline-offset-4';
const two = 'mt-12 md:columns-2 md:gap-12 md:divide-y-0 md:border-y-0 [&>li]:break-inside-avoid md:[&>li]:!border-t md:[&>li]:border-slate-200';

export default function CollegeExaminationPage() {
  return (
    <div className="bg-white text-slate-700">
      <SEOHead title={title} exactTitle description={description} path={path} image={ogImage}
        keywords={['examination management software for colleges and universities', 'college examination management system', 'university examination management software', 'college exam management software', 'controller of examinations software', 'examination cell management software', 'college semester examination software', 'credit based examination management', 'SGPA CGPA calculation software', 'college result management software', 'answer script management software', 'college ERP with examination management']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...x }) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className="bg-slate-950 pb-16 text-white md:pb-24"><div className={`${wrap} pt-8 md:pt-12`}>
            <nav aria-label="Breadcrumb" className="mb-7 text-sm font-semibold text-slate-300"><Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <Link href="/college-erp" className="hover:text-white">College ERP</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-white">Examinations</span></nav>
            <h1 className="max-w-5xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-5xl lg:text-[3.6rem]">AI-Powered Examination Management System for Colleges &amp; Universities</h1>
            <div className="mt-6 grid items-end gap-x-14 gap-y-7 lg:grid-cols-[1.1fr_.9fr]">
              <div><p className="text-xl font-black leading-7 text-orange-300">From examination planning to results, on one connected platform.</p><p className="mt-3 max-w-2xl text-lg leading-8 text-slate-200">Manage semester examinations, credit-based assessment schemes, date sheets, seating, faculty invigilation, answer scripts, marks, SGPA, CGPA and grade cards with the same students and papers as your College ERP.</p></div>
              <div className="flex flex-wrap items-center gap-3 lg:justify-end"><button type="button" onClick={() => demo('hero')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Live Demo</button><a href="#command" onClick={cta('command')} className="inline-flex min-h-[48px] items-center rounded-full bg-white px-5 py-2.5 font-bold leading-5 text-slate-950 hover:bg-orange-100">Experience Examination Command Center</a><BrochureDownloadButton brochure={collegeErpBrochure} location="college_exam_hero" className="inline-flex min-h-[44px] items-center gap-2 px-1 font-bold underline underline-offset-4"><Download size={17} aria-hidden="true" /> Download College ERP Brochure</BrochureDownloadButton></div>
            </div>
            <div className="mt-10"><HeroBoard /></div>
          </div></section>

          <section className={sec} aria-labelledby="what-title"><div className={`${wrap} grid gap-12 lg:grid-cols-[1.1fr_.9fr]`}>
            <div><Head id="what-title">What is a college examination management system?</Head>{d.definition.map((p) => <p key={p} className="mt-5 max-w-2xl text-lg leading-8">{p}</p>)}<p className="mt-5"><Link href="/college-erp" className={link}>See the complete College ERP</Link></p></div>
            <dl>{d.quickFacts.map(([k, v]) => <div key={k} className="grid gap-x-6 border-t border-slate-200 py-4 sm:grid-cols-[9rem_1fr]"><dt className="font-black text-slate-950">{k}</dt><dd className="leading-7">{v}</dd></div>)}</dl>
          </div></section>

          <section id="command" className={`${sec} bg-slate-100`} aria-labelledby="com-title"><div className={wrap}>
            <Head id="com-title" sub="Filter by department, program or evaluator. Open a paper to see where it is waiting.">Complete visibility. Every examination. Every department.</Head>
            <div className="mt-10"><CommandCenter /></div>
            <p className="mt-6 max-w-3xl leading-7">This demo puts the whole session on one screen. In EduBridge, the examination team opens the exam dashboard, seating and duties, answer scripts and semester results as separate screens that share the same records.</p>
          </div></section>

          <section id="lifecycle" className={`${sec} bg-orange-50`} aria-labelledby="life-title"><div className={wrap}><Head id="life-title" sub="Each stage has a person who does it and a record that the next person uses.">One semester examination in 14 stages</Head><div className="mt-10"><Lifecycle /></div></div></section>

          <section id="scheme" className={`${sec} bg-orange-100`} aria-labelledby="sch-title"><div className={wrap}>
            <Head id="sch-title" sub="Start with 30 marks internal and 70 marks end-semester, or build your own. These are examples, not fixed structures.">Set internal and external marks the way your university does</Head>
            <div className="mt-10"><SchemeBuilder /></div><FeatureList items={d.setupFeatures} className={`${two} md:[&>li]:!border-orange-300`} />
          </div></section>

          <section id="date-sheet" className={`${sec} bg-slate-100`} aria-labelledby="ds-title"><div className={wrap}>
            <Head id="ds-title" sub="Move a paper and the student’s phone changes with it. The student sees nothing until you publish.">Plan the date sheet for every program and semester</Head>
            <div className="mt-10"><DateSheet /></div><FeatureList items={d.dateFeatures} className={two} />
            <p className="mt-6 max-w-3xl leading-7">Classes continue during practicals and internal tests? Plan around the <Link href="/college-timetable-software" className={link}>college timetable</Link>.</p>
          </div></section>

          <section id="papers" className={`${sec} bg-slate-950`} aria-labelledby="qp-title"><div className={wrap}>
            <Head id="qp-title" dark sub="Choose units and a pattern, then replace any question you do not want. Faculty have the last word on the paper.">Prepare question papers with QuestionForge</Head>
            <div className="mt-10"><PaperMaker /></div>
            <div className="mt-10 grid items-center gap-8 text-slate-200 lg:grid-cols-[1fr_auto]"><p className="max-w-3xl leading-7">QuestionForge drafts papers from your chosen chapters and reference material, with sections, question types, marks and difficulty. Faculty review, edit and print. The demo above uses a small question bank written for this page. No AI service is called.</p><Link href="/questionforge" onClick={cta('questionforge')} className="btn-primary">Explore QuestionForge <ArrowRight size={17} aria-hidden="true" /></Link></div>
          </div></section>

          <section id="seating" className={`${sec} bg-orange-50`} aria-labelledby="seat-title"><div className={wrap}>
            <Head id="seat-title" sub="Change the number of students, mix the programs and select any seat.">Seat three programs in one hall</Head>
            <div className="mt-10"><HallPlan /></div><FeatureList items={d.seatFeatures} className={two} /><p className="mt-6"><Link href="/exam-seating-plan-software" className={link}>More about examination seating plans</Link></p>
          </div></section>

          <section id="invigilation" className={`${sec} bg-slate-100`} aria-labelledby="inv-title"><div className={wrap}>
            <Head id="inv-title" sub="Assign a hall, answer as the faculty member on the phone, then take attendance.">From the duty chart to hall attendance</Head>
            <div className="mt-10"><DutyDesk /></div><FeatureList items={d.dutyFeatures} className={two} /><p className="mt-6"><Link href="/exam-invigilation-management-software" className={link}>Faculty invigilation management in detail</Link></p>
          </div></section>

          <section id="scripts" className={`${sec} bg-slate-950`} aria-labelledby="scr-title"><div className={wrap}>
            <Head id="scr-title" dark sub="Take a bundle through each handover. The count is checked before anyone accepts it.">Track every answer script from examination hall to final evaluation</Head>
            <div className="mt-10"><ScriptTrail /></div>
          </div></section>
          <section className="py-14" aria-label="Answer script features"><div className={wrap}><FeatureList items={d.scriptFeatures} className={two.replace('mt-12 ', '')} /><p className="mt-6"><Link href="/school-answer-script-management-software" className={link}>See the answer script module</Link></p></div></section>

          <section id="marks" className={`${sec} bg-orange-100`} aria-labelledby="mk-title"><div className={wrap}>
            <Head id="mk-title" sub="Read the paper sheet, check the unclear value, then lock the marks. Type a number above the maximum to see it refused.">Marks entry by faculty, on the web or a phone</Head>
            <div className="mt-10"><MarksDesk /></div><FeatureList items={d.marksFeatures} className={`${two} md:[&>li]:!border-orange-300`} />
            <p className="mt-6 max-w-3xl leading-7">Faculty use this for tests and examinations given to them. For SGPA, the exam cell or HOD enters the final component marks in the semester result screen. The two are separate today. <Link href="/school-exam-marks-entry-software" className={link}>More about marks entry</Link></p>
          </div></section>
          <section className={sec} aria-label="Marks submission by department"><div className={wrap}><MarksProgress /><p className="mt-6 max-w-3xl leading-7">Progress changes when faculty save marks. Refresh the screen to see the latest entries.</p></div></section>

          <section id="results" className={`${sec} bg-slate-950`} aria-labelledby="res-title"><div className={wrap}>
            <Head id="res-title" dark sub="Change a mark, then open the grade card, the transcript and the backlog list. They all use the marks you entered.">Flexible credit-based grading and transparent semester results</Head>
            <div className="mt-10"><ResultLab /></div>
          </div></section>
          <section className={sec} aria-labelledby="how-title"><div className={wrap}>
            <div className="grid gap-12 lg:grid-cols-2"><div><h2 id="how-title" className="text-3xl font-black tracking-tight text-slate-950">How SGPA and CGPA are calculated</h2><p className="mt-5 rounded-2xl bg-slate-100 p-5 font-bold leading-8 text-slate-950">SGPA = semester credit points ÷ semester credits attempted<br />CGPA = all credit points ÷ all credits attempted</p></div><p className="self-end text-lg leading-8">Credit points are the credits of a paper multiplied by its grade point. A failed or absent paper earns zero points and still counts in the credits attempted. An incomplete paper is left out. When a backlog is cleared, the new grade replaces the old one. Universities differ on repeats and grade limits, so check your regulation with us before the first result.</p></div>
            <FeatureList items={d.resultFeatures} className={two} />
          </div></section>

          <section id="analytics" className={`${sec} bg-slate-100`} aria-labelledby="ana-title"><div className={wrap}>
            <Head id="ana-title" sub="The average hides the students who need help. Look at the spread and the backlogs together.">Read a semester result in two minutes</Head>
            <div className="mt-10"><Insights /></div><FeatureList items={d.insightFeatures} className={two} />
            <p className="mt-6 max-w-3xl leading-7">The chart is drawn for this page from sample SGPA values. EduBridge gives the student-wise semester overview and the backlog list behind it. Marks alone do not measure the quality of a teacher. <Link href="/exam-result-analysis-software" className={link}>More about exam result analysis</Link></p>
          </div></section>

          <section id="ai-evaluation" className={`${sec} bg-orange-50`} aria-labelledby="ai-title"><div className={wrap}>
            <Head id="ai-title" sub="For class tests and internal assessment. AI reads the sheet and suggests marks. Nothing is published until faculty approve every answer.">AI help with handwritten internal tests</Head>
            <div className="mt-10"><SheetReview /></div>
            <p className="mt-8 max-w-3xl leading-7">This is not for end-semester or university scripts. Those are checked by the evaluator who receives the bundle. Handwriting can be misread, so low-confidence answers are marked. <Link href="/ai-assessment-evaluation-school" className={link}>See AI answer sheet evaluation</Link></p>
          </div></section>

          <section id="online" className={sec} aria-labelledby="cbt-title"><div className={`${wrap} grid gap-12 lg:grid-cols-[.9fr_1.1fr]`}>
            <div><Head id="cbt-title" sub="Use them for internal assessment, practice and entrance tests.">Online examinations and computer-based tests</Head><p className="mt-6 flex flex-wrap gap-x-6 gap-y-3"><Link href="/cbt" className={link}>Computer-based tests</Link><Link href="/ai-assessment-evaluation-school" className={link}>Smart assessments</Link><Link href="/lms" className={link}>College LMS</Link></p></div>
            <ol>{d.cbt.map((x, i) => <li key={x} className="flex gap-5 border-t border-slate-200 py-4 text-lg font-bold leading-7 text-slate-950"><span className="w-6 shrink-0 text-right text-orange-700">{i + 1}</span>{x}</li>)}</ol>
          </div></section>

          <section id="quality" className={`${sec} bg-orange-100`} aria-labelledby="iq-title"><div className={wrap}>
            <Head id="iq-title" sub="Results are the evidence your quality team asks for most often. Keep them where the coordinator can verify them.">From examination records to IQAC and NAAC files</Head>
            <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">{[['Published results', 'SGPA, CGPA, credits and backlogs by semester.'], ['Result summaries', 'Grade cards and result reports saved as files.'], ['Department review', 'The HOD notes weak papers and the action taken.'], ['IQAC record', 'Staff attach the file to a meeting or activity.'], ['NAAC evidence', 'The coordinator verifies it against a metric.']].map(([t, x], i) => <li key={t} className="border-t-4 border-slate-950 pt-3"><span className="font-black text-orange-800">{i + 1}</span><h3 className="text-xl font-black text-slate-950">{t}</h3><p className="mt-1 leading-7">{x}</p></li>)}</ol>
            <p className="mt-10 max-w-3xl leading-7">Staff upload these files. Result figures do not flow into NAAC metrics automatically. EduBridge is not approved by NAAC and cannot promise an accreditation result.</p>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-3"><Link href="/iqac-management-software" className={link}>IQAC management software</Link><Link href="/naac-record-keeping-software" className={link}>NAAC record keeping software</Link></p>
          </div></section>

          <section id="roles" className={sec} aria-labelledby="role-title"><div className={wrap}><Head id="role-title">Six people, one examination</Head><div className="mt-8"><RoleDesks /></div><p className="mt-6"><Link href="/roles/examination" className={link}>EduBridge for the examination department</Link></p></div></section>

          <section id="control" className={`${sec} bg-slate-950`} aria-labelledby="gov-title"><div className={`${wrap} grid gap-14 lg:grid-cols-[1.2fr_.8fr]`}>
            <div><Head id="gov-title" dark>Who can see and change marks</Head><dl className="mt-8">{d.controls.map(([t, x]) => <div key={t} className="grid gap-x-8 border-t border-white/20 py-4 text-slate-200 sm:grid-cols-[13rem_1fr]"><dt className="font-black text-white">{t}</dt><dd className="leading-7">{x}</dd></div>)}</dl></div>
            <div><h3 className="text-2xl font-black text-white">For departments and campuses</h3><ol className="mt-6">{d.campus.map(([t, x], i) => <li key={t} style={{ marginLeft: `${i * 5}%` }} className="mb-2 rounded-lg bg-white px-4 py-3 text-slate-700"><b className="block text-slate-950">{t}</b><span className="text-sm">{x}</span></li>)}</ol><p className="mt-4 leading-7 text-slate-200">Results are reviewed one campus at a time. <Link href="/group-of-colleges-management-software" className={linkDark}>EduBridge for groups of colleges</Link></p></div>
          </div></section>

          <section id="limits" className={`${sec} bg-orange-50`} aria-labelledby="not-title"><div className={wrap}>
            <Head id="not-title" sub="We would rather tell you now than in the demo. The second line says what you can do instead.">Not in EduBridge today</Head>
            <dl className="mt-10 grid gap-x-12 md:grid-cols-2">{d.notYet.map(([t, x]) => <div key={t} className="border-t border-orange-300 py-4"><dt className="font-black text-slate-950">{t}</dt><dd className="mt-0.5 leading-7">{x}</dd></div>)}</dl>
            <button type="button" onClick={() => demo('requirements')} className="btn-primary mt-8"><MessageSquare size={18} aria-hidden="true" /> Discuss Your University Examination Requirements</button>
          </div></section>

          <section id="videos" className={`${sec} bg-slate-950`} aria-labelledby="vid-title"><div className={wrap}><Head id="vid-title" dark sub="These videos show EduBridge in school mode. Colleges use the same screens for seating, duties, scripts and faculty marks entry. School report cards are not semester grade cards.">Watch the shared examination tools</Head><div className="mt-10"><Videos videos={videos} /></div></div></section>

          <section id="faq" className={sec} aria-labelledby="faq-title"><div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions from examination cells</Head><div className="mt-10 space-y-3">{d.faqs.map((f, i) => <details key={f.q} open={i === 0} className="home-faq group"><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></div></section>

          <section className="bg-orange-50 py-16 md:py-20" aria-labelledby="hub-title"><div className={wrap}><Head id="hub-title">Works with the rest of the college</Head><div className="mt-9 grid gap-10 md:grid-cols-3">{d.hub.map(([h, l]) => <div key={h}><h3 className="border-b-2 border-slate-950 pb-2 text-lg font-black text-slate-950">{h}</h3><ul>{l.map(([href, t]) => <li key={href}><Link href={href} className="flex min-h-[44px] items-center font-bold text-orange-800 underline decoration-orange-300 underline-offset-4 hover:decoration-orange-700">{t}</Link></li>)}</ul></div>)}</div></div></section>

          <section id="demo" className="scroll-mt-20 bg-[#b43c0b] py-16 text-white md:py-24" aria-labelledby="cta-title"><div className={wrap}>
            <h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Bring one semester scheme. Leave with a sample result.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8">In the demo we set up your components, credits and grade scale, then calculate SGPA and print a sample grade card.</p>
            <div className="mt-9 flex flex-wrap gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-slate-950 px-7 font-bold hover:bg-slate-800"><CalendarCheck size={18} aria-hidden="true" /> Book a Free College ERP Demo</button><BrochureDownloadButton brochure={collegeErpBrochure} location="college_exam_final" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-bold text-slate-950 hover:bg-orange-100"><Download size={17} aria-hidden="true" /> Download College ERP Brochure</BrochureDownloadButton></div>
            <p className="mt-6 text-lg">Call <a href="tel:+919417873297" className="inline-flex min-h-[44px] items-center font-bold underline underline-offset-4">+91 94178 73297</a> or write to <a href="mailto:info@edubridgeerp.in" className="inline-flex min-h-[44px] items-center font-bold underline underline-offset-4">info@edubridgeerp.in</a></p>
          </div></section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
