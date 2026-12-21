import { useEffect } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import BrochureCard from '../components/brochure/BrochureCard';
import { trackBrochureOnce } from '../components/brochure/brochureAnalytics';
import { brochureList, schoolErpBrochure as school, collegeErpBrochure as college, SITE_URL } from '../data/brochures';

const path = '/brochures';
const url = `${SITE_URL}${path}`;
const title = 'School & College ERP Brochures (Free PDF) | EduBridge ERP';
const description =
  'Free EduBridge ERP brochures for schools and colleges. Read online or download the School ERP and College ERP PDFs, compare the two and book a demo.';

// Concise comparison, taken from the two brochures. Both products run on the same platform.
const comparison = [
  ['Best suited to', 'K-12 schools and school groups', 'Colleges, polytechnics, professional institutes and college groups'],
  ['Academic structure', 'Classes, sections, subjects and periods', 'Departments › programmes › batches › semesters › papers with credits'],
  ['Attendance', 'Class attendance once a day, plus staff, transport and exam attendance', 'Lecture-wise attendance by subject and paper, plus staff, transport and exam attendance'],
  ['Examinations', 'Terms, assessment components, grade schemes and report cards', 'Credit-based semester exams, SGPA and CGPA, backlog and reappear register, marksheets'],
  ['Fees', 'Class-wise fee structures, concessions, online payments and dues', 'Programme- and semester-wise fee structures, concessions, online payments and dues'],
  ['Communication', 'Parent app, circulars, PTMs and secure student–teacher chat', 'Student and faculty apps, circulars, secure chat and department notices'],
  ['Campus', 'Transport, library, inventory and visitor management', 'Hostel fees and gate passes, transport, library, lab inventory and the placement cell'],
  ['Module directory', `${school.moduleCount} modules in ${school.functionalAreas} functional areas`, `${college.moduleCount} modules in ${college.functionalAreas} functional areas`],
];

export default function BrochuresPage() {
  useEffect(() => {
    for (const b of brochureList) trackBrochureOnce('brochure_section_view', { cta_location: 'brochure_collection' }, 'brochure_collection', b);
  }, []);

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: brochureList.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${SITE_URL}${b.landingPath}`,
          item: {
            '@type': 'DigitalDocument',
            '@id': `${SITE_URL}${b.landingPath}#brochure`,
            name: b.title,
            url: `${SITE_URL}${b.pdf}`,
            encodingFormat: 'application/pdf',
            numberOfPages: b.pages.length,
            isAccessibleForFree: true,
            thumbnailUrl: `${SITE_URL}${b.cover}`,
          },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Brochures', item: url },
      ],
    },
  ];

  const wrap = 'mx-auto max-w-7xl px-5 md:px-8';

  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        image={college.ogImage}
        keywords={['school ERP brochure', 'college ERP brochure', 'education ERP brochure PDF', 'school and college management software brochure']}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />

      <MotionConfig reducedMotion="user">
        <main>
          <section className="relative overflow-hidden bg-[#0b1736] pb-16 pt-10 text-white md:pb-24 md:pt-14">
            <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" style={{ background: 'radial-gradient(55% 50% at 80% 10%, rgba(37,72,150,.6), transparent 70%), radial-gradient(40% 40% at 5% 95%, rgba(245,158,11,.10), transparent 70%)' }} />
            <div className={`relative ${wrap}`}>
              <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold text-slate-400">
                <ol className="flex flex-wrap items-center gap-1.5">
                  <li><Link href="/" className="hover:text-amber-300">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-slate-200">Brochures</li>
                </ol>
              </nav>
              <div className="max-w-3xl">
                <span className="brand-kicker brand-kicker-dark inline-flex items-center gap-2"><FileText size={14} aria-hidden="true" /> Free PDFs · no sign-up</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.06] tracking-[-.035em] md:text-5xl">School and College ERP Software Brochures</h1>
                <p className="mt-6 text-base leading-8 text-slate-300 md:text-lg">
                  EduBridge ERP serves schools and colleges on one platform, with a separate brochure for each. Choose the School ERP brochure if you run a K-12 school, or the College ERP brochure if you run a college or higher education institution. Groups with both can read the two side by side. Each brochure can be read online page by page or downloaded as a PDF.
                </p>
              </div>
              <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
                <BrochureCard brochure={school} location="brochure_collection" headingLevel="h2" eyebrow="For schools · K-12" />
                <BrochureCard brochure={college} location="brochure_collection" headingLevel="h2" eyebrow="For colleges & higher education" />
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="compare-title">
            <div className={wrap}>
              <span className="brand-kicker">School ERP or College ERP?</span>
              <h2 id="compare-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Which brochure fits your institution</h2>
              <p className="mt-4 max-w-3xl leading-7 text-slate-600">Both products share the same EduBridge platform, apps and AI. They differ in how academics, attendance, examinations and fees are organised.</p>
              <div className="mt-8 overflow-x-auto rounded-3xl border border-slate-200">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <caption className="sr-only">Comparison of EduBridge School ERP and College ERP</caption>
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th scope="col" className="w-[22%] px-5 py-4 font-black"><span className="sr-only">Area</span></th>
                      <th scope="col" className="px-5 py-4 font-black text-slate-900">School ERP</th>
                      <th scope="col" className="px-5 py-4 font-black text-slate-900">College ERP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map(([row, s, c]) => (
                      <tr key={row} className="border-t border-slate-100 align-top">
                        <th scope="row" className="px-5 py-4 font-bold text-slate-900">{row}</th>
                        <td className="px-5 py-4 leading-6 text-slate-600">{s}</td>
                        <td className="px-5 py-4 leading-6 text-slate-600">{c}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-10 grid gap-4 md:grid-cols-2">
                {[
                  [school, 'School ERP software', '/school-management-software'],
                  [college, 'College ERP software', '/college-erp'],
                ].map(([b, label, href]) => (
                  <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 p-5">
                    <div>
                      <h3 className="font-black text-slate-950">{label}</h3>
                      <p className="text-sm text-slate-500">Product overview, features and FAQs</p>
                    </div>
                    <Link href={href} className="inline-flex items-center gap-1 text-sm font-bold text-orange-700 hover:underline">Explore {label} <ArrowRight size={14} aria-hidden="true" /></Link>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-sm text-slate-600">
                Have questions before you read? <Link href="/contact" className="font-bold text-orange-700 underline underline-offset-4">Contact our team</Link> or browse <Link href="/modules" className="font-bold text-orange-700 underline underline-offset-4">all modules</Link>.
              </p>
            </div>
          </section>
        </main>
      </MotionConfig>

      <Footer />
    </div>
  );
}
