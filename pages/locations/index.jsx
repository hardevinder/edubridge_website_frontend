import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FinalCTA from '../../components/FinalCTA';
import SEOHead from '../../components/SEOHead';
import { locations } from '../../data/locations';

const base = 'https://www.edubridgeerp.in';

export default function Locations() {
  const cities = locations.filter((l) => l.region === 'Punjab');
  const states = locations.filter((l) => l.region !== 'Punjab');
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
      { '@type': 'ListItem', position: 2, name: 'Locations', item: `${base}/locations` },
    ],
  };
  const card = (l) => (
    <Link key={l.slug} href={`/locations/${l.slug}`} className="group flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-orange-300 hover:shadow-lg">
      <div>
        <h3 className="flex items-center gap-2 text-lg font-black text-slate-950 group-hover:text-orange-700"><MapPin size={18} className="text-orange-500" />{l.name}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{l.boards.map(([b]) => b).join(' · ')}</p>
      </div>
      <ArrowRight size={18} className="mt-1 shrink-0 text-orange-600" />
    </Link>
  );
  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title="School & College ERP Across India: Punjab, Haryana, Delhi & More | EduBridge"
        description="EduBridge serves schools and colleges in Punjab, Chandigarh, Jammu & Kashmir, Haryana, Delhi, UP, Bihar, Gujarat, Rajasthan and Maharashtra."
        path="/locations"
        exactTitle
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Navbar />
      <main>
        <section className="bg-slate-950 py-16 text-white md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <span className="brand-kicker brand-kicker-dark">Locations</span>
            <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.05] tracking-[-.035em] md:text-6xl">School and college management software across India</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">EduBridge is built and supported from SAS Nagar, Mohali. Schools, colleges and school groups across North and West India use it, set up for their own board and processes.</p>
          </div>
        </section>
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl font-black text-slate-950">Punjab and Chandigarh</h2>
            <p className="mt-3 text-slate-600">Close to our Mohali team. <Link href="/best-school-erp-punjab" className="font-bold text-orange-700 underline">School ERP in Punjab</Link></p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{cities.map(card)}</div>
            <h2 className="mt-16 text-3xl font-black text-slate-950">Other states</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{states.map(card)}</div>
          </div>
        </section>
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
