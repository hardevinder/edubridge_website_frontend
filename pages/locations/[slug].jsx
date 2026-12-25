import Link from 'next/link';
import { ArrowRight, CheckCircle2, GraduationCap, MapPin, School } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FinalCTA from '../../components/FinalCTA';
import SEOHead from '../../components/SEOHead';
import { locationMap, locations } from '../../data/locations';

const base = 'https://www.edubridgeerp.in';

const products = [
  ['/school-management-software', 'School management software', 'Admissions, academics, fees, exams, HR and branded parent app.'],
  ['/college-erp', 'College management software', 'Admissions, lecture attendance, exams, fees and departments.'],
  ['/admission-crm', 'Admission CRM', 'Capture and follow up every school and college enquiry.'],
  ['/school-college-transport-management-software', 'Transport management', 'Live bus tracking, driver app and arrival alerts.'],
  ['/school-examination-management-software', 'Examination management', 'Date sheets, seating plans, invigilation and marks.'],
  ['/custom-report-card-designer-school', 'Report card software', 'Dynamic, CBSE and custom report cards as PDFs.'],
  ['/exam-result-analysis-software', 'Exam result analysis', 'Class, student, subject and teacher-wise analysis.'],
  ['/ai-school-management-software', 'AI-powered tools', 'Lesson plans, question papers and AI insights.'],
];

const steps = [
  ['Demo', 'We show EduBridge with your own classes, fees and exam pattern, online or in person.'],
  ['Setup', 'We configure your board, classes, fee structures, exam schemes and branded apps.'],
  ['Data migration', 'We import student, staff and fee records from Excel or your old software.'],
  ['Training', 'Admin staff, teachers and principals get role-wise training.'],
  ['Go live and support', 'Our team in Mohali stays with you after launch for questions and changes.'],
];

export default function LocationPage({ location, nearby }) {
  const path = `/locations/${location.slug}`;
  const url = `${base}${path}`;
  const where = location.name;
  const boardNames = location.boards.map(([name]) => name).join(', ');

  const faqs = [
    { q: `Is EduBridge available for schools and colleges in ${where}?`, a: `Yes. Schools, colleges and school groups in ${where} use EduBridge for admissions, fees, attendance, exams, report cards, transport and parent communication. Implementation and support are handled by our team based in Mohali, Punjab.` },
    { q: `Which boards does EduBridge support in ${where}?`, a: `Exam schemes, grading and report cards are configured for your board, including ${boardNames}. Each class can have its own exam pattern and report card format.` },
    { q: `How much does school management software cost in ${where}?`, a: 'EduBridge costs ₹10,000 per month for up to 1,000 students, with all modules and branded iOS and Android apps included. Larger schools and groups get a custom quote.' },
    { q: `Can colleges in ${where} use EduBridge?`, a: `Yes. Colleges in ${where} can use the college ERP for admissions, lecture attendance, exams, results and fees, set up for their university's exam pattern.` },
    { q: 'How long does it take to start using EduBridge?', a: 'After the demo, setup, data migration and training usually take a few weeks, depending on your school’s size and how many modules you start with.' },
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `School and college management software in ${where}`,
        serviceType: 'School ERP and college management software',
        url,
        description: location.description,
        provider: { '@id': `${base}/#organization` },
        areaServed: { '@type': location.kind === 'city' ? 'City' : 'State', name: where },
      },
      { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
        { '@type': 'ListItem', position: 2, name: 'Locations', item: `${base}/locations` },
        { '@type': 'ListItem', position: 3, name: where, item: url },
      ] },
    ],
  };

  return (
    <div className="bg-white text-slate-800">
      <SEOHead title={location.title} description={location.description} path={path} exactTitle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24">
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,#f97316_0,transparent_30%),radial-gradient(circle_at_85%_10%,#0ea5e9_0,transparent_27%)]" />
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-400">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <Link href="/locations" className="hover:text-white">Locations</Link><span>/</span>
              <span className="text-orange-300">{where}</span>
            </nav>
            <div className="mt-10 max-w-4xl">
              <span className="brand-kicker brand-kicker-dark"><MapPin size={14} className="mr-1" /> School ERP · {where}</span>
              <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-[-.035em] md:text-6xl">{location.h1}</h1>
              <p className="mt-6 text-base leading-8 text-slate-300 md:text-lg">{location.intro}</p>
              {location.clients && <p className="mt-5 font-bold text-orange-300">{location.clients} schools and colleges in {where} use EduBridge.</p>}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary">Book a free demo <ArrowRight size={18} /></Link>
                <Link href="/pricing" className="btn-secondary-dark">See pricing</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-2">
            <div>
              <span className="brand-kicker">Why EduBridge in {where}</span>
              <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-4xl">Set up for how institutions in {where} work.</h2>
              <ul className="mt-8 space-y-4">
                {location.localPoints.map((point) => (
                  <li key={point} className="flex gap-3 text-lg font-semibold leading-7 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-orange-500" size={20} />{point}</li>
                ))}
              </ul>
            </div>
            <div className="grid gap-6">
              <article className="rounded-3xl border border-slate-200 p-7">
                <h3 className="flex items-center gap-2 text-xl font-black text-slate-950"><School size={22} className="text-orange-500" /> School boards we configure for</h3>
                <dl className="mt-5 space-y-4">
                  {location.boards.map(([name, note]) => (
                    <div key={name}><dt className="font-black text-slate-900">{name}</dt><dd className="text-slate-600">{note}</dd></div>
                  ))}
                </dl>
              </article>
              {location.universities.length > 0 && (
                <article className="rounded-3xl border border-slate-200 p-7">
                  <h3 className="flex items-center gap-2 text-xl font-black text-slate-950"><GraduationCap size={22} className="text-orange-500" /> Colleges and universities</h3>
                  <p className="mt-4 leading-7 text-slate-600">The college ERP handles admissions, lecture attendance, exams, results and fees, set up for your university’s exam pattern. Higher education in {where} includes:</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">{location.universities.map((u) => <li key={u}>{u}</li>)}</ul>
                </article>
              )}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <span className="brand-kicker">One connected system</span>
            <h2 className="mt-4 max-w-3xl text-3xl font-black text-slate-950 md:text-4xl">Everything your school or college in {where} needs.</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {products.map(([href, label, text]) => (
                <Link key={href} href={href} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-orange-300 hover:shadow-lg">
                  <h3 className="font-black text-slate-950 group-hover:text-orange-700">{label}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-orange-700">Learn more <ArrowRight size={15} /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <span className="brand-kicker">Getting started</span>
            <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-4xl">From demo to go-live.</h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-5">
              {steps.map(([title, text], i) => (
                <li key={title} className="rounded-2xl border border-slate-200 p-5">
                  <span className="text-sm font-black text-orange-600">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-2 font-black text-slate-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <h2 className="text-3xl font-black text-slate-950">Questions from institutions in {where}</h2>
            <div className="mt-8 space-y-4">
              {faqs.map((f) => (
                <details key={f.q} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <summary className="cursor-pointer font-bold text-slate-950">{f.q}</summary>
                  <p className="mt-4 leading-7 text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-2xl font-black text-slate-950">EduBridge nearby</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {location.region === 'Punjab' && <Link href="/best-school-erp-punjab" className="rounded-xl border border-slate-300 px-4 py-3 font-bold text-slate-800 hover:border-orange-300 hover:text-orange-700">School ERP in Punjab →</Link>}
              {nearby.map((n) => (
                <Link key={n.slug} href={`/locations/${n.slug}`} className="rounded-xl border border-slate-300 px-4 py-3 font-bold text-slate-800 hover:border-orange-300 hover:text-orange-700">School ERP in {n.name} →</Link>
              ))}
              <Link href="/locations" className="rounded-xl border border-slate-300 px-4 py-3 font-bold text-slate-800 hover:border-orange-300 hover:text-orange-700">All locations →</Link>
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export async function getStaticPaths() {
  return { paths: locations.map((l) => ({ params: { slug: l.slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
  const location = locationMap[params.slug];
  const nearby = location.nearby.map((slug) => locationMap[slug]).filter(Boolean).map(({ slug, name }) => ({ slug, name }));
  return { props: { location, nearby } };
}
