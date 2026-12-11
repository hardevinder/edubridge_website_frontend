import Link from 'next/link';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';

const base = 'https://www.edubridgeerp.in';
const path = '/pricing';
const title = 'EduBridge ERP Pricing: School ERP from ₹10,000/month';
const description = 'All modules and branded iOS & Android apps for up to 1,000 students at ₹10,000 per month. Custom plans for larger schools and groups.';

const plans = [
  {
    name: 'School plan',
    audience: 'Up to 1,000 students',
    price: '₹10,000 per month',
    features: [
      'All modules: admissions, academics, exams, fees, transport, HR, library, inventory, communication',
      'AI tools: lesson plans, question papers, worksheets, insights',
      'Branded iOS & Android apps in your school’s name',
      'Web access for every role',
    ],
    cta: 'Book a demo',
    featured: true,
  },
  {
    name: 'Large school & group plan',
    audience: 'More than 1,000 students, or several campuses',
    price: 'Custom quote',
    features: ['Everything in the School plan'],
    cta: 'Talk to sales',
  },
];

const faqs = [
  { q: 'Is there a charge per module?', a: 'No. Every module is included in the plan.' },
  { q: 'Are the branded mobile apps extra?', a: 'No. Your school’s iOS and Android apps are included.' },
  { q: 'What if we have more than 1,000 students?', a: 'We’ll give you a quote based on your student count and number of campuses.' },
  { q: 'Can we see it before we pay?', a: 'Yes. Book a free demo and we’ll show EduBridge with your school’s workflows.' },
];

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'EduBridge ERP',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web, Android, iOS',
  url: `${base}${path}`,
  image: `${base}/og-image.png`,
  description,
  provider: { '@id': `${base}/#organization` },
  offers: {
    '@type': 'Offer',
    price: '10000',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    url: `${base}${path}`,
    description: 'Per month, up to 1,000 students',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

export default function Pricing() {
  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={title} description={description} path={path} keywords={['school ERP pricing', 'school management software price', 'school ERP cost India', 'EduBridge pricing']} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24">
          <div className="hero-grid absolute inset-0 opacity-25" />
          <div className="hero-glow hero-glow-one" />
          <div className="relative mx-auto max-w-7xl px-5 text-center md:px-8">
            <span className="brand-kicker brand-kicker-dark"><Sparkles size={14} className="mr-2" />Pricing</span>
            <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-black tracking-tight md:text-6xl">Simple pricing for school management software</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">One price, every module, your own branded apps. No per-module charges.</p>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto grid max-w-5xl gap-6 px-5 md:grid-cols-2 md:px-8">
            {plans.map((plan) => (
              <article key={plan.name} className={`flex flex-col rounded-[2rem] border p-7 shadow-sm md:p-9 ${plan.featured ? 'border-orange-300 bg-orange-50/60 shadow-xl shadow-orange-100' : 'border-slate-200 bg-white'}`}>
                <h2 className="text-2xl font-black text-slate-950">{plan.name}</h2>
                <p className="mt-2 font-semibold text-slate-600">{plan.audience}</p>
                <p className="mt-6 text-3xl font-black text-slate-950 md:text-4xl">{plan.price}</p>
                <ul className="mt-7 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm font-semibold leading-6 text-slate-700">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-orange-500" />{feature}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition hover:-translate-y-0.5 ${plan.featured ? 'bg-orange-500 text-white hover:bg-orange-600' : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50'}`} style={{ marginTop: '2rem' }}>
                  {plan.cta} <ArrowRight size={18} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">What ₹10,000 a month means for your school</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">For a school with 1,000 students, that’s ₹10 per student per month, or ₹120 per student per year.</p>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-5 md:px-8">
            <div className="text-center"><span className="brand-kicker">FAQ</span><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Pricing questions</h2></div>
            <div className="mt-10 space-y-4">
              {faqs.map((item) => (
                <div key={item.q} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-7"><h3 className="text-lg font-black text-slate-950">{item.q}</h3><p className="mt-3 leading-7 text-slate-600">{item.a}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-16 text-white md:py-24">
          <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">See EduBridge with your school’s workflows</h2>
            <Link href="/contact" className="btn-primary mt-8">Book a demo <ArrowRight size={18} /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
