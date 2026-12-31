import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FinalCTA from '../../components/FinalCTA';
import SEOHead from '../../components/SEOHead';
import { articles } from '../../data/articles';
import SocialLinks from '../../components/SocialLinks';

const formatDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function Blog() {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title="School & College Management Blog: Guides for Principals and Admins | EduBridge"
        description="Practical guides for schools and colleges on admissions, fee collection, timetables, exam seating plans, result analysis and NAAC documentation."
        path="/blog"
        exactTitle
      />
      <Navbar />
      <main>
        <section className="bg-slate-950 py-16 text-white md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <span className="brand-kicker brand-kicker-dark">Blog</span>
            <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.05] tracking-[-.035em] md:text-6xl">Practical guides for running schools and colleges</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Step-by-step advice on admissions, fees, timetables, exams, results and NAAC records from the EduBridge team.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <p className="text-sm font-bold text-slate-300">Follow EduBridge ERP</p>
              <SocialLinks />
            </div>
          </div>
        </section>
        <section className="py-16">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 md:px-8 lg:grid-cols-3">
            {sorted.map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="group flex flex-col rounded-3xl border border-slate-200 p-7 transition hover:border-orange-300 hover:shadow-xl">
                <p className="text-sm font-semibold text-slate-500"><time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readMinutes} min read</p>
                <h2 className="mt-3 text-xl font-black leading-7 text-slate-950 group-hover:text-orange-700">{a.title}</h2>
                <p className="mt-3 flex-1 leading-7 text-slate-600">{a.description}</p>
                <span className="mt-5 inline-flex items-center gap-1 font-bold text-orange-700">Read article <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
        </section>
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
