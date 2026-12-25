import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCheck,
  CheckCircle2,
  Clock3,
  Eye,
  History,
  Keyboard,
  Lock,
  MessagesSquare,
  Paperclip,
  PhoneOff,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Wifi,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import LiveChat from '../components/chat/LiveChat';
import WhoCanChat from '../components/chat/WhoCanChat';
import AiHelper from '../components/chat/AiHelper';
import s from '../styles/Chat.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/secure-school-chat-app';
const title = 'Secure School Chat App for Students & Teachers | EduBridge';
const description =
  'Teacher–student chat inside the school app: no personal numbers, only assigned teachers, real time with seen ticks, plus a 24×7 AI assistant (coming soon).';

const heroPoints = [
  'Teacher to student and student to teacher, inside the school app',
  'No personal phone numbers are ever shared',
  'Students can message only their own assigned teachers',
  'AI assistant answers date sheet, holiday and syllabus questions 24×7 (coming soon)',
];

const features = [
  { icon: PhoneOff, title: 'No personal numbers', text: 'Teachers and students chat inside the app. Nobody sees anyone’s phone number.' },
  { icon: UserCheck, title: 'Assigned teachers only', text: 'Students can message only the teachers who teach them, and school authorities. Contacts follow the timetable and class assignments.' },
  { icon: Lock, title: 'School users only', text: 'Only people with an institution login are in the chat. No outsiders, no forwarded groups.' },
  { icon: Wifi, title: 'Real time', text: 'Messages arrive instantly on the mobile app and the web.' },
  { icon: Keyboard, title: 'Typing and online status', text: 'See when the other person is online and typing.' },
  { icon: CheckCheck, title: 'Delivered and seen', text: 'Delivered and seen status on every message, plus unread counts.' },
  { icon: Paperclip, title: 'Photos and documents', text: 'Share a photo of homework, a worksheet or a PDF in the conversation.' },
  { icon: History, title: 'History stays with the school', text: 'Conversations stay on record with the institution, even when staff change.' },
  { icon: Bot, title: 'AI assistant (coming soon)', text: 'Answers routine questions 24×7 from school data and hands doubts over to the teacher.' },
];

const compare = [
  ['Phone numbers', 'Shared with every student and parent', 'Never shared'],
  ['Who can message', 'Anyone with the number', 'Only assigned teachers and school authorities'],
  ['Oversight', 'None; chats are on personal phones', 'Conversations stay with the institution'],
  ['When a teacher leaves', 'Conversations leave with them', 'History stays with the school'],
  ['After school hours', 'Students wait or message late at night', 'AI assistant answers routine questions (coming soon)'],
  ['Connected to school data', 'No', 'Yes: classes, timetable, syllabus and date sheets'],
];

const faqs = [
  { q: 'What is a secure school chat app?', a: 'It is a chat inside the school’s own app where teachers and students message each other without sharing phone numbers. In EduBridge, who can chat with whom is controlled by role and class, and conversations stay with the institution.' },
  { q: 'Why use secure school chat instead of WhatsApp?', a: 'With WhatsApp, teachers share personal numbers, anyone with the number can message, and conversations leave with the teacher. In EduBridge Secure Chat no numbers are shared, only assigned teachers can be contacted, and history stays with the school.' },
  { q: 'Who can students chat with?', a: 'Only the teachers assigned to them, such as their subject and class teachers, and school authorities like the principal, admin, coordinator, HR and accounts. Students cannot chat with other students or with teachers who don’t teach them.' },
  { q: 'Who can teachers chat with?', a: 'Teachers can chat with the students they teach and with other teachers. The principal, admin and coordinators can message teachers.' },
  { q: 'Are personal phone numbers shared?', a: 'No. Everyone chats inside the EduBridge app using their school login, so no phone number is ever shown.' },
  { q: 'Is the chat real time?', a: 'Yes. Messages arrive instantly, with online and typing status, delivered and seen ticks, and unread counts.' },
  { q: 'Can students send homework photos and files?', a: 'Yes. Photos and documents can be shared in the conversation.' },
  { q: 'Does it work on mobile and web?', a: 'Yes. Secure Chat works in the EduBridge mobile apps and on the web.' },
  { q: 'What will the AI assistant do?', a: 'The AI assistant, coming soon, will answer students’ routine questions such as the date sheet, holidays, syllabus and timetable from school data, at any time of day. When a question needs the teacher, it passes it on in Secure Chat.' },
  { q: 'Will the AI replace teachers in chat?', a: 'No. The AI handles routine questions when the teacher is not available. Doubts and personal matters go to the teacher.' },
  { q: 'Can the school see conversations if there is a complaint?', a: 'Conversations stay on record with the institution rather than on personal phones, so the school has a record to refer to when needed.' },
  { q: 'Is Secure Chat included in the price?', a: 'Yes. Secure Chat is part of all modules in the ₹10,000 per month plan for up to 1,000 students. Larger schools and groups get a custom quote.' },
];

const related = [
  ['/school-communication-software', 'School communication'],
  ['/modules/circulars-notifications', 'Circulars & push notifications'],
  ['/modules/internal-messaging', 'Internal staff messaging'],
  ['/parent-app-for-schools', 'Parent app'],
  ['/student-360-view', 'Student 360° view'],
  ['/branded-mobile-apps-for-schools-colleges', 'Mobile apps'],
];

export default function SecureChatPage() {
  const url = `${base}${path}`;
  const schemas = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${url}#software` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN' },
    { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${url}#software`, name: 'EduBridge Secure Chat', applicationCategory: 'CommunicationApplication', applicationSubCategory: 'Secure school chat app', operatingSystem: 'Web, iOS, Android', url, description, provider: { '@id': `${base}/#organization` }, featureList: features.map((f) => f.title) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'Secure School Chat', item: url }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        keywords={['secure chat app for schools', 'school chat app for students and teachers', 'teacher student chat app', 'WhatsApp alternative for schools', 'school messaging app', 'AI chatbot for students', 'college chat app']}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />

      <MotionConfig reducedMotion="user">
        <main>
          <section className={s.hero}>
            <div className={s.heroGrid} aria-hidden="true" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 md:px-8 md:pt-16 lg:grid-cols-[.85fr_1.15fr]">
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-5 text-xs font-bold text-slate-500">
                  <Link href="/" className="hover:text-blue-700">Home</Link> <span aria-hidden="true">/</span> <span className="text-slate-700">Secure School Chat</span>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-blue-800"><ShieldCheck size={14} /> Secure Chat</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.04em] text-slate-950 md:text-5xl lg:text-[3.4rem]">
                  Secure school chat for students and teachers, <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">no personal numbers</span>.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                  Students and teachers chat in real time inside the EduBridge app. Students reach only their own teachers, nobody shares a phone number, and every conversation stays with the school. Soon, an AI assistant will answer routine questions 24×7 when the teacher is not available.
                </p>
                <ul className="mt-7 grid gap-2.5">
                  {heroPoints.map((p) => (
                    <li key={p} className="flex items-start gap-2 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-blue-600" /> {p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary hx-btn-glow">Book a free demo <ArrowRight size={18} /></Link>
                  <a href="#ai" className="hx-btn-light">Try the AI assistant <ArrowRight size={18} /></a>
                </div>
              </div>
              <Reveal delay={0.1} y={40} className="min-w-0"><LiveChat /></Reveal>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="who-title">
            <div className="mx-auto max-w-6xl px-5 md:px-8">
              <Reveal className="mb-10 max-w-3xl">
                <span className="brand-kicker">Who can chat with whom</span>
                <h2 id="who-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Safe by design: the rules are built in</h2>
                <p className="mt-5 leading-7 text-slate-600">Contacts come from class and teacher assignments in EduBridge, so the right people can talk and nobody else can. Pick a role to see its rules.</p>
              </Reveal>
              <WhoCanChat />
            </div>
          </section>

          <section id="ai" className="py-16 md:py-24" aria-labelledby="ai-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="mb-10 max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-violet-800"><Bot size={14} /> AI assistant · coming soon</span>
                <h2 id="ai-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Teacher not available? The AI answers, 24 hours a day.</h2>
                <p className="mt-5 leading-7 text-slate-600">We are adding an AI assistant to Secure Chat. When a teacher is offline, it answers students’ routine questions about date sheets, holidays, syllabus and timetable from school data, and passes real doubts on to the teacher. Try the preview.</p>
              </Reveal>
              <AiHelper />
              <p className="mt-6 text-center text-xs font-semibold text-slate-500">Preview with sample school data. The AI assistant is in development.</p>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-gradient-to-b from-blue-50/60 to-white py-16 md:py-24" aria-labelledby="compare-title">
            <div className="mx-auto max-w-6xl px-5 md:px-8">
              <Reveal className="mb-10 max-w-3xl">
                <span className="brand-kicker">Why not WhatsApp?</span>
                <h2 id="compare-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Personal WhatsApp vs EduBridge Secure Chat</h2>
              </Reveal>
              <Reveal className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-xl">
                <table className={s.compare}>
                  <thead><tr><th scope="col">&nbsp;</th><th scope="col">Personal WhatsApp</th><th scope="col">EduBridge Secure Chat</th></tr></thead>
                  <tbody>
                    {compare.map(([a, b, c]) => (
                      <tr key={a}><td>{a}</td><td className={s.no}>{b}</td><td className={s.yes}>{c}</td></tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="features-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">All features</span>
                <h2 id="features-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everything in EduBridge Secure Chat</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.map(({ icon: Icon, title: x, text }, i) => (
                  <Reveal key={x} delay={(i % 3) * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{x}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {[[Smartphone, 'Student & teacher apps', 'Chat from the EduBridge mobile apps.'], [Eye, 'Web for teachers', 'Reply from the computer during free periods.'], [Clock3, 'Any time', 'AI assistant for routine questions after hours (coming soon).']].map(([Icon, x, t]) => (
                  <Reveal key={x} className="flex items-start gap-3 rounded-2xl bg-slate-950 p-5 text-white">
                    <Icon size={20} className="mt-0.5 shrink-0 text-blue-300" />
                    <div><h3 className="font-black">{x}</h3><p className="mt-1 text-sm text-slate-300">{t}</p></div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Reveal className="text-center">
                <span className="brand-kicker">FAQ</span>
                <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Secure school chat: FAQs</h2>
              </Reveal>
              <div className="mt-10 space-y-3">
                {faqs.map((f, i) => (
                  <details key={f.q} className="home-faq group" open={i === 0}>
                    <summary>
                      <h3>{f.q}</h3>
                      <ArrowRight size={18} className="shrink-0 text-orange-500 transition group-open:rotate-90" />
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
              <nav aria-label="Related pages" className="mt-12 rounded-3xl border border-slate-200 bg-white p-6">
                <h2 className="font-black text-slate-950">Related</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {related.map(([href, label]) => (
                    <li key={href}><Link href={href} className="inline-flex items-center gap-1.5 font-bold text-orange-700 hover:underline"><MessagesSquare size={14} /> {label}</Link></li>
                  ))}
                </ul>
              </nav>
            </div>
          </section>

          <FinalCTA />
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
