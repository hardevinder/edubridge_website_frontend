import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, CalendarCheck, Check, Download, MessageSquare, Play, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import BrochureDownloadButton from '../components/brochure/BrochureDownloadButton';
import HeroNotebook from '../components/lessonplan/HeroNotebook';
import { FeatureList, Head, StatusTag } from '../components/invigilation/ui';
import * as d from '../data/lessonPlan';
import { openDemo, track } from '../utils/track';
import s from '../styles/LessonPlan.module.css';
// Plain imports on purpose: next/dynamic can leave a section out of the server HTML when many pages build at once.
import LessonDemo from '../components/lessonplan/LessonDemo';
import MaterialFlow from '../components/lessonplan/MaterialFlow';
import SyllabusPlanner from '../components/lessonplan/SyllabusPlanner';
import LeadershipBoard from '../components/lessonplan/LeadershipBoard';
import ImproveLesson from '../components/lessonplan/ImproveLesson';
import RoleViews from '../components/lessonplan/RoleViews';
import Devices from '../components/lessonplan/Devices';
import { socialProfiles } from '../data/social';

const base = 'https://www.edubridgeerp.in';
const path = '/ai-lesson-plan-generator-school';
const pageUrl = `${base}${path}`;
const title = 'AI Lesson Plan Generator for Schools & Teachers | EduBridge';
const description = 'Create syllabus-aligned lesson plans with AI. Plan classroom activities, learning outcomes and assessments with EduBridge School ERP and LMS.';
const ogImage = '/images/og-ai-lesson-plan.jpg';
const video = { id: '7OnB0fdPtGc', title: 'AI lesson plans, tests, evaluation and analytics', text: 'A recorded walkthrough of the academic side of EduBridge: plan, test, evaluate and suggest remedial work.', date: '2026-03-04T00:39:17-08:00' };

const live = [d.featureGroups.flatMap((g) => g.items), d.materialFeatures, d.leadershipFeatures].flat().filter((f) => f[1] === 'live').map((f) => f[0]);
const schemas = [
  { '@type': 'Organization', '@id': `${base}/#organization`, name: 'EduBridge ERP', url: `${base}/`, logo: `${base}/logo.png`, email: 'info@edubridgeerp.in', telephone: '+91 94178 73297', sameAs: socialProfiles }, // same identity as the home page
  { '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${pageUrl}#software` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, primaryImageOfPage: `${base}${ogImage}`, inLanguage: 'en-IN' },
  {
    '@type': 'SoftwareApplication', '@id': `${pageUrl}#software`, name: 'EduBridge AI Lesson Planning', url: pageUrl, applicationCategory: 'EducationalApplication', applicationSubCategory: 'Lesson planning software', operatingSystem: 'Web, iOS, Android',
    image: `${base}${ogImage}`, description, provider: { '@id': `${base}/#organization` }, areaServed: { '@type': 'Country', name: 'India' }, isPartOf: { '@type': 'SoftwareApplication', name: 'EduBridge ERP', url: `${base}/` },
    featureList: live, // available features only
  },
  { '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [['Home', `${base}/`], ['AI-Powered LMS', `${base}/lms`], ['AI Lesson Plan Generator', pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  { '@type': 'VideoObject', name: video.title, description: video.text, thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`, uploadDate: video.date, duration: 'PT4M56S', embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}` },
  { '@type': 'FAQPage', mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

const demo = (where) => { track('cta_click', { cta: `lesson_plan_${where}_demo` }); openDemo(`lesson_plan_${where}`, { product: 'LMS', institutionGroup: 'SCHOOL', enquirySource: `ai-lesson-plan:${where}` }); };
const cta = (name) => () => track('cta_click', { cta: `lesson_plan_${name}` });
const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const sec = 'scroll-mt-20 py-16 md:py-24';
const link = 'font-bold text-orange-800 underline decoration-orange-300 underline-offset-4 hover:decoration-orange-700';
const twoCol = 'md:columns-2 md:gap-12 md:divide-y-0 md:border-y-0 [&>li]:break-inside-avoid md:[&>li]:!border-t md:[&>li]:border-slate-200';

function Walkthrough() {
  const [play, setPlay] = useState(false);
  const cls = 'relative block aspect-video w-full overflow-hidden rounded-3xl bg-slate-950';
  if (play) return <iframe className={cls} src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`} title={video.title} referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />;
  return (
    <button type="button" className={`${cls} group`} aria-label={`Play video: ${video.title}, 4 minutes 56 seconds`} onClick={() => { setPlay(true); track('video_play', { video_id: video.id, video_title: video.title }); }}>
      <Image src={`/images/school-system/video-${video.id}.webp`} alt={`Thumbnail of the EduBridge video “${video.title}”`} fill sizes="(max-width: 1024px) 100vw, 700px" className="object-cover" />
      <span className="absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#cc4a10] text-white shadow-2xl transition group-hover:scale-105"><Play size={32} fill="currentColor" className="ml-1" aria-hidden="true" /></span>
    </button>
  );
}

export default function AiLessonPlanPage() {
  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title} exactTitle description={description} path={path} image={ogImage}
        keywords={['AI lesson plan generator for schools', 'AI lesson plan generator for teachers', 'AI lesson planner', 'AI lesson planning software', 'school lesson plan management software', 'syllabus-based lesson plan generator', 'teacher lesson planning software', 'AI lesson plan generator India', 'school academic planning software']}
      />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...x }) }} />)}
      <Navbar />
      <MotionConfig reducedMotion="user">
        <main>
          <section className="overflow-hidden bg-slate-950 text-white">
            <div className={`${wrap} grid items-center gap-12 pb-16 pt-10 md:pb-20 md:pt-14 lg:grid-cols-2 lg:gap-16`}>
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-7 text-sm font-semibold text-slate-300"><Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <Link href="/lms" className="hover:text-white">AI-Powered LMS</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="text-white">AI Lesson Plan Generator</span></nav>
                <h1 className="text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-5xl lg:text-[3.6rem]">AI Lesson Plan Generator for Schools &amp; Teachers</h1>
                <p className="mt-6 text-xl font-bold leading-8 text-orange-300">Transform the way teachers plan, teach and assess with artificial intelligence.</p>
                <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">Create structured, editable lesson plans from your school’s own syllabus. Then connect them with classroom activities, worksheets, tests and syllabus progress in EduBridge ERP and LMS.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => demo('hero')} className="btn-primary"><CalendarCheck size={18} aria-hidden="true" /> Request a Live Demo</button>
                  <a href="#demo" onClick={cta('hero_try')} className="btn-secondary-dark">Try Interactive Lesson Plan Demo</a>
                </div>
                <BrochureDownloadButton location="lesson_plan_hero" className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-bold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"><Download size={17} aria-hidden="true" /> Download School ERP Brochure</BrochureDownloadButton>
              </div>
              <HeroNotebook />
            </div>
          </section>

          <section className={sec} aria-labelledby="what-title">
            <div className={`${wrap} grid gap-12 lg:grid-cols-[1.15fr_.85fr]`}>
              <Reveal><h2 id="what-title" className="text-balance text-3xl font-black tracking-tight text-slate-950 md:text-[2.75rem] md:leading-[1.1]">What is an AI lesson plan generator?</h2>{d.definition.map((p) => <p key={p} className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">{p}</p>)}
                <div className="mt-8 border-t border-slate-200 pt-6"><p className="font-bold text-slate-950">Labels on this page</p><ul className="mt-3 space-y-2.5 text-slate-700"><li><StatusTag status="live" className="mr-2" />Working in EduBridge today.</li><li><StatusTag status="setup" className="mr-2" />Built into the ERP engine. We switch it on for your school.</li><li><StatusTag status="planned" className="mr-2" />Not released yet, no date promised.</li></ul></div></Reveal>
              <Reveal delay={0.08}><dl className="rounded-3xl bg-orange-50 px-6 py-3 md:px-8">{d.quickFacts.map(([k, v]) => <div key={k} className="border-b border-orange-200 py-4 last:border-0"><dt className="font-black text-slate-950">{k}</dt><dd className="mt-1 leading-7 text-slate-700">{v}</dd></div>)}</dl></Reveal>
            </div>
          </section>

          <section id="demo" className={`${sec} bg-slate-950`} aria-labelledby="demo-title">
            <div className={wrap}>
              <Head id="demo-title" dark sub="Choose a class, a topic and a way of teaching. Tick the objectives you want, and the outcomes, questions and timing change with them.">Plan a lesson yourself</Head>
              <div className="mt-10"><LessonDemo /></div>
              <div className="mt-8 grid gap-6 text-slate-300 md:grid-cols-[1.6fr_1fr]"><p className="max-w-3xl leading-7"><b className="text-white">How this differs from the product:</b> in EduBridge the teacher chooses class, subject, week and syllabus topic. AI then drafts the method, activities and number of periods for the teacher to change. The minute-by-minute timing and reflection prompts shown here are not separate fields in the ERP form.</p><p className="self-center md:text-right"><button type="button" onClick={() => demo('after_demo')} className="btn-primary">See it with your own syllabus</button></p></div>
            </div>
          </section>

          <section id="study-material" className={`${sec} border-b border-orange-100 bg-orange-50`} aria-labelledby="mat-title">
            <div className={wrap}>
              <Head id="mat-title" sub="You already have the chapter. AI can read it and prepare a first draft for the topic you are teaching.">Lesson plans from your study material</Head>
              <p className="mt-5"><StatusTag status="setup" className="mr-2 bg-white" /><span className="font-semibold">Drafting from a chapter file is switched on during setup.</span></p>
              <div className="mt-10"><MaterialFlow /></div>
              <h3 className="mt-14 text-xl font-black text-slate-950">What you can start from</h3><FeatureList items={d.materialFeatures} className={`mt-4 ${twoCol} [&>li]:!border-orange-200`} />
            </div>
          </section>

          <section id="features" className={sec} aria-labelledby="feat-title">
            <div className={wrap}>
              <Head id="feat-title" sub="Everything a teacher needs for one lesson, kept together from the first draft to the last result.">Lesson plan management, from draft to results</Head>
              <div className="mt-12 space-y-14">
                {d.featureGroups.map((g) => <Reveal key={g.id} className="grid gap-x-14 gap-y-5 lg:grid-cols-[.6fr_1.4fr]"><div><h3 className="text-2xl font-black text-slate-950 md:text-3xl">{g.title}</h3><p className="mt-2 text-lg leading-8 text-slate-600">{g.text}</p></div><FeatureList items={g.items} /></Reveal>)}
              </div>
              <p className="mt-12 max-w-4xl rounded-2xl bg-slate-100 p-6 leading-7 text-slate-800">{d.notBuiltIn}</p>
            </div>
          </section>

          <section id="syllabus" className={`${sec} bg-slate-100`} aria-labelledby="syl-title">
            <div className={wrap}>
              <Head id="syl-title" sub="A plan is only useful if the class gets through the syllabus. EduBridge follows each unit from the calendar to the test result.">Syllabus-based lesson planning for the whole year</Head>
              <ol className="mt-10 grid gap-x-4 gap-y-6 grid-cols-2 sm:grid-cols-4 lg:grid-cols-8">{d.yearFlow.map(([t, x], i) => <li key={t} className={`relative border-t-4 pt-3 ${i === 3 ? 'border-[#cc4a10]' : 'border-slate-400'}`}><h3 className="font-black leading-5 text-slate-950">{t}</h3><p className="mt-1.5 text-sm leading-5 text-slate-700">{x}</p>{i < 7 && <ArrowRight size={16} className="absolute -right-3 -top-[10px] hidden rounded-full bg-slate-100 text-orange-700 lg:block" aria-hidden="true" />}</li>)}</ol>
              <div className="mt-14 grid items-start gap-10 lg:grid-cols-[.7fr_1.3fr]">
                <div><h3 className="text-2xl font-black text-slate-950">Taught is not the same as learned</h3><p className="mt-3 text-lg leading-8 text-slate-700">In EduBridge a unit counts as complete when the lesson is taught, a worksheet and a test have been given, and the class average reaches your target.</p><p className="mt-3 leading-7 text-slate-700">Try it. Open Photosynthesis, tick what has been done and move the class average above and below {d.mastery}%.</p><p className="mt-5"><Link href="/ai-syllabus-breakup-school" className={link}>See how AI prepares the syllabus breakup</Link></p></div>
                <Reveal className="min-w-0"><SyllabusPlanner /></Reveal>
              </div>
              <h3 className="mt-16 text-2xl font-black text-slate-950">A standalone AI tool and a connected school ERP</h3>
              <div className="mt-5 overflow-x-auto" tabIndex={0} role="region" aria-label="Standalone AI tool compared with EduBridge"><table className="w-full text-left text-sm md:text-base"><thead><tr className="align-bottom"><td /><th scope="col" className="pb-3 pr-3 text-slate-600 md:pr-6">Standalone text generator</th><th scope="col" className="pb-3 text-orange-800">EduBridge ERP and LMS</th></tr></thead><tbody>{d.standaloneCompare.map(([k, a, b]) => <tr key={k} className="border-t border-slate-300 align-top"><th scope="row" className="py-3.5 pr-3 font-black text-slate-950 md:pr-6">{k}</th><td className="py-3.5 pr-3 leading-6 md:pr-6 md:leading-7">{a}</td><td className="py-3.5 font-semibold leading-6 text-slate-950 md:leading-7">{b}</td></tr>)}</tbody></table></div>
            </div>
          </section>

          <section id="leadership" className={`${sec} bg-slate-950`} aria-labelledby="lead-title">
            <div className={wrap}>
              <Head id="lead-title" dark sub="Nobody has to collect registers on Saturday. Coordinators, HODs and principals work from what teachers have already recorded.">Academic planning software for coordinators, HODs and principals</Head>
              <Reveal delay={0.05} className="mt-10"><LeadershipBoard /></Reveal>
              <ul className="mt-10 grid gap-x-12 md:grid-cols-2">{d.leadershipFeatures.map(([t, st, x]) => <li key={t} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 border-t border-white/20 py-4"><div className="min-w-[13rem] flex-1"><h3 className="font-bold leading-6 text-white">{t}</h3><p className="mt-0.5 leading-6 text-slate-300">{x}</p></div><StatusTag status={st} className="mt-0.5" /></li>)}</ul>
            </div>
          </section>

          <section id="improve" className={sec} aria-labelledby="imp-title">
            <div className={wrap}>
              <Head id="imp-title" sub="Small changes make a plan easier to teach. This is how we want AI to help a teacher look again, one suggestion at a time.">Improving a lesson plan, with the teacher in charge</Head>
              <p className="mt-5 max-w-3xl leading-7"><StatusTag status="planned" className="mr-2" />AI comments on the quality of a plan are a concept. Today teachers can edit any field or ask AI for a fresh draft.</p>
              <div className="mt-10"><ImproveLesson /></div>
              <p className="mt-8 max-w-3xl leading-7 text-slate-700">We show no score, on purpose. A suggestion about a lesson plan is not a measure of a teacher, and the final decision belongs to the teacher and the school’s academic staff.</p>
            </div>
          </section>

          <section id="lms" className={`${sec} border-y border-orange-100 bg-orange-50`} aria-labelledby="eco-title">
            <div className={`${wrap} grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr]`}>
              <div className="lg:sticky lg:top-28"><Head id="eco-title" sub="Work done for the lesson leads into practice, tests and results, because they share the same class, subject and syllabus unit.">One lesson plan, seven next steps</Head>
                <Link href="/lms" onClick={cta('ecosystem_lms')} className="btn-primary mt-8">Explore AI-Powered LMS <ArrowRight size={17} aria-hidden="true" /></Link></div>
              <div><p className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-lg font-black text-white"><Sparkles size={19} className="text-orange-300" aria-hidden="true" /> AI Lesson Plan</p>
                <ul className={`${s.tree} ml-6`}>{d.ecosystem.map(([t, , x, href, label]) => <li key={t} className="pt-4"><div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-orange-200 pb-4"><div className="min-w-[14rem] flex-1"><h3 className="text-lg font-black text-slate-950">{t}</h3><p className="leading-7 text-slate-700">{x}</p></div>{href[0] === '#' ? <a href={href} className={link}>{label}</a> : <Link href={href} className={link}>{label}</Link>}</div></li>)}</ul></div>
            </div>
          </section>

          <section id="roles" className={sec} aria-labelledby="roles-title">
            <div className={wrap}><Head id="roles-title" sub="Each person sees the part of planning they are responsible for.">What changes for each role</Head><div className="mt-8"><RoleViews /></div></div>
          </section>

          <section id="devices" className={`${sec} bg-slate-100`} aria-labelledby="dev-title">
            <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2`}>
              <Reveal className="min-w-0"><Devices /></Reveal>
              <div><Head id="dev-title" sub="Plan at a desk or on the bus home. The staff app runs on Android and iOS and uses the same records.">Lesson planning on a computer and a phone</Head>
                <table className="mt-8 w-full text-left"><thead><tr className="text-sm text-slate-600"><td /><th scope="col" className="w-16 pb-2">Web</th><th scope="col" className="w-24 pb-2">App</th></tr></thead><tbody>{d.devices.map(([t, w, a]) => <tr key={t} className="border-t border-slate-300"><th scope="row" className="py-3 pr-4 font-semibold leading-6 text-slate-900">{t}</th><td className="py-3 font-bold text-emerald-800">{w}</td><td className={`py-3 font-bold ${a === 'Yes' ? 'text-emerald-800' : 'text-slate-600'}`}>{a}</td></tr>)}</tbody></table></div>
            </div>
          </section>

          <section id="video" className={sec} aria-labelledby="vid-title">
            <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1.25fr_.75fr]`}><Walkthrough /><div><Head id="vid-title" sub={video.text}>See the real product</Head><p className="mt-4 leading-7 text-slate-700">Recorded in March 2026. Some screens have been updated since then.</p><button type="button" onClick={() => demo('video')} className="btn-primary mt-7"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Demo</button></div></div>
          </section>

          <section id="compare" className={`${sec} border-t border-slate-200`} aria-labelledby="compare-title">
            <div className={wrap}>
              <Head id="compare-title">Traditional and AI-assisted lesson planning</Head>
              <div className="mt-10 hidden grid-cols-[.7fr_1fr_1.2fr] gap-8 px-6 pb-3 font-bold md:grid" aria-hidden="true"><span /><span className="text-slate-600">Traditional planning</span><span className="text-orange-800">EduBridge AI-assisted planning</span></div>
              <dl className="mt-8 md:mt-0">{d.comparison.map(([k, a, b]) => <div key={k} className="grid gap-2 border-t border-slate-200 py-4 md:grid-cols-[.7fr_1fr_1.2fr] md:gap-8 md:px-6"><dt className="font-black text-slate-950">{k}</dt><dd className="leading-7 text-slate-600"><span className="font-bold md:sr-only">Traditional: </span>{a}</dd><dd className="flex items-start gap-2 font-semibold leading-7 text-slate-950"><Check size={17} className="mt-1.5 shrink-0 text-orange-700" aria-hidden="true" /><span><span className="font-bold text-orange-800 md:sr-only">EduBridge: </span>{b}</span></dd></div>)}</dl>
            </div>
          </section>

          <section id="faq" className={`${sec} bg-slate-50`} aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8"><Head id="faq-title" center>Questions about AI lesson planning</Head><div className="mt-10 space-y-3">{d.faqs.map((f, i) => <details key={f.q} className="home-faq group" open={i === 0}><summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-orange-700 transition group-open:rotate-90" aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div></div>
          </section>

          <section className="py-16 md:py-20" aria-labelledby="rel-title">
            <div className={wrap}><Head id="rel-title">Explore the rest of EduBridge</Head><ul className="mt-8 grid gap-x-12 md:grid-cols-2">{d.related.map(([href, t, x]) => <li key={href} className="border-t border-slate-200"><Link href={href} className="group flex items-center justify-between gap-4 py-4"><span><b className="block text-slate-950 group-hover:text-orange-800">{t}</b><span className="leading-6 text-slate-600">{x}</span></span><ArrowRight size={18} className="shrink-0 text-orange-700 transition group-hover:translate-x-1" aria-hidden="true" /></Link></li>)}</ul></div>
          </section>

          <section className="bg-[#b43c0b] py-16 text-white md:py-24" aria-labelledby="cta-title">
            <div className={wrap}>
              <h2 id="cta-title" className="max-w-4xl text-balance text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">Bring one chapter. See it planned.</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8">Choose any chapter your teachers are about to start. In the demo we will take it from syllabus to lesson plan to test, using your classes and subjects.</p>
              <div className="mt-9 flex flex-wrap items-center gap-3"><button type="button" onClick={() => demo('final')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-slate-950 px-7 font-bold hover:bg-slate-800"><CalendarCheck size={18} aria-hidden="true" /> Book a Free Demo</button><Link href="/contact" onClick={cta('final_contact')} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-bold text-slate-950 hover:bg-orange-50"><MessageSquare size={18} aria-hidden="true" /> Talk to an Academic Technology Expert</Link></div>
              <div className="mt-5 flex flex-wrap gap-x-7 gap-y-1"><a href="#demo" onClick={cta('final_try')} className="inline-flex min-h-[44px] items-center gap-2 font-bold underline underline-offset-4">Experience AI Lesson Planning</a><BrochureDownloadButton location="lesson_plan_final" className="inline-flex min-h-[44px] items-center gap-2 font-bold underline underline-offset-4"><Download size={17} aria-hidden="true" /> Download School ERP Brochure</BrochureDownloadButton></div>
            </div>
          </section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
