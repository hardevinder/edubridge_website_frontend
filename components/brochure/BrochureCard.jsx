import Link from 'next/link';
import { BookOpen, CalendarCheck, CheckCircle2, Download, FileText } from 'lucide-react';
import BrochureBook from './BrochureBook';
import BrochureDownloadButton from './BrochureDownloadButton';
import { trackBrochure, openBrochureDemo } from './brochureAnalytics';

// Premium brochure card (dark surface): 3D book with the real cover, product summary,
// highlights, page count and PDF size, and View / Download / Book Demo actions.
// Used on the homepage showcase and the /brochures collection page.
export default function BrochureCard({ brochure: b, location, headingLevel: H = 'h3', eyebrow, children }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-white/[.07] to-white/[.02] p-6 shadow-2xl shadow-black/20 transition duration-300 hover:border-amber-400/40 motion-safe:hover:-translate-y-1 md:p-8">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl transition group-hover:bg-amber-400/15" aria-hidden="true" />
      <Link
        href={b.landingPath}
        aria-label={`Open the interactive ${b.shortTitle}`}
        onClick={() => trackBrochure('brochure_cta_click', { cta_location: `${location}_cover` }, b)}
        className="mx-auto block w-full max-w-[250px] rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400 sm:max-w-[290px]"
      >
        <BrochureBook brochure={b} floatPage={0} sizes="(max-width: 640px) 60vw, 280px" />
      </Link>

      <div className="relative mt-2 flex flex-1 flex-col">
        {eyebrow && <p className="text-xs font-black uppercase tracking-[.18em] text-amber-400">{eyebrow}</p>}
        <H className="mt-2 text-2xl font-black tracking-tight md:text-3xl">{b.cardHeading}</H>
        <p className="mt-2 text-lg font-bold leading-snug text-amber-300">{b.tagline}</p>
        <p className="mt-4 leading-7 text-slate-300">{b.description}</p>
        <ul className="mt-5 grid gap-2.5">
          {b.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-sm font-semibold text-slate-200">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-amber-400" aria-hidden="true" /> {h}
            </li>
          ))}
        </ul>
        {children}
        <p className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-400">
          <FileText size={15} aria-hidden="true" /> PDF · {b.pages.length} pages · {b.pdfSizeLabel} · no sign-up needed
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <Link href={b.landingPath} onClick={() => trackBrochure('brochure_cta_click', { cta_location: location }, b)} className="btn-primary justify-center whitespace-nowrap">
            <BookOpen size={18} aria-hidden="true" /> View {b.audience === 'college' ? 'College' : 'School'} Brochure
          </Link>
          <BrochureDownloadButton location={location} brochure={b} className="btn-secondary-dark justify-center gap-2 whitespace-nowrap">
            <Download size={18} aria-hidden="true" /> Download PDF
          </BrochureDownloadButton>
        </div>
        <button
          type="button"
          onClick={() => openBrochureDemo(b, location)}
          className="mt-4 inline-flex items-center justify-center gap-2 self-center rounded-full px-3 py-2 text-sm font-bold text-amber-300 underline-offset-4 hover:underline sm:self-start"
        >
          <CalendarCheck size={16} aria-hidden="true" /> Book {b.name} Demo
        </button>
      </div>
    </article>
  );
}
