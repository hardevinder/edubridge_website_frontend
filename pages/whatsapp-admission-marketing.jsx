import { useEffect } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight, Award, BellRing, BookOpen, Briefcase, Building2, CalendarClock, CheckCheck, CheckCircle2, Cpu, ExternalLink, FileText, Filter,
  HeartPulse, History, Landmark, MapPin, Megaphone, MessageCircle, Phone, PlayCircle, PlugZap, School, ShieldCheck, Sparkles, Timer, Users,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import HeroPhone from '../components/whatsapp/HeroPhone';
import AutomationSimulator from '../components/whatsapp/AutomationSimulator';
import ShortPlayer from '../components/whatsapp/ShortPlayer';
import WorkflowDiagram from '../components/whatsapp/WorkflowDiagram';
import WhatsAppEnquiryForm from '../components/whatsapp/WhatsAppEnquiryForm';
import { track } from '../utils/track';
import { WA_PATH, faqs, features, institutions, keywords, related, requirements, statusLabels, waVideo as video } from '../data/whatsappMarketing';
import { socialProfiles } from '../data/social';

const base = 'https://www.edubridgeerp.in';
const url = `${base}${WA_PATH}`;
const title = 'WhatsApp Marketing for Schools & Colleges | EduBridge ERP';
const description = 'Automate admission enquiries, WhatsApp follow-ups, personalized messages and course brochure delivery with EduBridge Admissions CRM. Book your demo today.';
const ogImage = '/images/whatsapp/og-whatsapp-admission-marketing.jpg';
const WHATSAPP = 'https://wa.me/919417873297?text=' + encodeURIComponent('Hi, I would like a demo of WhatsApp admission marketing in EduBridge Admissions CRM.');

const icons = { PlugZap, BellRing, Sparkles, FileText, Megaphone, Filter, Users, CalendarClock, MapPin, Timer, History, School, Building2, Landmark, HeartPulse, Cpu, Briefcase, BookOpen, Award };
const tone = {
  emerald: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  amber: 'bg-amber-50 text-amber-900 ring-amber-200',
  slate: 'bg-slate-100 text-slate-700 ring-slate-300',
};
const Badge = ({ status }) => { const s = statusLabels[status]; return <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-black uppercase tracking-wider ring-1 ${tone[s.tone]}`}>{s.short}</span>; };

const bookDemo = (where) => () => track('cta_click', { cta: 'book_demo', location: where, page: 'whatsapp_admission_marketing' });

// Sample campaign shown in the "sample interface" panel. Fictional data.
const recipients = [
  ['Aarav S.', 'B.Tech CSE', 'Read', 3], ['Riya M.', 'B.Tech ECE', 'Read', 3], ['Kabir J.', 'B.Tech CSE', 'Delivered', 2], ['Simran K.', 'B.Tech ME', 'Sent', 1], ['Dev P.', 'B.Tech CSE', 'Read', 3],
];

export default function WhatsAppAdmissionMarketingPage() {
  useEffect(() => { track('wa_landing_view', { page: 'whatsapp_admission_marketing' }); }, []);

  const liveFeatures = features.filter((f) => f.status !== 'dev').map((f) => f.title);
  const schemas = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${url}#software` }, primaryImageOfPage: `${base}${ogImage}`, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', ...(video.verified ? { video: { '@id': `${url}#video` } } : {}) },
    { '@context': 'https://schema.org', '@type': 'Organization', '@id': `${base}/#organization`, name: 'EduBridge ERP', url: `${base}/`, logo: `${base}/logo.png`, email: 'info@edubridgeerp.in', telephone: '+91 94178 73297', sameAs: socialProfiles },
    { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${url}#software`, name: 'EduBridge Admissions CRM – WhatsApp Marketing & Automation', applicationCategory: 'BusinessApplication', applicationSubCategory: 'WhatsApp admission marketing for educational institutions', operatingSystem: 'Web', url, description, image: `${base}${ogImage}`, provider: { '@id': `${base}/#organization` }, featureList: liveFeatures, audience: { '@type': 'Audience', audienceType: 'Schools, colleges, universities and coaching institutes' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'Admissions CRM', item: `${base}/admission-crm` }, { '@type': 'ListItem', position: 3, name: 'WhatsApp Admission Marketing', item: url }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    // Only emitted once the video is public and its metadata has been copied from YouTube (see data/whatsappMarketing.js).
    ...(video.verified ? [{ '@context': 'https://schema.org', '@type': 'VideoObject', '@id': `${url}#video`, name: video.title, description: video.description, thumbnailUrl: [`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`], uploadDate: video.uploadDate, duration: video.duration, contentUrl: `https://www.youtube.com/shorts/${video.id}`, embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`, publisher: { '@id': `${base}/#organization` } }] : []),
  ];

  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} exactTitle description={description} path={WA_PATH} image={ogImage} keywords={keywords} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Navbar />

      <MotionConfig reducedMotion="user">
        <main>
          {/* HERO */}
          <section className="relative overflow-hidden bg-[#0b1330] text-white">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(16,185,129,.28),transparent_38%),radial-gradient(circle_at_8%_95%,rgba(245,158,11,.22),transparent_40%)]" />
            <div aria-hidden="true" className="absolute inset-0 opacity-[.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 md:px-8 md:pt-14 lg:grid-cols-[1.08fr_.92fr]">
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold text-slate-400">
                  <ol className="flex flex-wrap items-center gap-1.5"><li><Link href="/" className="hover:text-white">Home</Link></li><li aria-hidden="true">/</li><li><Link href="/admission-crm" className="hover:text-white">Admissions CRM</Link></li><li aria-hidden="true">/</li><li aria-current="page" className="text-slate-200">WhatsApp Admission Marketing</li></ol>
                </nav>
                <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-emerald-300"><MessageCircle size={14} aria-hidden="true" /> WhatsApp marketing for educational institutions</p>
                <h1 className="mt-5 text-4xl font-black leading-[1.06] tracking-[-.035em] md:text-5xl lg:text-[3.4rem]">Transform Your Admissions with <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-amber-300 bg-clip-text text-transparent">WhatsApp Marketing Automation</span></h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">Connect with prospective students, deliver personalized course brochures and streamline admission communication with EduBridge Admissions CRM.</p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {['Instant enquiry acknowledgement', 'Programme-specific PDF brochures', 'Targeted, segmented campaigns', 'Every reply logged in the CRM'].map((p) => <li key={p} className="flex items-start gap-2 text-sm font-semibold text-slate-200"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" /> {p}</li>)}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#demo" onClick={bookDemo('hero')} className="btn-primary">Book Your Personalized Demo <ArrowRight size={18} aria-hidden="true" /></a>
                  <a href="#video" onClick={() => track('cta_click', { cta: 'watch_video', location: 'hero', page: 'whatsapp_admission_marketing' })} className="btn-secondary-dark gap-2"><PlayCircle size={18} className="text-emerald-300" aria-hidden="true" /> Watch Product Video</a>
                </div>
                <p className="mt-6 text-xs leading-5 text-slate-400">Uses your institution’s own WhatsApp Business API account and Meta-approved templates. Messages go only to contacts who opted in.</p>
              </div>
              <div className="min-w-0"><HeroPhone /></div>
            </div>
          </section>

          {/* STATUS LEGEND */}
          <section aria-label="Feature availability" className="border-b border-slate-100 bg-slate-50 py-5">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-5 text-sm text-slate-600 md:px-8">
              <span className="text-xs font-black uppercase tracking-[.18em] text-slate-600">What the labels mean</span>
              {Object.entries(statusLabels).map(([k, s]) => <span key={k} className="flex items-center gap-2"><Badge status={k} /> {s.label}</span>)}
            </div>
          </section>

          {/* INTERACTIVE DEMO */}
          <section id="try" className="scroll-mt-24 bg-gradient-to-b from-emerald-50/60 to-white py-16 md:py-24" aria-labelledby="try-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-emerald-800">Interactive demonstration</span>
                <h2 id="try-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">See WhatsApp admission automation run, step by step</h2>
                <p className="mt-5 text-lg leading-8 text-slate-600">Pretend to be a student. Pick a programme and submit a sample enquiry to watch how the CRM chooses the right brochure, writes a personalised welcome and confirms delivery.</p>
              </Reveal>
              <div className="mt-10"><AutomationSimulator /></div>
            </div>
          </section>

          {/* VIDEO */}
          <section id="video" className="scroll-mt-24 overflow-hidden bg-[#0b1330] py-16 text-white md:py-24" aria-labelledby="video-title">
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[.9fr_1.1fr]">
              <Reveal className="order-2 lg:order-1"><ShortPlayer id={video.id} title={video.playerTitle} /></Reveal>
              <Reveal delay={0.08} className="order-1 lg:order-2">
                <span className="brand-kicker brand-kicker-dark">Product video</span>
                <h2 id="video-title" className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Watch WhatsApp admission marketing in action</h2>
                <p className="mt-5 leading-8 text-slate-300">A short walkthrough of how EduBridge Admissions CRM turns a new enquiry into a personalised WhatsApp conversation, with the right programme brochure and a clear next step for your counsellor.</p>
                <ul className="mt-6 space-y-2.5 text-slate-200">
                  {['Enquiry acknowledged on WhatsApp', 'Personalised welcome with the student’s name', 'Programme brochure delivered as a PDF', 'Delivery and replies visible to the team'].map((x) => <li key={x} className="flex gap-2"><CheckCheck size={18} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />{x}</li>)}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#demo" onClick={bookDemo('video')} className="btn-primary">Book Your Personalized Demo <ArrowRight size={18} aria-hidden="true" /></a>
                  <a href={`https://www.youtube.com/shorts/${video.id}`} target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', { cta: 'watch_on_youtube', page: 'whatsapp_admission_marketing' })} className="btn-secondary-dark gap-2">Watch on YouTube <ExternalLink size={16} aria-hidden="true" /></a>
                </div>
              </Reveal>
            </div>
          </section>

          {/* FEATURES */}
          <section id="features" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="features-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Features</span>
                <h2 id="features-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">WhatsApp marketing for colleges, schools and universities, built into your admissions CRM</h2>
                <p className="mt-5 text-lg leading-8 text-slate-600">Every message is tied to an enquiry, so WhatsApp becomes part of your admission process instead of a separate phone in the admission office. Each card shows whether a feature is available now, set up during onboarding or still in development.</p>
              </Reveal>
              <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {features.map((f, i) => {
                  const Icon = icons[f.icon];
                  return (
                    <Reveal key={f.key} delay={(i % 3) * 0.05} as="article" className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 md:p-7">
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-600/20"><Icon size={22} aria-hidden="true" /></span>
                        <Badge status={f.status} />
                      </div>
                      <h3 className="mt-5 text-xl font-black text-slate-950">{f.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{f.text}</p>
                      <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-sm text-slate-700">
                        {f.points.map((p) => <li key={p} className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />{p}</li>)}
                      </ul>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SAMPLE INTERFACE */}
          <section className="border-y border-slate-100 bg-slate-50 py-16 md:py-24" aria-labelledby="campaign-title">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[.9fr_1.1fr]">
              <Reveal>
                <span className="brand-kicker">Targeted campaigns</span>
                <h2 id="campaign-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">The right message for each programme and admission stage</h2>
                <p className="mt-5 leading-8 text-slate-600">Choose a segment, pick an approved template, check the recipient list and send. Delivery results come back per student, and replies land in each enquiry’s history for the counsellor to follow up.</p>
                <ol className="mt-7 space-y-4">
                  {[['Segment', 'Filter enquiries by programme, status, priority, city or state.'], ['Template', 'Select a Meta-approved template; variables fill in names and programmes.'], ['Review & send', 'Preview recipients, then send. Contacts without a mobile number are skipped.'], ['Track', 'See sent, delivered, read and failed for every recipient.']].map(([t, d], i) => (
                    <li key={t} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-950 text-sm font-black text-amber-300">{i + 1}</span><span><h3 className="font-black text-slate-950">{t}</h3><p className="text-sm leading-6 text-slate-600">{d}</p></span></li>
                  ))}
                </ol>
              </Reveal>
              <Reveal delay={0.08} className="min-w-0">
                <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
                  <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3" aria-hidden="true"><span className="h-3 w-3 rounded-full bg-red-300" /><span className="h-3 w-3 rounded-full bg-amber-300" /><span className="h-3 w-3 rounded-full bg-emerald-300" /><span className="ml-3 truncate text-xs font-semibold text-slate-500">Admissions CRM › WhatsApp campaigns</span></div>
                  <div className="p-5 md:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div><p className="text-xs font-black uppercase tracking-widest text-emerald-700">Campaign</p><p className="mt-1 text-lg font-black text-slate-950">B.Tech counselling day invitation</p></div>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-800">Sent</span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
                      {['Programme: B.Tech', 'Status: Interested', 'Template: counselling_invite_v2'].map((c) => <span key={c} className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-slate-700">{c}</span>)}
                    </div>
                    <dl className="mt-5 grid grid-cols-4 gap-2 text-center">
                      {[['Recipients', '5', 'text-slate-950'], ['Delivered', '4', 'text-emerald-700'], ['Read', '3', 'text-sky-700'], ['Failed', '0', 'text-red-600']].map(([k, v, c]) => <div key={k} className="rounded-xl bg-slate-50 p-2.5"><dt className="text-[10.5px] font-bold uppercase tracking-wide text-slate-500">{k}</dt><dd className={`text-xl font-black ${c}`}>{v}</dd></div>)}
                    </dl>
                    <table className="mt-5 w-full text-left text-sm">
                      <caption className="sr-only">Sample recipients and delivery status</caption>
                      <thead><tr className="text-xs uppercase tracking-wide text-slate-500"><th className="pb-2 font-bold">Student</th><th className="pb-2 font-bold">Programme</th><th className="pb-2 text-right font-bold">Status</th></tr></thead>
                      <tbody>
                        {recipients.map(([n, p, s, t]) => <tr key={n} className="border-t border-slate-100"><td className="py-2.5 font-semibold text-slate-900">{n}</td><td className="py-2.5 text-slate-600">{p}</td><td className="py-2.5 text-right"><span className={`inline-flex items-center gap-1 text-xs font-bold ${t === 3 ? 'text-sky-700' : t === 2 ? 'text-emerald-700' : 'text-slate-500'}`}>{t > 1 ? <CheckCheck size={14} aria-hidden="true" /> : <CheckCircle2 size={14} aria-hidden="true" />}{s}</span></td></tr>)}
                      </tbody>
                    </table>
                  </div>
                  <figcaption className="border-t border-slate-100 bg-slate-50 px-5 py-3 text-xs text-slate-500">Illustrative interface with fictional sample data.</figcaption>
                </figure>
              </Reveal>
            </div>
          </section>

          {/* WORKFLOW */}
          <section id="workflow" className="scroll-mt-24 relative overflow-hidden bg-gradient-to-br from-[#0b1330] via-[#0b1a34] to-[#062a22] py-16 text-white md:py-24" aria-labelledby="workflow-title">
            <div className="relative mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker brand-kicker-dark">Admission automation workflow</span>
                <h2 id="workflow-title" className="mt-4 text-3xl font-black tracking-tight md:text-5xl">From student enquiry to admission opportunity</h2>
                <p className="mt-5 text-lg leading-8 text-slate-300">Automated student enquiry management that keeps your counsellors in charge: WhatsApp does the fast, repetitive part; your team does the conversations that convert.</p>
              </Reveal>
              <div className="mt-12"><WorkflowDiagram /></div>
            </div>
          </section>

          {/* INSTITUTIONS */}
          <section id="institutions" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="inst-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Who it is for</span>
                <h2 id="inst-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">WhatsApp admission automation for every type of institution</h2>
                <p className="mt-5 text-lg leading-8 text-slate-600">Families and students in India already use WhatsApp every day. Here is how each kind of institution uses it in admissions.</p>
              </Reveal>
              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {institutions.map((x, i) => {
                  const Icon = icons[x.icon];
                  return (
                    <Reveal key={x.title} delay={(i % 4) * 0.05} as="article" className="rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-800"><Icon size={21} aria-hidden="true" /></span>
                      <h3 className="mt-4 text-lg font-black text-slate-950">{x.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">{x.text}</p>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* REQUIREMENTS */}
          <section className="border-y border-amber-100 bg-amber-50/50 py-16 md:py-20" aria-labelledby="req-title">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[.8fr_1.2fr]">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-amber-900"><ShieldCheck size={14} aria-hidden="true" /> Before you go live</span>
                <h2 id="req-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">What WhatsApp Business API for education requires</h2>
                <p className="mt-5 leading-8 text-slate-600">WhatsApp automation follows Meta’s rules. Our team helps you prepare each item during onboarding.</p>
              </Reveal>
              <dl className="grid gap-4 sm:grid-cols-2">
                {requirements.map(([t, d], i) => <Reveal key={t} delay={i * 0.05} className="rounded-2xl border border-amber-200/70 bg-white p-5"><dt className="font-black text-slate-950">{t}</dt><dd className="mt-2 text-sm leading-6 text-slate-600">{d}</dd></Reveal>)}
              </dl>
            </div>
          </section>

          {/* DEMO FORM */}
          <section id="demo" className="scroll-mt-24 bg-[#0b1330] py-16 text-white md:py-24" aria-labelledby="demo-title">
            <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 md:px-8 lg:grid-cols-[.8fr_1.2fr]">
              <Reveal>
                <span className="brand-kicker brand-kicker-dark">Book a demo</span>
                <h2 id="demo-title" className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Book your personalised WhatsApp admission marketing demo</h2>
                <p className="mt-5 leading-8 text-slate-300">Tell us about your institution and admission volume. We will show the WhatsApp workflow with your programmes, explain the WhatsApp Business API setup and answer questions about templates, consent and charges.</p>
                <ul className="mt-6 space-y-2.5 text-slate-200">
                  {['A walkthrough built around your programmes', 'Business API, templates and consent explained', 'How it fits your current enquiry sources'].map((x) => <li key={x} className="flex gap-2"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />{x}</li>)}
                </ul>
                <div className="mt-8 space-y-3 text-sm font-bold">
                  <a href="tel:+919417873297" className="flex items-center gap-2 text-slate-200 hover:text-white"><Phone size={17} className="text-amber-300" aria-hidden="true" /> Call +91 94178 73297</a>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-200 hover:text-white"><MessageCircle size={17} className="text-emerald-400" aria-hidden="true" /> Chat with our team on WhatsApp</a>
                </div>
              </Reveal>
              <Reveal delay={0.08} className="rounded-3xl bg-white text-slate-800 shadow-2xl shadow-black/30">
                <WhatsAppEnquiryForm />
              </Reveal>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Reveal className="text-center">
                <span className="brand-kicker">FAQ</span>
                <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">WhatsApp marketing for educational institutions: FAQs</h2>
              </Reveal>
              <div className="mt-10 space-y-3">
                {faqs.map((f, i) => (
                  <details key={f.q} className="home-faq group" open={i === 0}>
                    <summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-orange-500 transition group-open:rotate-90" aria-hidden="true" /></summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
              <nav aria-label="Related pages" className="mt-12 rounded-3xl border border-slate-200 bg-white p-6">
                <h2 className="font-black text-slate-950">Related admission software</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {related.map(([href, label]) => <li key={href}><Link href={href} className="inline-flex items-center gap-1.5 font-bold text-orange-700 hover:underline"><ArrowRight size={14} aria-hidden="true" /> {label}</Link></li>)}
                </ul>
              </nav>
            </div>
          </section>

          {/* CLOSING CTA */}
          <section className="relative overflow-hidden bg-gradient-to-r from-emerald-700 via-emerald-800 to-[#0b1330] py-16 text-white md:py-20">
            <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:px-8 lg:flex-row lg:items-center">
              <div>
                <h2 className="max-w-2xl text-3xl font-black tracking-tight md:text-5xl">Reply to every enquiry while interest is high.</h2>
                <p className="mt-3 max-w-2xl text-emerald-50">College admission marketing software that connects WhatsApp, brochures and counsellor follow-up in one place.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="#demo" onClick={bookDemo('closing')} className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 font-bold text-slate-950 shadow-xl hover:bg-amber-300">Book Your Personalized Demo <ArrowRight size={18} aria-hidden="true" /></a>
                <a href="#try" onClick={() => track('cta_click', { cta: 'try_simulation', location: 'closing', page: 'whatsapp_admission_marketing' })} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-bold text-white hover:bg-white/10"><Sparkles size={18} aria-hidden="true" /> Try the interactive demo</a>
              </div>
            </div>
          </section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
