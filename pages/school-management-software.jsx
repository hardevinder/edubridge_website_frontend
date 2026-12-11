import Link from 'next/link';
import {
  ArrowRight,
  BrainCircuit,
  BusFront,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Landmark,
  Layers3,
  Megaphone,
  MessageCircle,
  Smartphone,
  Sparkles,
  UsersRound,
  UserPlus,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';

const base = 'https://www.edubridgeerp.in';
const path = '/school-management-software';
const pageUrl = `${base}${path}`;

const title = 'School Management Software & School ERP in India | EduBridge';
const description = 'Trusted by 400+ schools. Fees, attendance, exams, transport, admissions and your own branded parent app, from ₹10,000/month. Book a free demo.';

const areas = [
  [UserPlus, 'Admissions & enquiries', 'Capture enquiries from your website, ads, QR forms and walk-ins. Assign counsellors, follow up on WhatsApp and track every enquiry to admission.', '/admission-crm'],
  [GraduationCap, 'Academics', 'Attendance, timetable and teacher workload, substitutions, lesson plans, syllabus tracking, digital diary, assignments and online classes.', '/lms'],
  [ClipboardCheck, 'Examinations', 'Date sheets, exam seating plans, invigilation duties, answer-script tracking, marks entry with locking, and CBSE-ready report cards in your own format.', '/school-examination-management-software'],
  [Landmark, 'Fees & finance', 'Fee structures and fee heads, concessions, online payments, receipts, dues reminders and a fee ledger for every student.', '/school-fee-management-software'],
  [BusFront, 'Transport & safety', 'Routes and stops, live GPS bus tracking, pickup and drop attendance, transport fees and parent alerts.', '/school-college-transport-management-software'],
  [UsersRound, 'HR & operations', 'Staff records, leave, payroll and payslips, library, inventory, visitor management and gate passes.', '/modules/employee-management'],
  [Megaphone, 'Communication', 'Circulars, push notifications and WhatsApp Business messages to parents, students and staff.', '/school-communication-software'],
  [Layers3, 'Leadership', 'Principal and HOD dashboards, approvals, teacher performance and AI insights such as attendance dips flagged early.', '/roles/principal'],
];

const steps = [
  ['Demo', 'We show the workflows that matter to your school, in 30–45 minutes.'],
  ['Setup', 'We configure classes, fee structures, timetables and your branded apps.'],
  ['Data migration', 'We import student, staff and fee records from Excel or your old system.'],
  ['Training', 'Admin staff, teachers and principals get role-wise training.'],
  ['Go live', 'Parents download your app and your team starts work in EduBridge.'],
];

const faqs = [
  { q: 'How much does school management software cost in India?', a: 'EduBridge costs ₹10,000 per month for up to 1,000 students, with all modules and branded apps included. Larger schools and groups get a custom quote.' },
  { q: 'What is the difference between a school ERP and school management software?', a: 'They mean the same thing. Both describe one system that runs a school’s admissions, academics, exams, fees and operations.' },
  { q: 'Does EduBridge work for CBSE schools?', a: 'Yes. It includes CBSE report card formats, a CBSE Result Analyzer and exam workflows built for Indian boards.' },
  { q: 'Can parents pay fees online?', a: 'Yes. Parents pay through the app or a payment link, and receipts and ledgers update automatically.' },
  { q: 'Can we track school buses live?', a: 'Yes. Parents and staff see live GPS bus location, and pickup and drop attendance is recorded on the bus.' },
  { q: 'Will the app carry our school’s name?', a: 'Yes. Your school’s iOS and Android apps carry your name and logo, and they’re included in every plan.' },
  { q: 'Can you move our data from our current software?', a: 'Yes. We import student, staff and fee data during setup.' },
];

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${pageUrl}#webpage`,
  url: pageUrl,
  name: title,
  description,
  isPartOf: { '@id': `${base}/#website` },
  about: { '@id': `${base}/#software` },
  inLanguage: 'en-IN',
};

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${base}/#software`,
  name: 'EduBridge ERP + LMS',
  url: `${base}/`,
  applicationCategory: 'EducationalApplication',
  applicationSubCategory: 'School Management Software',
  operatingSystem: 'Web, Android, iOS',
  image: `${base}/og-image.png`,
  description,
  offers: {
    '@type': 'Offer',
    price: '10000',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    description: 'Per month, up to 1,000 students, all modules and branded apps included',
  },
  provider: {
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: 'EduBridge ERP',
    url: `${base}/`,
  },
  areaServed: { '@type': 'Country', name: 'India' },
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

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
    { '@type': 'ListItem', position: 2, name: 'School Management Software', item: pageUrl },
  ],
};

export default function SchoolManagementSoftware() {
  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        description={description}
        path={path}
        keywords={['school management software', 'school management software India', 'school ERP software', 'school ERP', 'school management software price']}
      />
      {[webPageSchema, softwareSchema, faqSchema, breadcrumbSchema].map((schema) => (
        <script key={schema['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24">
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,#f97316_0,transparent_30%),radial-gradient(circle_at_85%_10%,#0ea5e9_0,transparent_27%)]" />
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-400">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span><span className="text-orange-300">School Management Software</span>
            </div>
            <div className="mt-10 max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-400/10 px-4 py-2 text-xs font-black uppercase tracking-[.15em] text-orange-300">
                <Sparkles size={14} /> School Management Software
              </div>
              <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-[-.035em] md:text-6xl">School Management Software for Indian Schools</h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
                400+ schools run admissions, academics, exams, fees, transport and parent communication on EduBridge. It’s one system on web, iOS and Android, with apps in your school’s own name.
              </p>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-white md:text-xl">
                All modules and branded apps from <strong className="text-orange-300">₹10,000 per month for up to 1,000 students</strong>.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-black text-white hover:bg-orange-600">Book a free demo <ArrowRight size={18} /></Link>
                <Link href="/pricing" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-black text-white hover:bg-white/5">See pricing</Link>
                <a href="https://wa.me/919417873297" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-black text-white hover:bg-white/5"><MessageCircle size={18} /> WhatsApp us</a>
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm font-bold text-slate-300"><CheckCircle2 size={17} className="text-orange-400" /> Trusted by 400+ schools</p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <span className="brand-kicker">The basics</span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">What is school management software?</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              School management software, also called a school ERP, brings a school’s daily work into one system. Admissions, attendance, timetables, exams, report cards, fee collection, transport, HR and parent communication all share the same student records. Nothing is typed twice, and principals see the whole school on one dashboard.
            </p>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="max-w-3xl">
              <span className="brand-kicker">What EduBridge covers</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everything your school runs, in one system</h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {areas.map(([Icon, name, text, href]) => (
                <Link key={name} href={href} className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600"><Icon size={20} /></span>
                  <h3 className="mt-5 font-black text-slate-950 group-hover:text-orange-600">{name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-orange-600">Learn more <ArrowRight size={15} /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 md:px-8 lg:grid-cols-2">
            <article className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm md:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white"><Smartphone size={23} /></span>
              <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-950">Your school’s own app on iOS and Android</h2>
              <p className="mt-4 leading-7 text-slate-600">
                Parents download an app with your school’s name and logo, not ours. They see attendance, homework, fees, bus location, circulars and report cards. Teachers mark attendance and enter marks from their phones. Branded apps are included in every plan.
              </p>
            </article>
            <article className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm md:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white"><BrainCircuit size={23} /></span>
              <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-950">AI that saves teachers time</h2>
              <p className="mt-4 leading-7 text-slate-600">
                EduBridge AI drafts lesson plans, question papers, worksheets and assessments from your syllabus. Teachers review and edit everything before it’s published. For leadership, it flags students whose attendance or marks are slipping.
              </p>
            </article>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="max-w-3xl">
              <span className="brand-kicker">For Indian boards</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Built for CBSE and Indian schools</h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {[
                <>Report card designer for CBSE formats, plus your own custom layouts</>,
                <>Free <Link href="/cbse-analyzer" className="text-orange-700 underline underline-offset-4">CBSE Result Analyzer</Link> for Class 10 and 12 results</>,
                <>Fees in ₹ with online payment gateway integration</>,
                <>WhatsApp Business integration, the channel parents actually read</>,
              ].map((item, index) => (
                <div key={index} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-orange-500" size={20} />
                  <p className="font-bold leading-6 text-slate-800">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <div className="rounded-[2rem] border border-orange-200 bg-orange-50 p-7 md:p-10">
              <span className="brand-kicker">Pricing</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Simple pricing</h2>
              <p className="mt-5 text-lg leading-8 text-slate-700">
                <strong className="text-slate-950">₹10,000 per month for up to 1,000 students.</strong> Every module and your branded iOS and Android apps are included. No per-module charges.
              </p>
              <p className="mt-3 leading-7 text-slate-600">More than 1,000 students or several campuses? Ask for a quote.</p>
              <Link href="/pricing" className="btn-primary mt-7">See pricing <ArrowRight size={18} /></Link>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="max-w-3xl">
              <span className="brand-kicker">Getting started</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">How switching to EduBridge works</h2>
            </div>
            <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
              {steps.map(([name, text], index) => (
                <li key={name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-sm font-black text-white">{index + 1}</span>
                  <h3 className="mt-4 text-lg font-black text-slate-950">{name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-5 md:px-8">
            <div className="text-center"><span className="brand-kicker">FAQ</span><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Frequently asked questions</h2></div>
            <div className="mt-10 space-y-4">
              {faqs.map((item) => (
                <div key={item.q} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-7"><h3 className="text-lg font-black text-slate-950">{item.q}</h3><p className="mt-3 leading-7 text-slate-600">{item.a}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-16 text-white md:py-24">
          <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">Book a free demo</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">See EduBridge with your own school’s workflows. Join 400+ schools already using it.</p>
            <Link href="/contact" className="btn-primary mt-8">Book a free demo <ArrowRight size={18} /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
