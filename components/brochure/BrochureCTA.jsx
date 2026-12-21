import Link from 'next/link';
import Image from 'next/image';
import { BookOpen } from 'lucide-react';
import { schoolErpBrochure } from '../../data/brochures';
import BrochureDownloadButton from './BrochureDownloadButton';
import { trackBrochure } from './brochureAnalytics';

// Reusable School ERP brochure banner for product and module pages.
// `location` identifies the page/section in analytics (e.g. "module_page", "features_page").
export default function BrochureCTA({
  location,
  brochure = schoolErpBrochure,
  heading = `Explore all ${schoolErpBrochure.moduleCount} modules in the School ERP brochure`,
  text = `A free ${schoolErpBrochure.pages.length}-page PDF covering admissions, fees, attendance, timetable, exams, LMS, HR, transport, apps and AI, with the complete module directory. No sign-up needed.`,
  className = '',
  compact = false,
}) {
  return (
    <section className={className} aria-label="School ERP brochure">
      <div className={`mx-auto max-w-7xl ${compact ? '' : 'px-5 md:px-8'}`}>
        <div className="relative flex flex-col items-start gap-6 overflow-hidden rounded-3xl bg-[#0b1736] p-6 text-white sm:flex-row sm:items-center md:p-8">
          <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" style={{ background: 'radial-gradient(50% 80% at 0% 50%, rgba(37,72,150,.6), transparent 70%)' }} />
          <Link href={brochure.landingPath} onClick={() => trackBrochure('brochure_cta_click', { cta_location: `${location}_cover` }, brochure.type)} className="relative w-24 shrink-0 -rotate-3 overflow-hidden rounded-md shadow-2xl shadow-black/50 transition hover:rotate-0 md:w-28" aria-label={`Open the ${brochure.title}`}>
            <Image src={brochure.cover} alt="" width={720} height={1017} sizes="112px" loading="lazy" />
          </Link>
          <div className="relative min-w-0 flex-1">
            <p className="text-xs font-black uppercase tracking-[.18em] text-amber-400">Free PDF · {brochure.pages.length} pages</p>
            <h2 className="mt-2 text-xl font-black leading-snug md:text-2xl">{heading}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">{text}</p>
          </div>
          <div className="relative flex w-full shrink-0 flex-col gap-2 sm:w-auto">
            <Link href={brochure.landingPath} onClick={() => trackBrochure('brochure_cta_click', { cta_location: location }, brochure.type)} className="btn-primary">
              <BookOpen size={18} aria-hidden="true" /> View Brochure
            </Link>
            <BrochureDownloadButton location={location} brochure={brochure} className="btn-secondary-dark gap-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
