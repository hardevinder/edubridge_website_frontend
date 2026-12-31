import { ArrowUpRight } from 'lucide-react';
import { socialLinks } from '../../data/social';
import { Mark, brand, external, focus } from '../SocialLinks';
import Reveal from './Reveal';

// Homepage section. Kept apart from SocialLinks so the header and footer do not load the animation library.
export default function StayConnected() {
  return (
    <section className="border-t border-slate-100 bg-white py-14 md:py-16" aria-labelledby="stay-connected-title">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 md:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
        <Reveal>
          <h2 id="stay-connected-title" className="text-2xl font-black tracking-tight text-slate-950 md:text-3xl">Stay Connected with EduBridge ERP</h2>
          <p className="mt-3 max-w-xl leading-7 text-slate-600">Follow us for the latest innovations in education technology, product updates, tutorials, institutional success stories and insights into digital campus management.</p>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="grid gap-3 sm:grid-cols-3">
            {socialLinks.map(({ id, name, action, href }) => (
              <li key={id}>
                <a href={href} {...external} aria-label={`${name} ${action}: EduBridge ERP (opens in a new tab)`} className={`group flex h-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:shadow-lg motion-safe:hover:-translate-y-1 focus-visible:outline-slate-950 sm:flex-col sm:items-start sm:p-5 ${focus} ${brand[id].card}`}>
                  <span className="flex shrink-0 items-start justify-between sm:w-full">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-xl text-white transition duration-200 motion-safe:group-hover:scale-105 ${brand[id].tile}`}><Mark id={id} size={24} /></span>
                    <ArrowUpRight size={18} aria-hidden="true" className="hidden text-slate-400 transition group-hover:text-slate-900 sm:block" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <b className="block text-lg font-black text-slate-950">{name}</b>
                    <span className={`block text-sm font-bold ${brand[id].text}`}>{action}</span>
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-slate-400 sm:hidden" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
