import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from '../home/Reveal';
import BrochureCard from './BrochureCard';
import { trackBrochureOnce } from './brochureAnalytics';
import { schoolErpBrochure, collegeErpBrochure } from '../../data/brochures';

// Homepage showcase: School ERP and College ERP brochures with equal weight.
// Only the two covers (and one lazy inner page each) load; no viewer pages, no PDFs.
export default function HomeBrochureSection() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // One section view per product, so both brochures share the same denominator.
          for (const b of [schoolErpBrochure, collegeErpBrochure]) {
            trackBrochureOnce('brochure_section_view', { cta_location: 'home_brochure_showcase' }, 'home_brochure_showcase', b);
          }
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="product-brochures" className="relative overflow-hidden bg-[#0b1736] py-16 text-white md:py-24" aria-labelledby="home-brochure-title">
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" style={{ background: 'radial-gradient(55% 50% at 15% 20%, rgba(37,72,150,.55), transparent 70%), radial-gradient(45% 45% at 90% 85%, rgba(245,158,11,.10), transparent 70%)' }} />
      {/* Earlier anchor kept so links to /#school-erp-brochure still land here. */}
      <span id="school-erp-brochure" className="absolute top-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="brand-kicker brand-kicker-dark">Explore our product brochures</span>
          <h2 id="home-brochure-title" className="mt-4 text-3xl font-black leading-tight tracking-tight md:text-5xl">
            Discover the Right ERP for <span className="text-amber-400">Your Institution</span>
          </h2>
          <p className="mt-5 leading-7 text-slate-300">
            Explore our comprehensive School and College ERP solutions designed to simplify administration, strengthen academics and connect your entire institution.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal className="h-full">
            <BrochureCard brochure={schoolErpBrochure} location="home_brochure_showcase" eyebrow="For schools · K-12" />
          </Reveal>
          <Reveal className="h-full" delay={0.08}>
            <BrochureCard brochure={collegeErpBrochure} location="home_brochure_showcase" eyebrow="For colleges & higher education" />
          </Reveal>
        </div>

        <p className="mt-8 text-center text-sm text-slate-400">
          Not sure which fits?{' '}
          <Link href="/brochures" className="inline-flex items-center gap-1 font-bold text-amber-300 underline-offset-4 hover:underline">
            Compare School ERP and College ERP <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
