import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Bot,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Headset,
  Languages,
  MessageCircle,
  Palette,
  Phone,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserPlus,
  Workflow,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import LiteYouTube from '../components/LiteYouTube';
import RequestDemoForm from '../components/RequestDemoForm';
import HeroChatPreview from '../components/chatbot/HeroChatPreview';
import SandboxChat from '../components/chatbot/SandboxChat';
import IntegrationShowcase from '../components/chatbot/IntegrationShowcase';
import { openLiveChat } from '../components/chatbot/liveChat';
import { openDemo, track } from '../utils/track';
import { CHATBOT_PATH, chatbotVideo as video, faqs, featureGroups, heroPoints, installSteps, keywords, screenshots as shots } from '../data/aiChatbot';
import { socialProfiles } from '../data/social';

const base = 'https://www.edubridgeerp.in';
const title = 'AI Chatbot for Schools & Colleges in India | EduBridge ERP';
const description =
  'Automate admission enquiries with EduBridge AI Chatbot. Add it to your existing school or college website, capture leads and connect visitors with human agents.';
const WHATSAPP = 'https://wa.me/919417873297?text=' + encodeURIComponent('Hi, I would like to know more about the EduBridge AI Website Chatbot.');

const icons = { Bot, UserPlus, CalendarDays, Headset, Smartphone, Palette, BarChart3, BookOpen };

const flow = [
  [MessageCircle, 'Visitor asks', 'A parent or student asks a question on your website, at any hour.'],
  [Bot, 'AI answers', 'The assistant replies instantly from your approved information.'],
  [UserPlus, 'Enquiry captured', 'Interested visitors share details with consent or book a campus visit.'],
  [Headset, 'Your team joins', 'When they ask for a person, an agent takes over on the web or the app.'],
];

const tour = [
  ['website', 'On your website', shots.website, 'The widget opens over your existing pages with quick questions and a “Talk to Human Support” button.'],
  ['reply', 'Live agent reply', shots.reply, 'When an agent accepts, the visitor sees the reply in the same chat window, with the agent’s name.'],
  ['queue', 'Human support queue', shots.queue, 'Visitors who ask for a person wait in the queue. One click accepts the conversation.'],
  ['inbox', 'Conversation inbox', shots.inbox, 'Every conversation, AI or human, with visitor details and status in one inbox.'],
  ['quick', 'Quick actions & settings', shots.quick, 'Write the suggested questions, switch them on or off and set their order.'],
];

const related = [
  ['/admission-crm', 'Admissions CRM for schools & colleges'],
  ['/whatsapp-admission-marketing', 'WhatsApp admission marketing & automation'],
  ['/fieldpro', 'EduBridge FieldPro field apps'],
  ['/school-admission-management-software', 'School admission management software'],
  ['/ai-school-management-software', 'AI-powered school management software'],
  ['/branded-mobile-apps-for-schools-colleges', 'EduBridge mobile apps'],
  ['/school-website', 'School website design'],
];

export default function AiChatbotPage() {
  const [shot, setShot] = useState(tour[0][0]);
  const [liveMsg, setLiveMsg] = useState('');
  const url = `${base}${CHATBOT_PATH}`;
  const active = tour.find((t) => t[0] === shot);

  const tryChatbot = (source) => {
    if (!openLiveChat(source)) document.getElementById('try')?.scrollIntoView({ behavior: 'smooth' });
  };

  const schemas = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${url}#software` }, primaryImageOfPage: `${base}/images/chatbot/og-ai-chatbot.jpg`, breadcrumb: { '@id': `${url}#breadcrumb` }, video: { '@id': `${url}#video` }, inLanguage: 'en-IN' },
    { '@context': 'https://schema.org', '@type': 'Organization', '@id': `${base}/#organization`, name: 'EduBridge ERP', url: `${base}/`, logo: `${base}/logo.png`, email: 'info@edubridgeerp.in', telephone: '+91 94178 73297', sameAs: socialProfiles },
    { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${url}#software`, name: 'EduBridge AI Website Chatbot', applicationCategory: 'BusinessApplication', applicationSubCategory: 'AI chatbot for schools and colleges', operatingSystem: 'Web; Android (EduBridge Agent app)', url, description, image: `${base}${shots.website.src}`, screenshot: Object.values(shots).map((s) => `${base}${s.src}`), provider: { '@id': `${base}/#organization` }, featureList: featureGroups.flatMap((g) => g.points.filter((p) => !/in development/i.test(p))), availableLanguage: ['English', 'Hindi', 'Punjabi'] },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'AI Website Chatbot', item: url }] },
    {
      '@context': 'https://schema.org', '@type': 'VideoObject', '@id': `${url}#video`, name: video.title, description: video.description, thumbnailUrl: [video.thumbnail, `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`], uploadDate: video.uploadDate, duration: video.duration,
      contentUrl: `https://www.youtube.com/watch?v=${video.id}`, embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`, publisher: { '@id': `${base}/#organization` },
      hasPart: video.chapters.map(([start, name], i) => ({ '@type': 'Clip', name, startOffset: start, endOffset: video.chapters[i + 1]?.[0] ?? 193, url: `https://www.youtube.com/watch?v=${video.id}&t=${start}s` })),
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} exactTitle description={description} path={CHATBOT_PATH} image="/images/chatbot/og-ai-chatbot.jpg" keywords={keywords} />
      {schemas.map((x) => <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}

      <Navbar />

      <MotionConfig reducedMotion="user">
        <main>
          {/* HERO */}
          <section className="relative overflow-hidden bg-[#0b1330] text-white">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(249,115,22,.28),transparent_35%),radial-gradient(circle_at_10%_90%,rgba(79,70,229,.35),transparent_40%)]" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 md:px-8 md:pt-14 lg:grid-cols-[1.05fr_.95fr]">
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold text-slate-400">
                  <ol className="flex flex-wrap items-center gap-1.5"><li><Link href="/" className="hover:text-white">Home</Link></li><li aria-hidden="true">/</li><li aria-current="page" className="text-slate-200">AI Website Chatbot</li></ol>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-orange-300"><Sparkles size={14} /> EduBridge AI Chatbot</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.06] tracking-[-.035em] md:text-5xl lg:text-[3.5rem]">AI-Powered Website Chatbot for Schools &amp; Colleges</h1>
                <p className="mt-4 text-2xl font-black leading-tight text-orange-300 md:text-3xl">Turn Website Visitors Into Admission Opportunities.</p>
                <p className="mt-5 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                  EduBridge AI Chatbot answers parents’ and students’ questions on your website day and night, captures admission enquiries with consent, books campus visits and brings your admission team in when a visitor wants to talk to a person.
                </p>
                <ul className="mt-6 grid gap-2.5">
                  {heroPoints.map((p) => <li key={p} className="flex items-start gap-2 font-semibold text-slate-200"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" /> {p}</li>)}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => openDemo('ai_chatbot_hero')} className="btn-primary">Request a Live Demo <ArrowRight size={18} /></button>
                  <button type="button" onClick={() => tryChatbot('hero')} className="btn-secondary-dark gap-2"><Bot size={18} /> Try Our AI Chatbot</button>
                  <a href="#video" className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-sm font-bold text-white underline-offset-4 hover:underline"><PlayCircle size={18} className="text-orange-300" /> Watch Product Video</a>
                </div>
              </div>
              <div className="min-w-0"><HeroChatPreview /></div>
            </div>
          </section>

          {/* WORKS WITH */}
          <section aria-label="Works with" className="border-b border-slate-100 bg-slate-50 py-6">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 text-sm font-bold text-slate-500 md:px-8">
              <span className="text-xs font-black uppercase tracking-[.18em] text-slate-600">Works on</span>
              {['School websites', 'College websites', 'University websites', 'WordPress', 'React & Next.js', 'PHP & custom sites'].map((x) => <span key={x}>{x}</span>)}
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section className="py-16 md:py-24" aria-labelledby="how-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">How it works</span>
                <h2 id="how-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">From a website question to an admission enquiry</h2>
                <p className="mt-5 leading-7 text-slate-600">Most families explore your website in the evening or at weekends, when the admission office is closed. An AI chatbot for schools and colleges makes sure every question gets an answer and every interested visitor becomes a lead your team can follow up.</p>
              </Reveal>
              <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {flow.map(([Icon, t, x], i) => (
                  <Reveal as="li" key={t} delay={i * 0.06} className="relative rounded-3xl border border-slate-200 bg-white p-6">
                    <span className="text-xs font-black text-orange-800">Step {i + 1}</span>
                    <span className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700"><Icon size={20} /></span>
                    <h3 className="mt-4 text-lg font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{x}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>

          {/* SANDBOX */}
          <section id="try" className="scroll-mt-24 border-y border-slate-100 bg-gradient-to-b from-indigo-50/70 to-white py-16 md:py-24" aria-labelledby="try-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="mx-auto max-w-3xl text-center">
                <span className="brand-kicker">Interactive demo</span>
                <h2 id="try-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Try an admission enquiry yourself</h2>
                <p className="mt-5 leading-7 text-slate-600">Ask a question, share sample enquiry details, book a campus visit, then tap “Talk to Human Support” and accept the chat as the agent. This sandbox uses a fictional college and scripted answers; nothing is sent or stored.</p>
              </Reveal>
              <div className="mt-10"><SandboxChat /></div>
              <div className="mt-8 flex flex-col items-center gap-3 text-center">
                <p className="text-sm text-slate-600">Want to chat with the real AI? Our own assistant runs on this website and answers questions about EduBridge.</p>
                <button type="button" onClick={() => setLiveMsg(openLiveChat('sandbox') ? '' : 'The live assistant has not loaded yet. Please try again in a moment, or use the sandbox above.')} className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-800"><Bot size={17} /> Open the live EduBridge assistant</button>
                <p role="status" className="text-xs font-semibold text-slate-500">{liveMsg}</p>
              </div>
            </div>
          </section>

          {/* VIDEO */}
          <section id="video" className="scroll-mt-24 bg-[#0b1330] py-16 text-white md:py-24" aria-labelledby="video-title">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.2fr_.8fr]">
              <Reveal className="min-w-0">
                <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/40">
                  <LiteYouTube id={video.id} title="EduBridge AI Website Chatbot product demo" className="aspect-video w-full" />
                </div>
              </Reveal>
              <Reveal delay={0.08} className="min-w-0">
                <span className="brand-kicker brand-kicker-dark">Product video · 3 min</span>
                <h2 id="video-title" className="mt-4 text-3xl font-black tracking-tight md:text-4xl">See the chatbot handle real admission questions</h2>
                <p className="mt-4 leading-7 text-slate-300">Watch the assistant greet visitors, answer from the knowledge base, hand a conversation to a live agent, and how your team replies from the dashboard and the EduBridge Agent app.</p>
                <ol className="mt-5 grid grid-cols-1 gap-1.5 text-sm sm:grid-cols-2">
                  {video.chapters.slice(1, 9).map(([t, name]) => (
                    <li key={t}><a href={`https://www.youtube.com/watch?v=${video.id}&t=${t}s`} target="_blank" rel="noopener noreferrer" className="flex gap-2 rounded-lg px-2 py-1 text-slate-300 hover:bg-white/10 hover:text-white"><span className="font-mono text-orange-300">{Math.floor(t / 60)}:{String(t % 60).padStart(2, '0')}</span>{name}</a></li>
                  ))}
                </ol>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button type="button" onClick={() => openDemo('ai_chatbot_video')} className="btn-primary">Request a Demo <ArrowRight size={18} /></button>
                  <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', { cta: 'watch_on_youtube' })} className="btn-secondary-dark gap-2">Watch on YouTube <ExternalLink size={16} /></a>
                </div>
              </Reveal>
            </div>
          </section>

          {/* FEATURES */}
          <section id="features" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="features-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Features</span>
                <h2 id="features-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everything an admission chatbot needs</h2>
                <p className="mt-5 leading-7 text-slate-600">An AI assistant, lead capture, campus-visit booking and a human team working together, managed from one dashboard.</p>
              </Reveal>
              <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {featureGroups.map((g, i) => {
                  const Icon = icons[g.icon];
                  return (
                    <Reveal as="article" key={g.key} delay={(i % 4) * 0.05} className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100/60">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-orange-500 text-white"><Icon size={20} /></span>
                      <h3 className="mt-4 text-lg font-black text-slate-950">{g.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{g.text}</p>
                      <ul className="mt-4 space-y-2 text-sm text-slate-700">
                        {g.points.map((p) => <li key={p} className="flex gap-2"><CheckCircle2 size={16} className={`mt-0.5 shrink-0 ${/in development/i.test(p) ? 'text-slate-300' : 'text-emerald-600'}`} />{p}</li>)}
                      </ul>
                    </Reveal>
                  );
                })}
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {[[Clock3, '24/7, after hours too', 'Visitors get answers at night and at weekends, and can leave a message for your team.'], [Languages, 'English, Hindi & Punjabi', 'Replies in the language the visitor writes in, including Gurmukhi and Roman Punjabi.'], [ShieldCheck, 'Never makes things up', 'Uses only your approved information and hands over to a person when it does not know.']].map(([Icon, t, x]) => (
                  <Reveal key={t} className="flex items-start gap-3 rounded-2xl bg-slate-950 p-5 text-white">
                    <Icon size={20} className="mt-0.5 shrink-0 text-orange-300" />
                    <div><h3 className="font-black">{t}</h3><p className="mt-1 text-sm leading-6 text-slate-300">{x}</p></div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* PRODUCT TOUR */}
          <section id="tour" className="scroll-mt-24 border-y border-slate-100 bg-slate-50 py-16 md:py-24" aria-labelledby="tour-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Product tour</span>
                <h2 id="tour-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">The real product, screen by screen</h2>
                <p className="mt-5 leading-7 text-slate-600">Screens from the EduBridge Chat widget and dashboard, taken from our product video.</p>
              </Reveal>
              <div className="mt-10 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
                <div role="tablist" aria-label="Product screens" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
                  {tour.map(([key, label, , text]) => (
                    <button key={key} role="tab" type="button" id={`tab-${key}`} aria-selected={shot === key} aria-controls="tour-panel" onClick={() => setShot(key)} className={`shrink-0 rounded-2xl border p-4 text-left transition lg:shrink ${shot === key ? 'border-indigo-300 bg-white shadow-lg' : 'border-transparent hover:bg-white/70'}`}>
                      <span className="block text-sm font-black text-slate-950">{label}</span>
                      <span className="mt-1 hidden text-sm leading-6 text-slate-600 lg:block">{text}</span>
                    </button>
                  ))}
                </div>
                <div id="tour-panel" role="tabpanel" aria-labelledby={`tab-${shot}`} className="min-w-0">
                  <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-2xl">
                    <Image key={shot} src={active[2].src} alt={active[2].alt} width={active[2].w} height={active[2].h} sizes="(max-width: 1023px) 100vw, 60vw" className="eb-msg-in h-auto w-full rounded-2xl" />
                    <figcaption className="px-3 pb-2 pt-3 text-sm text-slate-600 lg:hidden">{active[3]}</figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* INTEGRATION */}
          <section id="integration" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="integration-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Website integration</span>
                <h2 id="integration-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Integrate With Your Existing Website</h2>
                <p className="mt-5 leading-7 text-slate-600">You do not need to replace your website or your ERP. EduBridge AI Chatbot is added with one line of code and works on school, college and university websites built on WordPress, React, Next.js, PHP or plain HTML.</p>
              </Reveal>
              <div className="mt-10"><IntegrationShowcase /></div>
              <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {installSteps.map(([t, x], i) => (
                  <li key={t} className="rounded-3xl border border-slate-200 p-6">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-sm font-black text-orange-700">{i + 1}</span>
                    <h3 className="mt-4 font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{x}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* HUMAN + MOBILE */}
          <section className="overflow-hidden bg-gradient-to-br from-indigo-950 to-[#0b1330] py-16 text-white md:py-24" aria-labelledby="agents-title">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
              <Reveal>
                <span className="brand-kicker brand-kicker-dark">Human agents &amp; mobile app</span>
                <h2 id="agents-title" className="mt-4 text-3xl font-black tracking-tight md:text-5xl">AI first. Your team whenever it matters.</h2>
                <p className="mt-5 leading-7 text-slate-300">When a visitor taps “Talk to Human Support”, everyone who can accept is notified. Your counsellor accepts, replies live and hands the chat back to the AI when done, from the dashboard or from the EduBridge Agent Android app.</p>
                <ul className="mt-6 space-y-3">
                  {['Waiting visitors and your open chats in one list', 'Accept, reply, hand back to AI or close', 'Push notifications when a visitor asks for a person', 'Visitors can leave a message after hours'].map((x) => <li key={x} className="flex gap-2 text-slate-200"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" />{x}</li>)}
                </ul>
                <button type="button" onClick={() => openDemo('ai_chatbot_agents')} className="btn-primary mt-8">Talk to Our Team <ArrowRight size={18} /></button>
              </Reveal>
              <Reveal delay={0.1} className="flex items-end justify-center gap-5">
                <figure className="w-[44%] max-w-[230px] overflow-hidden rounded-[2rem] border-4 border-slate-700 bg-black shadow-2xl">
                  <Image src={shots.agentApp.src} alt={shots.agentApp.alt} width={shots.agentApp.w} height={shots.agentApp.h} sizes="230px" className="h-auto w-full" />
                  <figcaption className="sr-only">EduBridge Agent app</figcaption>
                </figure>
                <figure className="w-[40%] max-w-[210px] overflow-hidden rounded-[2rem] border-4 border-slate-700 bg-black shadow-2xl">
                  <Image src={shots.mobile.src} alt={shots.mobile.alt} width={shots.mobile.w} height={shots.mobile.h} sizes="210px" className="h-auto w-full" />
                  <figcaption className="sr-only">Chatbot on a visitor’s phone</figcaption>
                </figure>
              </Reveal>
            </div>
          </section>

          {/* ECOSYSTEM */}
          <section className="py-16 md:py-20" aria-labelledby="eco-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Part of EduBridge</span>
                <h2 id="eco-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Works on its own, or with the rest of your admissions</h2>
              </Reveal>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {[
                  [Workflow, 'Admissions CRM', 'Counsellor follow-ups, calls, campus visits, marketing spend and admission conversion for schools and colleges.', '/admission-crm', 'Explore the Admissions CRM'],
                  [Smartphone, 'EduBridge FieldPro', 'Native Android apps for field executives and field managers: visits, enquiries, SmartScan and offline sync.', '/fieldpro', 'See the FieldPro apps'],
                  [Sparkles, 'AI-powered school ERP', 'AI across lesson plans, assessments, timetables and principal insights, connected to the ERP.', '/ai-school-management-software', 'Explore AI school software'],
                ].map(([Icon, t, x, href, cta]) => (
                  <Link key={t} href={href} className="group rounded-3xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl">
                    <Icon size={22} className="text-orange-600" />
                    <h3 className="mt-4 text-lg font-black text-slate-950">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{x}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-orange-700">{cta} <ArrowRight size={15} className="transition group-hover:translate-x-1" /></span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* DEMO FORM */}
          <section id="demo" className="scroll-mt-24 border-y border-orange-100 bg-orange-50/60 py-16 md:py-24" aria-labelledby="demo-title">
            <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 md:px-8 lg:grid-cols-[.85fr_1.15fr]">
              <Reveal>
                <span className="brand-kicker">Request a live demo</span>
                <h2 id="demo-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">See it answer your institution’s questions</h2>
                <p className="mt-5 leading-7 text-slate-600">Tell us about your school, college or university. We will show the chatbot, the agent dashboard and the mobile app, and explain how it would be set up on your website.</p>
                <div className="mt-7 space-y-3 text-sm font-bold">
                  <a href="tel:+919417873297" className="flex items-center gap-2 text-slate-800 hover:text-orange-700"><Phone size={17} className="text-orange-600" /> Call +91 94178 73297</a>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-800 hover:text-orange-700"><MessageCircle size={17} className="text-emerald-600" /> WhatsApp our team</a>
                </div>
                <p className="mt-7 text-xs leading-5 text-slate-500">We use your details only to reply to this request and arrange the demo. Read our <Link href="/privacy-policy" className="font-bold underline">privacy policy</Link>.</p>
              </Reveal>
              <Reveal delay={0.08} className="rounded-3xl border border-slate-200 bg-white shadow-xl">
                <RequestDemoForm defaultProduct="AI Website Chatbot" idPrefix="chatbot-demo" />
              </Reveal>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Reveal className="text-center">
                <span className="brand-kicker">FAQ</span>
                <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">AI chatbot for schools and colleges: FAQs</h2>
              </Reveal>
              <div className="mt-10 space-y-3">
                {faqs.map((f, i) => (
                  <details key={f.q} className="home-faq group" open={i === 0}>
                    <summary><h3>{f.q}</h3><ArrowRight size={18} className="shrink-0 text-orange-500 transition group-open:rotate-90" /></summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
              <nav aria-label="Related pages" className="mt-12 rounded-3xl border border-slate-200 bg-white p-6">
                <h2 className="font-black text-slate-950">Related</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {related.map(([href, label]) => <li key={href}><Link href={href} className="inline-flex items-center gap-1.5 font-bold text-orange-700 hover:underline"><ArrowRight size={14} /> {label}</Link></li>)}
                </ul>
              </nav>
            </div>
          </section>

          {/* CLOSING CTA */}
          <section className="relative overflow-hidden bg-[#cc4a10] py-16 text-white md:py-20">
            <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:px-8 lg:flex-row lg:items-center">
              <div>
                <h2 className="max-w-2xl text-3xl font-black tracking-tight md:text-5xl">Answer every admission question, even at midnight.</h2>
                <p className="mt-3 max-w-2xl text-white">Add EduBridge AI Chatbot to the website you already have.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => openDemo('ai_chatbot_footer')} className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-3.5 font-bold text-white shadow-xl hover:bg-white hover:text-slate-950">Request a Demo <ArrowRight size={18} /></button>
                <button type="button" onClick={() => tryChatbot('footer')} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-bold text-white hover:bg-white/10"><Bot size={18} /> Try AI Chatbot</button>
              </div>
            </div>
          </section>
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
