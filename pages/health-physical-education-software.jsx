import Link from 'next/link';
import { ArrowRight, Activity, CheckCircle2, ClipboardList, FileHeart, HeartPulse, LineChart, ShieldCheck, Trophy, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import SEOHead from '../components/SEOHead';

const base = 'https://www.edubridgeerp.in';
const path = '/health-physical-education-software';
const url = `${base}${path}`;
const title = 'Student Health Records & Physical Education Software for Schools | EduBridge';
const description = 'Keep student health records, measurements, screenings, growth trends and health cards, plus sports and PE activities and participation, in one school ERP. Book a demo.';

const health = [
  { icon: FileHeart, title: 'Student health profile', text: 'One health record for every student, kept with the rest of their school record.' },
  { icon: HeartPulse, title: 'Measurements and screenings', text: 'Record measurements such as height and weight, and health screenings, at every check-up.' },
  { icon: LineChart, title: 'Growth trends', text: 'A growth dashboard shows how each student’s measurements change over time.' },
  { icon: ShieldCheck, title: 'Verification', text: 'Health records go through a verification step before they are final.' },
  { icon: ClipboardList, title: 'Health cards', text: 'Generate a student health card as a PDF, and let parents see it in the app.' },
];

const pe = [
  { icon: Activity, title: 'HPE dashboard', text: 'One view of all physical education and sports activities.' },
  { icon: Trophy, title: 'Sports and PE activities', text: 'Create sports, games, fitness and other PE activities.' },
  { icon: Users, title: 'Activity rosters', text: 'Build the student roster for each activity.' },
  { icon: CheckCircle2, title: 'Participation records', text: 'Record which students took part in each activity, for review and reports.' },
  { icon: ShieldCheck, title: 'Role-based access', text: 'PE teachers and sports coordinators manage only the records they are responsible for.' },
];

const audiences = [
  ['School nurse and health staff', 'Record check-ups, screenings and measurements, and verify health records.'],
  ['PE teachers and sports coordinators', 'Run activities, build rosters and record participation without paper registers.'],
  ['Principals', 'See student health and sports participation across the school.'],
  ['Parents', 'See their child’s health card in the parent app.'],
];

const faqs = [
  { q: 'What is health and physical education (HPE) software?', a: 'Software that keeps students’ health records and physical education activities in one place: health profiles, measurements, screenings and growth trends, plus sports activities, rosters and participation.' },
  { q: 'Which student health records can we keep?', a: 'A health profile for each student, measurements such as height and weight, health screenings, growth trends over time and a verified student health card.' },
  { q: 'Can parents see their child’s health record?', a: 'Yes. Parents can see their child’s health card in the parent app, and the school can also generate it as a PDF.' },
  { q: 'Can PE teachers record sports participation?', a: 'Yes. PE teachers create activities, build the roster for each one and record which students took part.' },
  { q: 'Who can see student health records?', a: 'Access is role-based. Health staff, PE teachers, principals and parents see only what their role allows.' },
  { q: 'Is it connected to the rest of the school ERP?', a: 'Yes. Health and PE records sit with each student’s academic, attendance and fee records in EduBridge.' },
  { q: 'Does it time races or score fitness tests automatically?', a: 'No. Automatic race timing and fitness-test scoring are not part of the current module. Ask us in a demo about what is planned.' },
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'EduBridge Student Health & Physical Education',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web, Android, iOS',
      url,
      description,
      provider: { '@id': `${base}/#organization` },
      featureList: [...health, ...pe].map((f) => f.title),
    },
    { '@type': 'FAQPage', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
      { '@type': 'ListItem', position: 2, name: 'Student Health & Physical Education', item: url },
    ] },
  ],
};

const Card = ({ icon: Icon, title: t, text }) => (
  <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
    <Icon className="text-orange-500" size={30} />
    <h3 className="mt-5 text-xl font-black text-slate-950">{t}</h3>
    <p className="mt-3 leading-7 text-slate-600">{text}</p>
  </article>
);

export default function HPEPage() {
  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        description={description}
        path={path}
        exactTitle
        keywords={['student health records software', 'school health record management system', 'health and physical education software', 'HPE software for schools', 'school sports management software', 'student growth tracking', 'student health card']}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-slate-950 py-20 text-white md:py-28"><div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
            <span className="brand-kicker brand-kicker-dark">Student Health · Physical Education · Sports</span>
            <div className="mt-7 max-w-4xl">
              <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">Health &amp; Physical Education Software: <span className="gradient-text">Student Health Records and Sports</span></h1>
              <p className="mt-6 text-lg leading-8 text-slate-300">Keep every student’s health record, measurements, screenings and growth trends, and run sports and PE activities with rosters and participation records, all in the same school ERP. Parents see their child’s health card in the app.</p>
              <div className="mt-9 flex flex-wrap gap-3"><Link href="/contact" className="btn-primary">Book a free demo <ArrowRight size={18} /></Link><Link href="/school-management-software" className="btn-secondary-dark">Explore the full ERP</Link></div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24"><div className="mx-auto max-w-7xl px-5 md:px-8">
          <span className="brand-kicker">Student health records</span>
          <h2 className="mt-4 max-w-3xl text-3xl font-black text-slate-950 md:text-4xl">Every student’s health record, growth and health card in one place.</h2>
          <p className="mt-5 max-w-3xl leading-7 text-slate-600">Replace paper health registers. Health staff record check-ups and screenings, the system tracks growth over time, and parents see a verified health card.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{health.map((f) => <Card key={f.title} {...f} />)}</div>
        </div></section>

        <section className="bg-slate-50 py-16 md:py-24"><div className="mx-auto max-w-7xl px-5 md:px-8">
          <span className="brand-kicker">Physical education and sports</span>
          <h2 className="mt-4 max-w-3xl text-3xl font-black text-slate-950 md:text-4xl">Sports and PE activities, rosters and participation without paper registers.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{pe.map((f) => <Card key={f.title} {...f} />)}</div>
        </div></section>

        <section className="py-16 md:py-24"><div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="text-3xl font-black text-slate-950 md:text-4xl">Who uses it</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{audiences.map(([t, text]) => <article key={t} className="rounded-3xl border border-slate-200 p-6"><h3 className="text-lg font-black text-slate-950">{t}</h3><p className="mt-3 leading-7 text-slate-600">{text}</p></article>)}</div>
        </div></section>

        <section className="bg-slate-50 py-16 md:py-24"><div className="mx-auto max-w-4xl px-5 md:px-8">
          <h2 className="text-3xl font-black text-slate-950 md:text-4xl">Frequently asked questions</h2>
          <div className="mt-8 space-y-4">{faqs.map(({ q, a }) => <details key={q} className="rounded-2xl border border-slate-200 bg-white p-5"><summary className="cursor-pointer font-bold text-slate-950">{q}</summary><p className="mt-4 leading-7 text-slate-600">{a}</p></details>)}</div>
          <p className="mt-8 text-sm text-slate-600">Also explore <Link className="font-bold text-orange-600 underline" href="/modules/student-360">Student 360°</Link>, <Link className="font-bold text-orange-600 underline" href="/school-hr-payroll-software">HR &amp; payroll</Link> and <Link className="font-bold text-orange-600 underline" href="/school-management-software">school management software</Link>.</p>
        </div></section>
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
