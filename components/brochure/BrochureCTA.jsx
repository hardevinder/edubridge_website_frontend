import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, CalendarCheck, Download } from 'lucide-react';
import { schoolErpBrochure, collegeErpBrochure } from '../../data/brochures';
import BrochureDownloadButton from './BrochureDownloadButton';
import { trackBrochure, openBrochureDemo } from './brochureAnalytics';

// Product brochure banner for product, module and resource pages.
// School pages pass the School ERP brochure (default), college pages the College ERP brochure.
// `location` identifies the page/section in analytics (e.g. "module_page", "college_product_page").
export default function BrochureCTA({ location, brochure = schoolErpBrochure, heading, text, className = '', compact = false, demo = true }) {
  return (
    <section className={className} aria-label={brochure.shortTitle}>
      <div className={`mx-auto max-w-7xl ${compact ? '' : 'px-5 md:px-8'}`}>
        <div className="relative flex flex-col items-start gap-6 overflow-hidden rounded-3xl bg-[#0b1736] p-6 text-white sm:flex-row sm:items-center md:p-8">
          <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" style={{ background: 'radial-gradient(50% 80% at 0% 50%, rgba(37,72,150,.6), transparent 70%)' }} />
          <Link href={brochure.landingPath} onClick={() => trackBrochure('brochure_cta_click', { cta_location: `${location}_cover` }, brochure)} className="relative w-24 shrink-0 -rotate-3 overflow-hidden rounded-md shadow-2xl shadow-black/50 transition hover:rotate-0 md:w-28" aria-label={`Open the ${brochure.title}`}>
            <Image src={brochure.cover} alt="" width={720} height={1017} sizes="112px" loading="lazy" />
          </Link>
          <div className="relative min-w-0 flex-1">
            <p className="text-xs font-black uppercase tracking-[.18em] text-amber-400">Free PDF · {brochure.pages.length} pages · {brochure.pdfSizeLabel}</p>
            <h2 className="mt-2 text-xl font-black leading-snug md:text-2xl">{heading || brochure.ctaHeading}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">{text || brochure.ctaText}</p>
          </div>
          <div className="relative flex w-full shrink-0 flex-col gap-2 sm:w-auto">
            <Link href={brochure.landingPath} onClick={() => trackBrochure('brochure_cta_click', { cta_location: location }, brochure)} className="btn-primary">
              <BookOpen size={18} aria-hidden="true" /> View {brochure.name} Brochure
            </Link>
            <BrochureDownloadButton location={location} brochure={brochure} className="btn-secondary-dark gap-2">
              <Download size={18} aria-hidden="true" /> Download Free PDF
            </BrochureDownloadButton>
            {demo && (
              <button type="button" onClick={() => openBrochureDemo(brochure, location)} className="inline-flex items-center justify-center gap-2 px-2 py-1.5 text-sm font-bold text-amber-300 underline-offset-4 hover:underline">
                <CalendarCheck size={16} aria-hidden="true" /> Request Live Demo
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// For pages that serve schools and colleges alike: both brochures, side by side.
export function BrochurePairCTA({ location, heading = 'Download the brochure for your institution', text = 'Free PDF brochures for schools and for colleges. Read online or download, no sign-up needed.', className = '', compact = false }) {
  return (
    <section className={className} aria-label="School and College ERP brochures">
      <div className={`mx-auto max-w-7xl ${compact ? '' : 'px-5 md:px-8'}`}>
        <div className="relative overflow-hidden rounded-3xl bg-[#0b1736] p-6 text-white md:p-8">
          <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" style={{ background: 'radial-gradient(50% 80% at 0% 50%, rgba(37,72,150,.6), transparent 70%)' }} />
          <div className="relative">
            <p className="text-xs font-black uppercase tracking-[.18em] text-amber-400">Product brochures</p>
            <h2 className="mt-2 text-xl font-black leading-snug md:text-2xl">{heading}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">{text}</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[schoolErpBrochure, collegeErpBrochure].map((b) => (
                <div key={b.id} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.05] p-4">
                  <Link href={b.landingPath} onClick={() => trackBrochure('brochure_cta_click', { cta_location: `${location}_cover` }, b)} className="w-16 shrink-0 overflow-hidden rounded shadow-xl shadow-black/40" aria-label={`Open the ${b.title}`}>
                    <Image src={b.cover} alt="" width={720} height={1017} sizes="64px" loading="lazy" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-black">{b.shortTitle}</h3>
                    <p className="text-xs text-slate-400">{b.pages.length} pages · PDF · {b.pdfSizeLabel}</p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold">
                      <Link href={b.landingPath} onClick={() => trackBrochure('brochure_cta_click', { cta_location: location }, b)} className="text-amber-300 underline-offset-4 hover:underline">View online</Link>
                      <BrochureDownloadButton location={location} brochure={b} className="text-white underline-offset-4 hover:underline">Download PDF</BrochureDownloadButton>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
