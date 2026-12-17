import Link from 'next/link';
import { ArrowRight, Bot, MapPinned } from 'lucide-react';

// Internal-link block for the admissions products. Each page passes text that explains why they matter there.
export default function ProductSpotlights({ chatbotText = 'Answer admission questions on your website 24/7, capture enquiries with consent and hand visitors to your team live.', fieldproText = 'Android apps for admission field executives and managers: AI register scanning, visits, targets and approvals.', className = '' }) {
  const cards = [
    ['/ai-chatbot', Bot, 'AI Website Chatbot', 'AI chatbot for schools and colleges', chatbotText, 'Explore the chatbot'],
    ['/fieldpro', MapPinned, 'EduBridge FieldPro', 'Admission field force management software', fieldproText, 'Explore FieldPro'],
  ];
  return (
    <section className={`px-5 py-10 md:px-8 ${className}`} aria-label="Admissions products">
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
        {cards.map(([href, Icon, kicker, title, text, cta]) => (
          <Link key={href} href={href} className="group flex flex-col gap-4 rounded-3xl bg-gradient-to-br from-[#0b1330] to-indigo-950 p-6 text-white shadow-xl transition hover:-translate-y-0.5 md:p-7">
            <span className="flex items-center gap-3"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500 shadow-lg shadow-orange-500/30"><Icon size={24} /></span><span className="text-xs font-black uppercase tracking-[.18em] text-orange-300">{kicker}</span></span>
            <span className="block text-xl font-black md:text-2xl">{title}</span>
            <span className="block flex-1 text-sm leading-6 text-slate-300">{text}</span>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-slate-950 transition group-hover:bg-orange-100">{cta} <ArrowRight size={16} /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
