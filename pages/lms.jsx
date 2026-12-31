import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, CalendarCheck, Check, Download, Laptop, MessageSquare, Smartphone, Tablet } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import BrochureDownloadButton from '../components/brochure/BrochureDownloadButton';
import HeroWorkspace from '../components/lms/HeroWorkspace';
import { FeatureList, Head, StatusTag } from '../components/invigilation/ui';
import { collegeErpBrochure } from '../data/brochures';
import { videos as systemVideos } from '../data/schoolSystem';
import * as d from '../data/lms';
import { openDemo, track } from '../utils/track';
// Plain imports on purpose: next/dynamic can leave a section out of the server HTML when many pages build at once.
import TopicJourney from '../components/lms/TopicJourney';
import { SyllabusBoard, LessonPeek, StudentDesk } from '../components/lms/PlanPanels';
import AssignmentLoop from '../components/lms/AssignmentLoop';
import WorksheetMaker from '../components/lms/WorksheetMaker';
import PaperForge from '../components/lms/PaperForge';
import TestModes from '../components/lms/TestModes';
import AnswerReview from '../components/lms/AnswerReview';
import GapFinder from '../components/lms/GapFinder';
import { OnlineClass, DiaryPhone, RoleDesk } from '../components/lms/ConnectPanels';
import Videos from '../components/school-system/Videos';
import { socialProfiles } from '../data/social';

const base = 'https://www.edubridgeerp.in';
const pageUrl = `${base}/lms`;
const title = 'AI Learning Management System for Schools & Colleges | EduBridge';
const description = 'AI-powered LMS for schools and colleges. Manage lesson plans, assignments, online and offline assessments, evaluation and student learning with EduBridge.';
const ogImage = '/images/og-lms.jpg';
const videos = d.videoIds.map((id) => systemVideos.find((v) => v.id === id));
const live = [d.syllabusFeatures, d.materialFeatures, d.assignmentFeatures, d.testFeatures, d.insightFeatures, d.onlineFeatures, d.diaryFeatures].flat().filter((f) => f[1] === 'live').map((f) => f[0]);

const schemas = [
  { '@type': 'Organization', '@id': `${base}/#organization`, name: 'EduBridge ERP', url: `${base}/`, logo: `${base}/logo.png`, email: 'info@edubridgeerp.in', telephone: '+91 94178 73297', sameAs: socialProfiles }, // same identity as the home page
  { '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  { '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge LMS', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'Learning management system', operatingSystem: 'Web, iOS, Android', image: `${base}${ogImage}`, description, provider: { '@id': `${base}/#organization` }, areaServed: { '@type': 'Country', name: 'India' }, featureList: live },
  { '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${base}/`], ['Learning Management System', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@type': 'ItemList', name: 'EduBridge LMS videos', itemListElement: videos.map((v, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'VideoObject', name: v.title, description: v.text, thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`, uploadDate: v.date, duration: `PT${Math.floor(v.sec / 60)}M${v.sec % 60}S`, embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, url: `https://www.youtube.com/watch?v=${v.id}` } })) },
  { '@type': 'FAQPage', mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

const demo = (where, group) => { track('cta_click', { cta: `lms_${where}_demo` }); openDemo(`lms_${where}`, { product: 'LMS', institutionGroup: group, enquirySource: `lms:${where}` }); };
const cta = (name) => () => track('cta_click', { cta: `lms_${name}` });
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const link = 'font-bold text-orange-800 underline decoration-orange-300 underline-offset-4 hover:decoration-orange-700';
const twoCol = 'mt-12 md:columns-2 md:gap-12 md:divide-y-0 md:border-y-0 [&>li]:break-inside-avoid md:[&>li]:!border-t md:[&>li]:border-slate-200';
const More = ({ href, children, name }) => <Link href={href} onClick={name ? cta(name) : undefined} className="btn-primary mt-7">{children} <ArrowRight size={17} aria-hidden="true" /></Link>;

export default function LmsPage() {
  return (
    <div className="bg-white text-slate-700">
      <SEOHead title={title} exactTitle description={description} path="/lms" image={ogImage}
        keywords={['learning management system for schools and colleges', 'AI-powered learning management system', 'LMS software for schools', 'LMS software for colleges', 'AI LMS software', 'learning management system India', 'school ERP with LMS', 'LMS with online and offline assessments', 'LMS for CBSE schools']} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...x }) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className="bg-orange-50 pb-16 md:pb-24">
            <div className={`${wrap} pt-8 md:pt-12`}>
              <nav aria-label="Breadcrumb" className="mb-7 text-sm font-semibold"><Link href="/" className="hover:text-slate-950">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-slate-950">Learning Management System</span></nav>
              <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-[1.25fr_.75fr]">
                <div><h1 className="text-balance text-4xl font-black leading-[1.05] tracking-tight text-slate-950 md:text-5xl lg:text-[3.7rem]">AI-Powered Learning Management System for Schools &amp; Colleges</h1></div>
                <div><p className="text-xl font-black leading-7 text-orange-800">Plan better. Teach smarter. Assess faster. Improve learning.</p><p className="mt-3 text-lg leading-8">Connect academic planning, AI-powered lesson plans, assignments, classroom learning, online and offline assessments, handwritten answer-script evaluation and student performance analytics in one intelligent ERP + LMS platform.</p></div>
              </div>
              <div className="mb-10 mt-8 flex flex-wrap items-center gap-3">
                <button type="button" onClick={() => demo('hero')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Live Demo</button>
                <a href="#journey" onClick={cta('hero_try')} className="inline-flex min-h-[48px] items-center rounded-full bg-slate-950 px-6 font-bold text-white hover:bg-slate-800">Experience Interactive LMS</a>
                <a href="#brochures" onClick={cta('hero_brochure')} className="inline-flex min-h-[48px] items-center gap-2 px-2 font-bold text-slate-950 underline decoration-orange-400 underline-offset-4"><Download size={17} aria-hidden="true" /> Download Brochure</a>
              </div>
              <HeroWorkspace />
            </div>
          </section>

          <section className={sec} aria-labelledby="what-title"><div className={`${wrap} grid gap-12 lg:grid-cols-[1.1fr_.9fr]`}>
            <div><Head id="what-title">What is an AI-powered LMS?</Head>{d.definition.map((p) => <p key={p} className="mt-5 max-w-2xl text-lg leading-8">{p}</p>)}<p className="mt-6 max-w-2xl leading-8">Features on this page are marked <StatusTag status="live" /> or <StatusTag status="planned" />. Planned means not released yet, with no date promised.</p></div>
            <dl>{d.quickFacts.map(([k, v]) => <div key={k} className="grid gap-x-6 border-t border-slate-200 py-4 sm:grid-cols-[9rem_1fr]"><dt className="font-black text-slate-950">{k}</dt><dd className="leading-7">{v}</dd></div>)}</dl>
          </div></section>

          <section id="journey" className={`${sec} bg-orange-100`} aria-labelledby="journey-title"><div className={wrap}>
            <Head id="journey-title" sub="Follow one topic, Photosynthesis, through a school term. The class, subject and topic are chosen once and used at every step.">Set a topic once. Use it all year.</Head>
            <div className="mt-12"><TopicJourney /></div>
          </div></section>

          <section id="syllabus" className={sec} aria-labelledby="syl-title"><div className={`${wrap} grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr]`}>
            <div><Head id="syl-title" sub="Upload the syllabus file. AI prepares the units, topics and teaching periods, and the coordinator approves them.">AI-powered syllabus management</Head><FeatureList items={d.syllabusFeatures} className="mt-8" /><p className="mt-6"><Link href="/ai-syllabus-breakup-school" className={link}>How AI syllabus breakup works</Link></p></div>
            <Reveal className="min-w-0 lg:sticky lg:top-24"><SyllabusBoard /></Reveal>
          </div></section>

          <section id="lesson-plans" className={`${sec} bg-slate-100`} aria-labelledby="les-title"><div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
            <Reveal className="min-w-0"><LessonPeek /></Reveal>
            <div><Head id="les-title" sub="Pick the topic for the week. AI drafts objectives, activities, resources, assessment and homework. The teacher edits, saves and can publish the plan to students.">Lesson plans that begin with the syllabus</Head><p className="mt-5 leading-7">Coordinators approve the syllabus breakup today. Approving a single lesson plan with comments is planned.</p><More href="/ai-lesson-plan-generator-school" name="lesson_plan">Explore AI Lesson Plan Generator</More></div>
          </div></section>

          <section id="study-material" className={`${sec} bg-slate-950`} aria-labelledby="mat-title"><div className={wrap}>
            <Head id="mat-title" dark sub="Notes, slides, worksheets and video links sit under the right subject and chapter. Try it as a student.">Study material that students can find</Head>
            <div className="mt-10"><StudentDesk /></div>
            <ul className="mt-10 grid gap-x-12 md:grid-cols-2">{d.materialFeatures.map(([t, st, x]) => <li key={t} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 border-t border-white/20 py-4"><div className="min-w-[13rem] flex-1"><h3 className="font-bold text-white">{t}</h3>{x && <p className="leading-6 text-slate-300">{x}</p>}</div><StatusTag status={st} /></li>)}</ul>
            <p className="mt-6 max-w-3xl leading-7 text-slate-300">Course certificates, discussion forums and course completion tracking are not part of the LMS today.</p>
          </div></section>

          <section id="assignments" className={sec} aria-labelledby="ass-title"><div className={wrap}>
            <Head id="ass-title" sub="Play both parts. Assign the work, submit it as Aarav, then mark it.">Assignments and homework, from both sides</Head>
            <div className="mt-10"><AssignmentLoop /></div><FeatureList items={d.assignmentFeatures} className={twoCol} />
          </div></section>

          <section id="worksheets" className={`${sec} bg-orange-50`} aria-labelledby="ws-title"><div className={wrap}>
            <Head id="ws-title" sub="Choose a chapter, the question types and the level. Review every question before a student sees it.">AI worksheet generator</Head>
            <div className="mt-10"><WorksheetMaker /></div>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-6"><p className="max-w-3xl leading-7">In EduBridge a worksheet is linked to a syllabus topic, so it counts towards that topic’s progress. Five question types are supported: {d.worksheetFeatures.join(', ').toLowerCase()}. Matching questions are not available yet.</p><Link href="/ai-worksheet-generator-school" className={link}>More about AI worksheets</Link></div>
          </div></section>

          <section id="question-papers" className={`${sec} bg-slate-950`} aria-labelledby="qf-title"><div className={wrap}>
            <Head id="qf-title" dark sub="Decide the chapters, marks and difficulty. The paper changes as you choose, and any question can be replaced.">QuestionForge AI: question papers to your pattern</Head>
            <div className="mt-12"><PaperForge /></div>
            <div className="mt-12 grid gap-x-14 gap-y-8 rounded-3xl bg-white p-6 md:p-9 lg:grid-cols-[.7fr_1.3fr]"><div><h3 className="text-2xl font-black text-slate-950">A separate workspace for paper setters</h3><p className="mt-2 leading-7">QuestionForge has its own web login. Tests that students take online are created inside the LMS.</p><More href="/questionforge" name="questionforge">Experience QuestionForge AI</More></div><FeatureList items={d.forgeFeatures} /></div>
          </div></section>

          <section id="tests" className={`${sec} bg-[#b43c0b]`} aria-labelledby="test-title"><div className={wrap}>
            <Reveal className="max-w-3xl"><h2 id="test-title" className="text-balance text-3xl font-black tracking-tight text-white md:text-[2.75rem] md:leading-[1.1]">Online and offline assessments in one place</h2><p className="mt-4 text-lg leading-8 text-white">Take a short test yourself, or see how the same test works on paper.</p></Reveal>
            <div className="mt-10"><TestModes /></div>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 font-bold text-white"><Link href="/cbt" className="underline underline-offset-4">Computer-based tests</Link><Link href="/ai-assessment-evaluation-school" className="underline underline-offset-4">Smart assessments module</Link><Link href="/ai-assessment-evaluation-school" className="underline underline-offset-4">AI assessment and evaluation</Link><button type="button" onClick={() => demo('tests')} className="ml-auto inline-flex min-h-[48px] items-center rounded-full bg-white px-6 text-slate-950 hover:bg-orange-50">Try Smart Assessment Demo</button></div>
          </div></section>

          <section className="py-14" aria-label="Assessment features"><div className={wrap}><FeatureList items={d.testFeatures} className={twoCol.replace('mt-12 ', '')} /></div></section>

          <section id="evaluation" className={`${sec} bg-slate-100`} aria-labelledby="eval-title"><div className={wrap}>
            <Head id="eval-title" sub="AI reads the scan and suggests marks with a reason. Change what you disagree with, approve each answer, then publish.">From handwritten answer sheets to intelligent digital evaluation</Head>
            <div className="mt-10"><AnswerReview /></div>
            <p className="mt-8 max-w-3xl leading-7">Handwriting can be misread, so AI marks are only a suggestion. The teacher’s marks are the result. This sheet is made up and does not belong to a real student.</p>
          </div></section>

          <section id="analytics" className={`${sec} bg-slate-950`} aria-labelledby="gap-title"><div className={wrap}>
            <Head id="gap-title" dark sub="Test marks go back to the syllabus topic. Set the target and see what to teach again, and who needs a hand.">Find the learning gap while there is time to close it</Head>
            <div className="mt-10"><GapFinder /></div>
          </div></section>
          <section className="py-14" aria-label="Performance analysis features"><div className={wrap}><FeatureList items={d.insightFeatures} className={twoCol.replace('mt-12 ', '')} /><p className="mt-6"><Link href="/exam-result-analysis-software" className={link}>See exam result analysis across classes and subjects</Link></p></div></section>

          <section id="online-classes" className={`${sec} border-t border-slate-200`} aria-labelledby="on-title"><div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
            <div><Head id="on-title" sub="Teach in the classroom, on Zoom, or both. An online class belongs to the same class, section and subject.">Online classes and hybrid learning</Head><FeatureList items={d.onlineFeatures} className="mt-8" /><p className="mt-4 text-sm leading-6">Present means 75% of the class time by default. Zoom is the supported meeting service.</p><p className="mt-4"><Link href="/online-class-management-software" className={link}>Online class management with Zoom</Link></p></div>
            <Reveal className="min-w-0"><OnlineClass /></Reveal>
          </div></section>

          <section id="diary" className={`${sec} bg-orange-50`} aria-labelledby="di-title"><div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]`}>
            <DiaryPhone />
            <div><Head id="di-title" sub="Homework, a remark for one child, or a notice for the class. Everyone reads the same entry.">A digital diary that families can check</Head><FeatureList items={d.diaryFeatures} className="mt-8" /><p className="mt-5"><Link href="/modules/digital-diary" className={link}>Digital diary module</Link></p></div>
          </div></section>

          <section id="roles" className={sec} aria-labelledby="ro-title"><div className={wrap}><Head id="ro-title" sub="Six people, one academic record, and a view that fits each job.">Who sees what in the LMS</Head><div className="mt-8"><RoleDesk /></div></div></section>

          <section id="schools-colleges" className="scroll-mt-20" aria-labelledby="sc-title"><h2 id="sc-title" className="sr-only">LMS for schools and LMS for colleges</h2><div className="grid lg:grid-cols-2">
            {[['LMS for schools', 'Built around classes, sections and families.', d.schools, 'SCHOOL', 'bg-orange-100', 'text-orange-900 decoration-orange-400'], ['LMS for colleges', 'Built around programs, semesters and faculty.', d.colleges, 'COLLEGE', 'bg-slate-200', 'text-slate-950 decoration-slate-500']].map(([h, p, x, g, bg, tone], i) => <div key={h} className={`${bg} px-5 py-16 md:px-8 md:py-24`}><div className={`max-w-[36rem] ${i ? 'lg:ml-10' : 'lg:ml-auto lg:mr-10'}`}><h3 className="text-3xl font-black text-slate-950 md:text-4xl">{h}</h3><p className="mt-2 text-lg leading-8">{p}</p><ul className="mt-6">{x.points.map((t) => <li key={t} className="flex gap-3 border-t border-slate-950/15 py-3 leading-7"><Check size={19} className="mt-1 shrink-0 text-orange-800" aria-hidden="true" />{t}</li>)}</ul><p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">{x.links.map(([href, l]) => <Link key={href} href={href} className={`font-bold underline underline-offset-4 ${tone}`}>{l}</Link>)}</p><button type="button" onClick={() => demo(g.toLowerCase(), g)} className="mt-7 min-h-[48px] rounded-full bg-slate-950 px-6 font-bold text-white hover:bg-slate-800">Discuss your {g.toLowerCase()}’s requirements</button></div></div>)}
          </div></section>

          <section id="mobile" className={sec} aria-labelledby="mob-title"><div className={wrap}>
            <Head id="mob-title" sub="Android and iOS apps can carry your institution’s name and logo. They use the same records as the web, but not every feature is in every app.">Learning on a phone, tablet or computer</Head>
            <div className="mt-10"><table className="w-full table-fixed text-left text-sm md:text-base"><thead><tr className="align-bottom text-slate-950"><td className="w-[34%]" />{[['Web', Laptop, 'Computer or tablet'], ['Staff app', Tablet, 'Android and iOS'], ['Student app', Smartphone, 'Android and iOS']].map(([t, Icon, x]) => <th key={t} scope="col" className="pb-4 pr-4"><Icon size={26} className="mb-2 text-orange-700" aria-hidden="true" /><span className="block font-black md:text-lg">{t}</span><span className="hidden text-sm font-semibold sm:block text-slate-600">{x}</span></th>)}</tr></thead><tbody>{d.devices.map(([t, ...v]) => <tr key={t} className="border-t border-slate-200"><th scope="row" className="py-3 pr-3 font-bold text-slate-950">{t}</th>{v.map((x, i) => <td key={i} className={`py-3 pr-4 font-semibold ${/^No/.test(x) ? 'text-slate-600' : 'text-emerald-800'}`}>{x}</td>)}</tr>)}</tbody></table></div>
            <p className="mt-6 max-w-3xl leading-7">Parents use the student app with the family’s login. Page scanning works on Android phones, and photos or PDFs can be uploaded elsewhere. <Link href="/branded-mobile-apps-for-schools-colleges" className={link}>See the mobile apps</Link></p>
          </div></section>

          <section id="compare" className={`${sec} bg-slate-100`} aria-labelledby="cmp-title"><div className={wrap}>
            <Head id="cmp-title" sub="A basic standalone LMS is a good way to share files and set work. Products differ, so check the points that matter to you.">Basic LMS compared with EduBridge ERP and LMS</Head>
            <table className="mt-10 w-full text-left text-sm max-[359px]:text-xs md:text-base"><thead><tr className="align-bottom"><td /><th scope="col" className="pb-3 pr-3 md:pr-8">Basic standalone LMS</th><th scope="col" className="pb-3 text-orange-800">EduBridge ERP and LMS</th></tr></thead><tbody>{d.comparison.map(([k, a, b]) => <tr key={k} className="border-t border-slate-300 align-top"><th scope="row" className="w-[28%] py-3.5 pr-3 font-black text-slate-950 md:pr-8">{k}</th><td className="w-[32%] py-3.5 pr-3 leading-6 md:pr-8">{a}</td><td className="py-3.5 font-semibold leading-6 text-slate-950">{b}</td></tr>)}</tbody></table>
          </div></section>

          <section id="privacy" className={sec} aria-labelledby="gov-title"><div className={`${wrap} grid gap-12 lg:grid-cols-[.8fr_1.2fr]`}>
            <Head id="gov-title" sub="Student work is sensitive. These are the controls in the product today.">AI under a teacher’s control</Head>
            <div><dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">{d.governance.map(([t, x]) => <div key={t} className="border-t-4 border-slate-950 pt-3"><dt className="text-lg font-black text-slate-950">{t}</dt><dd className="mt-1 leading-7">{x}</dd></div>)}</dl><p className="mt-7 leading-7">AI features send the lesson text or scanned pages to an AI provider for processing. Ask us which provider is used and what is shared. The demos on this page run in your browser with sample data and call no AI service.</p></div>
          </div></section>

          <section id="videos" className={`${sec} bg-slate-950`} aria-labelledby="vid-title"><div className={wrap}><Head id="vid-title" dark sub="Recorded in EduBridge. Some screens have been updated since.">Watch the real product</Head><div className="mt-10"><Videos videos={videos} /></div></div></section>

          <section id="faq" className={sec} aria-labelledby="faq-title"><div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions about EduBridge LMS</Head><div className="mt-10 space-y-3">{d.faqs.map((f, i) => <details key={f.q} className="home-faq group" open={i === 0}><summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-orange-700 transition group-open:rotate-90" aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div></div></section>

          <section className="bg-orange-50 py-16 md:py-20" aria-labelledby="hub-title"><div className={wrap}><Head id="hub-title">Go deeper into each part</Head><div className="mt-9 grid gap-10 md:grid-cols-3">{d.hub.map(([h, l]) => <div key={h}><h3 className="text-xl font-black text-slate-950">{h}</h3><ul className="mt-3">{l.map(([href, t]) => <li key={href} className="border-t border-orange-200"><Link href={href} className="flex min-h-[48px] items-center justify-between gap-3 font-semibold text-slate-900 hover:text-orange-800">{t}<ArrowRight size={16} className="shrink-0 text-orange-700" aria-hidden="true" /></Link></li>)}</ul></div>)}</div></div></section>

          <section id="brochures" className="scroll-mt-20 bg-[#b43c0b] py-16 text-white md:py-24" aria-labelledby="cta-title"><div className={wrap}>
            <h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Bring one topic. See the whole cycle.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8">In a live demo we will take a topic from your syllabus through a lesson plan, a test and a reviewed result.</p>
            <div className="mt-9 flex flex-wrap gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-slate-950 px-7 font-bold hover:bg-slate-800"><CalendarCheck size={18} aria-hidden="true" /> Request a Free LMS Demo</button><Link href="/contact" onClick={cta('final_contact')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-bold text-slate-950 hover:bg-orange-50"><MessageSquare size={18} aria-hidden="true" /> Discuss Your Institution’s Requirements</Link></div>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-1"><BrochureDownloadButton location="lms_final_school" className="inline-flex min-h-[44px] items-center gap-2 font-bold underline underline-offset-4"><Download size={17} aria-hidden="true" /> Download School ERP Brochure</BrochureDownloadButton><BrochureDownloadButton brochure={collegeErpBrochure} location="lms_final_college" className="inline-flex min-h-[44px] items-center gap-2 font-bold underline underline-offset-4"><Download size={17} aria-hidden="true" /> Download College ERP Brochure</BrochureDownloadButton></div>
          </div></section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
