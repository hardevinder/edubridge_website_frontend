import { useState } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight, Bot, Building2, CheckCircle2, Database, ExternalLink, GraduationCap, Landmark, Lock, MessageCircle, Network, Phone as PhoneIcon,
  PlayCircle, School, ShieldCheck, Smartphone, UserCheck, UsersRound, WifiOff,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import RequestDemoForm from '../components/RequestDemoForm';
import SmartScanDemo from '../components/fieldpro/SmartScanDemo';
import VisitDemo from '../components/fieldpro/VisitDemo';
import { AssignDemo, TeamDemo } from '../components/fieldpro/ManagerDemos';
import { FeatureGrid, Phone, RoleSwitcher, VideoCard, youtubeId } from '../components/fieldpro/parts';
import { FIELDPRO_PATH } from '../data/fieldproDefaults';
import { openDemo, track } from '../utils/track';
import { socialProfiles } from '../data/social';

const base = 'https://www.edubridgeerp.in';
const CRM_VIDEO = 'fL4VYH0pvrA'; // long-form Admissions CRM demo embedded on /admission-crm
const WHATSAPP = 'https://wa.me/919417873297?text=' + encodeURIComponent('Hi, I would like to know more about EduBridge FieldPro for our admission field team.');

const flow = [
  [Bot, 'AI Website Chatbot', 'Answers website visitors 24/7 and captures enquiries with consent.', '/ai-chatbot', 'Separate product; automatic sync of chatbot leads into the CRM is in development.'],
  [Database, 'Admissions CRM', 'One record for every enquiry: counsellors, calls, campus visits, marketing and admissions.', '/admission-crm', 'Live: the web CRM used by management, counsellors and reception.'],
  [Smartphone, 'EduBridge FieldPro', 'Field executives capture enquiries by SmartScan, QR, voice and visits.', '#field-executive', 'Live: the same backend and data as the web CRM.'],
  [UserCheck, 'Manager review & coordination', 'Managers approve scans and expenses, plan activities and set targets.', '#field-manager', 'Live in the Field Manager app.'],
  [GraduationCap, 'Admission conversion', 'Counsellors follow up and admit; the status change is recorded in the CRM.', '/admission-crm', 'Admitted status is set in the web CRM, not by field roles.'],
];

const institutions = [
  [School, 'Schools', 'Send staff to nearby schools and coaching centres for Class XI, Nursery or new-session admissions; scan registers from seminars and track follow-ups to campus visits.'],
  [GraduationCap, 'Colleges', 'Run Class XII outreach in your catchment districts, collect course-wise enquiries and see which cities and sources produce admissions.'],
  [Landmark, 'Universities', 'Coordinate larger regional teams with per-executive targets, team leaderboards, regional analytics and approvals before data enters the CRM.'],
  [Building2, 'Educational groups', 'Keep each institution’s enquiries and teams separate while management sees the whole picture in the web CRM.'],
  [UsersRound, 'Any institution with a field team', 'Replace paper registers, WhatsApp updates and expense slips with one structured, auditable workflow.'],
];

const outcomes = ['Less repetitive manual data entry', 'Organised follow-ups with reminders', 'All field activity in one place', 'Clear visibility for managers', 'Structured target tracking', 'Verification and approval before import'];

export default function FieldProPage({ content }) {
  const [formMode, setFormMode] = useState('demo');
  const url = `${base}${FIELDPRO_PATH}`;
  const { seo, hero, ctas, videos, screenshots } = content;
  const demo = (source) => { track('cta_click', { cta: 'fieldpro_demo', source }); openDemo(`fieldpro_${source}`); };
  const callback = () => { setFormMode('callback'); track('cta_click', { cta: 'fieldpro_callback' }); document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' }); };

  const videoSchemas = Object.values(videos).filter((v) => youtubeId(v.url) && v.uploadDate && v.duration).map((v) => {
    const id = youtubeId(v.url);
    return { '@context': 'https://schema.org', '@type': 'VideoObject', '@id': `${url}#video-${id}`, name: v.title, description: v.summary, thumbnailUrl: [`https://i.ytimg.com/vi/${id}/oar2.jpg`, `https://i.ytimg.com/vi/${id}/hqdefault.jpg`], uploadDate: v.uploadDate, duration: v.duration, contentUrl: v.url, embedUrl: `https://www.youtube-nocookie.com/embed/${id}`, publisher: { '@id': `${base}/#organization` } };
  });
  const allShots = [...screenshots.executive, ...screenshots.manager];
  const schemas = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#webpage`, url, name: seo.title, description: seo.description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${url}#software` }, breadcrumb: { '@id': `${url}#breadcrumb` }, primaryImageOfPage: `${base}${seo.ogImage}`, inLanguage: 'en-IN' },
    { '@context': 'https://schema.org', '@type': 'Organization', '@id': `${base}/#organization`, name: 'EduBridge ERP', url: `${base}/`, logo: `${base}/logo.png`, email: 'info@edubridgeerp.in', telephone: '+91 94178 73297', sameAs: socialProfiles },
    { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${url}#software`, name: 'EduBridge FieldPro', alternateName: ['EduBridge Field Executive App', 'EduBridge Field Manager App'], applicationCategory: 'BusinessApplication', applicationSubCategory: 'Admission field force management software', operatingSystem: 'Android', url, description: seo.description, screenshot: allShots.map((s) => `${base}${s.src}`), provider: { '@id': `${base}/#organization` }, isPartOf: { '@type': 'SoftwareApplication', name: 'EduBridge Admissions CRM', url: `${base}/admission-crm` }, featureList: [...content.executiveFeatures, ...content.managerFeatures].map((f) => f.title), ...(content.downloads.android ? { downloadUrl: content.downloads.android, installUrl: content.downloads.android } : {}) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'Admissions CRM', item: `${base}/admission-crm` }, { '@type': 'ListItem', position: 3, name: 'EduBridge FieldPro', item: url }] },
    ...videoSchemas,
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: content.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={seo.title} exactTitle description={seo.description} path={FIELDPRO_PATH} image={seo.ogImage} keywords={['admission field force management software', 'field force management software for education', 'admission field executive app', 'admission field manager app', 'college admission field management software', 'AI student register scanner', 'field visit management app', 'admission team performance tracking', 'field expense management software']} />
      {schemas.map((x) => <script key={x['@id'] || x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />

      <MotionConfig reducedMotion="user">
        <main>
          {/* HERO */}
          <section className="relative overflow-hidden bg-[#0b1330] text-white">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(249,115,22,.25),transparent_35%),radial-gradient(circle_at_10%_85%,rgba(37,99,235,.3),transparent_40%)]" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 md:px-8 md:pt-14 lg:grid-cols-[1.05fr_.95fr]">
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold text-slate-400">
                  <ol className="flex flex-wrap items-center gap-1.5"><li><Link href="/" className="hover:text-white">Home</Link></li><li aria-hidden="true">/</li><li><Link href="/admission-crm" className="hover:text-white">Admissions CRM</Link></li><li aria-hidden="true">/</li><li aria-current="page" className="text-slate-200">EduBridge FieldPro</li></ol>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-orange-300"><Smartphone size={14} /> {hero.brand} · Android</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.06] tracking-[-.035em] md:text-5xl lg:text-[3.4rem]">{hero.heading}</h1>
                <p className="mt-4 text-xl font-black leading-snug text-orange-300 md:text-2xl">{hero.subheading}</p>
                <p className="mt-5 max-w-xl text-base leading-8 text-slate-300 md:text-lg">{hero.description}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => demo('hero')} className="btn-primary">{ctas.demoLabel} <ArrowRight size={18} /></button>
                  <a href="#videos" className="btn-secondary-dark gap-2"><PlayCircle size={18} /> {ctas.videoLabel}</a>
                </div>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold">
                  <a href="#field-executive" className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white">Explore Field Executive App <ArrowRight size={15} /></a>
                  <a href="#field-manager" className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white">Explore Field Manager App <ArrowRight size={15} /></a>
                </div>
                {content.downloads.android && <a href={content.downloads.android} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-bold hover:bg-white/10">Get it on Google Play <ExternalLink size={15} /></a>}
              </div>
              <div className="relative min-w-0">
                <div className="flex items-start justify-center gap-4 sm:gap-6">
                  <div className="w-[44%] max-w-[250px]"><p className="mb-3 text-center text-xs font-black uppercase tracking-widest text-orange-300">Field Executive</p><Phone shot={screenshots.executive[0]} priority /></div>
                  <div className="mt-12 w-[44%] max-w-[250px]"><p className="mb-3 text-center text-xs font-black uppercase tracking-widest text-blue-300">Field Manager</p><Phone shot={screenshots.manager[0]} priority /></div>
                </div>
                <div className="fp-link absolute left-1/2 top-[46%] hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-slate-950/90 px-4 py-2 text-xs font-black shadow-2xl backdrop-blur sm:flex" aria-hidden="true">
                  <span className="fp-dot" /> Admissions CRM <span className="text-slate-400">· same data</span>
                </div>
              </div>
            </div>
          </section>

          <nav aria-label="On this page" className="sticky top-20 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
            <ul className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-5 py-3 text-sm font-bold text-slate-600 md:px-8">
              {[['#apps', 'Two apps'], ['#smartscan', 'AI SmartScan'], ['#field-executive', 'Field Executive'], ['#field-manager', 'Field Manager'], ['#videos', 'Videos'], ['#ecosystem', 'With the CRM'], ['#faq', 'FAQ'], ['#demo', 'Book a demo']].map(([h, l]) => <li key={h} className="shrink-0"><a href={h} className="hover:text-orange-700">{l}</a></li>)}
            </ul>
          </nav>

          {/* ROLE SWITCHER */}
          <section id="apps" className="scroll-mt-32 py-16 md:py-24" aria-labelledby="apps-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="mx-auto max-w-3xl text-center">
                <span className="brand-kicker">Two apps. One team.</span>
                <h2 id="apps-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Admission field force management, built for both sides of the team</h2>
                <p className="mt-5 leading-7 text-slate-600">Executives work in the field; managers lead them. FieldPro gives each role its own Android experience, working on the same enquiries, visits and targets as your web Admissions CRM.</p>
              </Reveal>
              <div className="mt-10"><RoleSwitcher content={content} onDemo={() => demo('role_switcher')} /></div>
            </div>
          </section>

          {/* SMARTSCAN */}
          <section id="smartscan" className="scroll-mt-32 border-y border-orange-100 bg-gradient-to-b from-orange-50/70 to-white py-16 md:py-24" aria-labelledby="smartscan-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">AI SmartScan · try it</span>
                <h2 id="smartscan-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Scan a handwritten student register. Get verified enquiries.</h2>
                <p className="mt-5 leading-7 text-slate-600">Field teams come back from schools with handwritten registers and seminar lists. SmartScan reads them with AI, the executive reviews every record, and the manager approves the import into the Admissions CRM. Try the whole flow below.</p>
              </Reveal>
              <div className="mt-10"><SmartScanDemo /></div>
            </div>
          </section>

          {/* FIELD EXECUTIVE */}
          <section id="field-executive" className="scroll-mt-32 py-16 md:py-24" aria-labelledby="exec-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Field Executive app</span>
                <h2 id="exec-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everything Your Admission Field Executives Need</h2>
                <p className="mt-5 leading-7 text-slate-600">The admission field executive app covers the whole working day: plan, visit, capture, follow up and claim expenses, online or offline.</p>
              </Reveal>
              <div className="-mx-5 mt-10 flex gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:px-0" aria-label="Field Executive app screenshots">
                {screenshots.executive.map((s) => <Phone key={s.src} shot={s} className="w-[210px] shrink-0 md:w-[220px]" />)}
              </div>
              <div className="mt-10"><FeatureGrid features={content.executiveFeatures} highlight="smartscan" prefix="exec" /></div>
              <div className="mt-16 rounded-[2rem] bg-slate-50 p-6 md:p-10">
                <h3 className="text-2xl font-black text-slate-950 md:text-3xl">Try it: a school visit from check-in to report</h3>
                <p className="mt-2 max-w-2xl text-slate-600">Check in, record what happened, review the report and check out, as an executive does in the app.</p>
                <div className="mt-8"><VisitDemo /></div>
              </div>
            </div>
          </section>

          {/* FIELD MANAGER */}
          <section id="field-manager" className="scroll-mt-32 bg-[#0b1330] py-16 text-white md:py-24" aria-labelledby="mgr-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="grid items-end gap-8 lg:grid-cols-[1.2fr_.8fr]">
                <div>
                  <span className="brand-kicker brand-kicker-dark">Field Manager app</span>
                  <h2 id="mgr-title" className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Complete Visibility. Smarter Team Leadership.</h2>
                  <p className="mt-5 max-w-2xl leading-7 text-slate-300">The admission field manager app is an operational command centre: who is in the field, what they captured, what needs approval and where the team stands against its targets.</p>
                </div>
                <div className="flex justify-center gap-4">{screenshots.manager.slice(0, 2).map((s) => <Phone key={s.src} shot={s} className="w-[46%] max-w-[200px]" />)}</div>
              </Reveal>
              <div className="mt-10 [&_article]:border-white/10 [&_article]:bg-white/[.04] [&_h3]:text-white [&_li]:text-slate-200 [&_p]:text-slate-300">
                <FeatureGrid features={content.managerFeatures} prefix="mgr" />
              </div>
              <div className="mt-16">
                <h3 className="text-2xl font-black md:text-3xl">Try it: the team performance dashboard</h3>
                <p className="mt-2 max-w-2xl text-slate-300">Switch the period and sort the leaderboard. Enquiries, admissions, visits, targets and pending approvals in one view.</p>
                <div className="mt-8"><TeamDemo /></div>
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="assign-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Manager → executive</span>
                <h2 id="assign-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Assign a school visit and watch it reach the executive</h2>
                <p className="mt-5 leading-7 text-slate-600">Managers plan activities for each executive with the institution, type, date and time, objective and expected enquiries. The executive sees it in their planner and records the outcome.</p>
              </Reveal>
              <div className="mt-10"><AssignDemo /></div>
            </div>
          </section>

          {/* VIDEOS */}
          <section id="videos" className="scroll-mt-32 border-y border-slate-100 bg-slate-50 py-16 md:py-24" aria-labelledby="videos-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="mx-auto max-w-3xl text-center">
                <span className="brand-kicker">Product videos</span>
                <h2 id="videos-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">See FieldPro in action</h2>
              </Reveal>
              <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
                <VideoCard video={videos.executive} label="Field Executive app" fallbackShot={screenshots.executive[0]} onDemo={() => demo('video_executive')} />
                <VideoCard video={videos.manager} label="Field Manager app" fallbackShot={screenshots.manager[0]} onDemo={() => demo('video_manager')} />
              </div>
              <a href={`https://www.youtube.com/watch?v=${CRM_VIDEO}`} target="_blank" rel="noopener noreferrer" className="mx-auto mt-8 flex max-w-4xl items-center justify-between gap-4 rounded-2xl bg-slate-950 p-5 text-white hover:bg-indigo-950">
                <span><span className="block text-xs font-black uppercase tracking-widest text-orange-300">Full walkthrough</span><span className="mt-1 block font-bold">Watch the complete EduBridge Admissions CRM demo on YouTube</span></span><ExternalLink size={18} className="shrink-0" />
              </a>
            </div>
          </section>

          {/* ECOSYSTEM */}
          <section id="ecosystem" className="scroll-mt-32 py-16 md:py-24" aria-labelledby="eco-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Connected admissions</span>
                <h2 id="eco-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">From first question to admission</h2>
                <p className="mt-5 leading-7 text-slate-600">How the AI Website Chatbot, the Admissions CRM and FieldPro work together. Each step says what is live today.</p>
              </Reveal>
              <ol className="relative mt-10 grid gap-4 lg:grid-cols-5">
                {flow.map(([Icon, t, x, href, note], i) => (
                  <li key={t} className="relative">
                    <Link href={href} className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl">
                      <span className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700"><Icon size={20} /></span><span className="text-xs font-black text-slate-500">{i + 1}/5</span></span>
                      <h3 className="mt-4 font-black text-slate-950">{t}</h3>
                      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{x}</p>
                      <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500">{note}</p>
                    </Link>
                    {i < flow.length - 1 && <ArrowRight aria-hidden="true" size={18} className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white text-orange-500 lg:block" />}
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={ctas.crmHref} className="btn-primary">{ctas.crmLabel} <ArrowRight size={18} /></Link>
                <Link href="/ai-chatbot" className="hx-btn-light gap-2"><Bot size={17} /> AI chatbot for schools and colleges</Link>
              </div>
            </div>
          </section>

          {/* INSTITUTIONS */}
          <section className="border-y border-slate-100 bg-slate-50 py-16 md:py-24" aria-labelledby="inst-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Who it is for</span>
                <h2 id="inst-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">For every institution with an admission outreach team</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                {institutions.map(([Icon, t, x]) => (
                  <article key={t} className="rounded-3xl border border-slate-200 bg-white p-6">
                    <Icon size={22} className="text-orange-600" />
                    <h3 className="mt-4 font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{x}</p>
                  </article>
                ))}
              </div>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {outcomes.map((o) => <li key={o} className="flex items-center gap-2 rounded-2xl bg-white p-4 font-bold text-slate-800"><CheckCircle2 size={18} className="shrink-0 text-emerald-600" />{o}</li>)}
              </ul>
            </div>
          </section>

          {/* PRIVACY */}
          <section className="py-16 md:py-20" aria-labelledby="privacy-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Privacy & security</span>
                <h2 id="privacy-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Student data and staff privacy, built in</h2>
              </Reveal>
              <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[[Lock, 'Role-based access', 'Executives see their own enquiries; managers see their team; everything is limited to your institution.'], [ShieldCheck, 'Protected documents', 'Scanned pages are encrypted and deleted after your retention period (90 days by default). Every view is audit-logged.'], [Network, 'No background tracking', 'Location is read once at check-in and check-out, only when the executive chooses. Voice entry asks for consent first.'], [WifiOff, 'Safe offline mode', 'Offline data is encrypted on the phone, wiped at sign-out and excluded from cloud backups.']].map(([Icon, t, x]) => (
                  <article key={t} className="rounded-3xl border border-slate-200 p-6"><Icon size={22} className="text-indigo-700" /><h3 className="mt-4 font-black text-slate-950">{t}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{x}</p></article>
                ))}
              </div>
            </div>
          </section>

          {/* DEMO FORM */}
          <section id="demo" className="scroll-mt-32 border-y border-orange-100 bg-orange-50/60 py-16 md:py-24" aria-labelledby="demo-title">
            <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 md:px-8 lg:grid-cols-[.85fr_1.15fr]">
              <Reveal>
                <span className="brand-kicker">{formMode === 'callback' ? ctas.callbackLabel : ctas.demoLabel}</span>
                <h2 id="demo-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">See both apps with your admission workflow</h2>
                <p className="mt-5 leading-7 text-slate-600">We will show the Field Executive and Field Manager apps with sample data, and how they connect to your Admissions CRM.</p>
                <div role="group" aria-label="Request type" className="mt-6 flex w-fit rounded-full border border-orange-200 bg-white p-1">
                  {[['demo', ctas.demoLabel], ['callback', ctas.callbackLabel]].map(([k, l]) => <button key={k} type="button" aria-pressed={formMode === k} onClick={() => setFormMode(k)} className={`rounded-full px-4 py-2 text-sm font-bold ${formMode === k ? 'bg-slate-950 text-white' : 'text-slate-700'}`}>{l}</button>)}
                </div>
                <div className="mt-7 space-y-3 text-sm font-bold">
                  <a href="tel:+919417873297" className="flex items-center gap-2 text-slate-800 hover:text-orange-700"><PhoneIcon size={17} className="text-orange-600" /> {ctas.teamLabel}: +91 94178 73297</a>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-800 hover:text-orange-700"><MessageCircle size={17} className="text-emerald-600" /> WhatsApp our team</a>
                </div>
                <p className="mt-7 text-xs leading-5 text-slate-500">Your request is recorded as a FieldPro enquiry from this page. We use your details only to reply and arrange the demo or call. Read our <Link href="/privacy-policy" className="font-bold underline">privacy policy</Link>.</p>
              </Reveal>
              <Reveal delay={0.08} className="rounded-3xl border border-slate-200 bg-white shadow-xl">
                <RequestDemoForm key={formMode} idPrefix="fieldpro-demo" defaultProduct="EduBridge FieldPro" defaultMessage={formMode === 'callback' ? 'Please call me back about EduBridge FieldPro.' : ''} />
              </Reveal>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="scroll-mt-32 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Reveal className="text-center">
                <span className="brand-kicker">FAQ</span>
                <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Admission field force management: FAQs</h2>
              </Reveal>
              <div className="mt-10 space-y-3">
                {content.faqs.map((f, i) => (
                  <details key={f.q} className="home-faq group" open={i === 0}>
                    <summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-orange-500 transition group-open:rotate-90" /></summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
              <nav aria-label="Related pages" className="mt-12 rounded-3xl border border-slate-200 bg-white p-6">
                <h2 className="font-black text-slate-950">Related</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {[['/admission-crm', 'Admissions CRM for schools & colleges'], ['/ai-chatbot', 'AI chatbot for schools and colleges'], ['/school-admission-management-software', 'School admission management software'], ['/college-erp', 'College management software'], ['/branded-mobile-apps-for-schools-colleges', 'EduBridge mobile apps'], ['/roles', 'Solutions by role']].map(([h, l]) => <li key={h}><Link href={h} className="inline-flex items-center gap-1.5 font-bold text-orange-700 hover:underline"><ArrowRight size={14} /> {l}</Link></li>)}
                </ul>
              </nav>
            </div>
          </section>

          <section className="bg-[#cc4a10] py-16 text-white md:py-20">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:px-8 lg:flex-row lg:items-center">
              <div>
                <h2 className="max-w-2xl text-3xl font-black tracking-tight md:text-5xl">Your entire admission field team. Connected.</h2>
                <p className="mt-3 max-w-2xl text-white">Field Executive and Field Manager apps, working on the same Admissions CRM.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => demo('footer')} className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-3.5 font-bold text-white shadow-xl hover:bg-white hover:text-slate-950">{ctas.demoLabel} <ArrowRight size={18} /></button>
                <button type="button" onClick={callback} className="inline-flex items-center gap-2 rounded-full border border-white/50 px-7 py-3.5 font-bold text-white hover:bg-white/10">{ctas.callbackLabel}</button>
              </div>
            </div>
          </section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}

// Static HTML for crawlers, rebuilt every hour and immediately after each CMS save (on-demand revalidation).
export async function getStaticProps() {
  const { loadFieldpro } = await import('../lib/cms/fieldproStore');
  return { props: { content: await loadFieldpro() }, revalidate: 3600 };
}
