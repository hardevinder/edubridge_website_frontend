import Head from 'next/head';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const popular = [
  ['/school-management-software', 'School Management Software'],
  ['/college-erp', 'College ERP'],
  ['/admission-crm', 'Admissions CRM'],
  ['/school-college-transport-management-software', 'Transport Management'],
  ['/school-fee-management-software', 'Fee Management'],
  ['/modules', 'All modules'],
  ['/pricing', 'Pricing'],
  ['/contact', 'Contact & demo'],
];

export default function NotFound() {
  return (
    <div className="bg-white text-slate-800">
      <Head>
        <title>Page not found | EduBridge ERP</title>
        <meta name="robots" content="noindex,follow" />
      </Head>
      <Navbar />
      <main className="mx-auto max-w-4xl px-5 py-20 text-center md:px-8 md:py-28">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-600"><Search size={26} /></span>
        <p className="mt-6 text-sm font-black uppercase tracking-[.18em] text-orange-600">Error 404</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">We couldn’t find that page</h1>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-600">The link may be old or mistyped. These pages are a good place to continue:</p>
        <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2">
          {popular.map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="flex items-center justify-between rounded-2xl border border-slate-200 px-5 py-4 font-bold text-slate-900 transition hover:border-orange-300 hover:bg-orange-50">
                {label} <ArrowRight size={17} className="text-orange-500" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/" className="btn-primary mt-10">Back to the home page <ArrowRight size={18} /></Link>
      </main>
      <Footer />
    </div>
  );
}
