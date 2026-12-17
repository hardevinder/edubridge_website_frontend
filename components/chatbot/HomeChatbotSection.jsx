import Link from 'next/link';
import { ArrowRight, CheckCircle2, PlayCircle } from 'lucide-react';
import Reveal from '../home/Reveal';
import HeroChatPreview from './HeroChatPreview';
import { chatbotVideo } from '../../data/aiChatbot';

const benefits = [
  'Answers admission questions 24/7 from your own information',
  'Captures enquiries with consent and books campus visits',
  'Hands over to your team live, on the web or the Android app',
  'Adds to your existing website with one line of code',
];

export default function HomeChatbotSection() {
  return (
    <section className="relative overflow-hidden bg-[#0b1330] py-16 text-white md:py-24" aria-labelledby="home-chatbot-title">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_90%_15%,rgba(249,115,22,.25),transparent_35%),radial-gradient(circle_at_5%_85%,rgba(79,70,229,.3),transparent_40%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.05fr_.95fr]">
        <Reveal>
          <span className="brand-kicker brand-kicker-dark">New · AI Website Chatbot</span>
          <h2 id="home-chatbot-title" className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Turn Your Website Into a Smart Admission Assistant</h2>
          <p className="mt-5 max-w-xl leading-7 text-slate-300">EduBridge AI Chatbot greets every visitor to your school or college website, answers their questions instantly and turns interest into admission enquiries, even when your office is closed.</p>
          <ul className="mt-6 space-y-2.5">
            {benefits.map((b) => <li key={b} className="flex gap-2 text-slate-200"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" />{b}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/ai-chatbot" className="btn-primary">Explore the AI chatbot for schools &amp; colleges <ArrowRight size={18} /></Link>
            <a href={`https://www.youtube.com/watch?v=${chatbotVideo.id}`} target="_blank" rel="noopener noreferrer" className="btn-secondary-dark gap-2"><PlayCircle size={18} /> Watch the 3-minute demo</a>
          </div>
        </Reveal>
        <Reveal delay={0.1} y={40} className="min-w-0"><HeroChatPreview compact /></Reveal>
      </div>
    </section>
  );
}
