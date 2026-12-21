import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BookMarked,
  Boxes,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardList,
  Crown,
  FileText,
  FlaskConical,
  History,
  LayoutGrid,
  PackageCheck,
  PackagePlus,
  Receipt,
  School,
  ShieldCheck,
  Tags,
  Trash2,
  Truck,
  UserCheck,
  UserRound,
  Warehouse,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import { BrochurePairCTA } from '../components/brochure/BrochureCTA';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/home/Reveal';
import InventoryBoard from '../components/inventory/InventoryBoard';
import StockLedger from '../components/inventory/StockLedger';
import ReceiverView from '../components/inventory/ReceiverView';
import s from '../styles/Inventory.module.css';

const base = 'https://www.edubridgeerp.in';
const path = '/school-college-inventory-management-software';
const title = 'School & College Inventory Management Software | EduBridge';
const description =
  'Department-wise, class-wise and central store inventory with one super admin. Purchases with bills, issues, returns, transfers, scrap and low-stock reports.';

const heroPoints = [
  'Department-wise, class-wise and general inventory, each with its own in-charge',
  'One super admin sees and controls every location',
  'Purchase, issue, transfer, sale and scrap records, with every bill',
  'Receivers see what they hold and request returns in the app',
];

const branches = [
  { icon: Warehouse, title: 'Central store', text: 'General stock for the whole institution.' },
  { icon: Briefcase, title: 'Departments', text: 'Sports, arts, science and every academic department.' },
  { icon: School, title: 'Classrooms', text: 'Class-wise stock such as furniture, boards and teaching aids.' },
  { icon: FlaskConical, title: 'Labs', text: 'Science, computer and language labs.' },
  { icon: BookMarked, title: 'Library', text: 'Library equipment and supplies.' },
  { icon: Building2, title: 'Offices & others', text: 'Admin office, hostel, transport and more.' },
];

const bills = [
  ['INV-2240', 'Sharma Stationers', '10 Dec', 'Central Store', 7200],
  ['TK-0917', 'TechKart', '08 Dec', 'Computer Lab', 5340],
  ['SP-552', 'Champion Sports', '02 Dec', 'Sports Department', 12850],
  ['LB-1188', 'Scientific Traders', '27 Nov', 'Physics Lab', 18400],
];

const roles = [
  { icon: Crown, who: 'Super admin', points: ['Sees stock in every location in one view', 'Sets up categories, items, codes and locations', 'Assigns in-charges and permissions', 'Moves stock between locations', 'Institution-wide reports'] },
  { icon: UserCheck, who: 'Department & lab in-charges', points: ['Manage only their own location', 'Record purchases with vendor and bill', 'Issue items to staff and track returns', 'Confirm returns', 'Low-stock report for their location'] },
  { icon: School, who: 'Class teachers', points: ['Class-wise inventory for their classroom', 'Know what is in the room and who has it', 'Request items from the central store'] },
  { icon: UserRound, who: 'Staff & receivers', points: ['See every item issued to them', 'Due dates and overdue items', 'Request a return from the app', 'View-only stock where allowed'] },
];

const features = [
  { icon: LayoutGrid, title: 'Department-wise, class-wise, general', text: 'Every store, department, classroom, lab, library and office is its own inventory location.' },
  { icon: Crown, title: 'Super admin control', text: 'One view of stock across all locations, with permissions for every in-charge.' },
  { icon: Tags, title: 'Every small item', text: 'Categories, item codes, units and minimum levels for anything from markers to microscopes.' },
  { icon: PackagePlus, title: 'Purchases with bills', text: 'Record goods received with vendor, bill number, unit price and total.' },
  { icon: Receipt, title: 'Bill register', text: 'Every purchase bill stays on record and can be searched by vendor, bill or date.' },
  { icon: ClipboardList, title: 'Internal and external issues', text: 'Issue items to staff or departments, returnable or consumable, with purpose and due date.' },
  { icon: PackageCheck, title: 'Returns with confirmation', text: 'Receivers request returns; the in-charge confirms and the stock goes back automatically.' },
  { icon: Truck, title: 'Transfers', text: 'Move stock between store, departments and classrooms with a recorded transfer.' },
  { icon: Trash2, title: 'Sale, damage and scrap', text: 'Record sales, damage, loss and scrapped items so stock always matches reality.' },
  { icon: BarChart3, title: 'Stock and low-stock reports', text: 'Item-wise and location-wise stock, top moving items and items below minimum.' },
  { icon: History, title: 'Complete history', text: 'Every transaction is posted with date, user and reference, and cancellations are controlled.' },
  { icon: ShieldCheck, title: 'Opening stock & audits', text: 'Opening balances for the session and audit corrections with reasons.' },
];

const faqs = [
  { q: 'What is school inventory management software?', a: 'It records every item the institution owns or uses, where it is kept, who has it and how it moves. EduBridge does this for the central store, every department, classroom, lab, library and office, with one super admin over all of them.' },
  { q: 'Can each department manage its own inventory?', a: 'Yes. Every department, lab or store is its own location with its own in-charge, who records purchases, issues and returns for that location only.' },
  { q: 'Can we keep class-wise inventory?', a: 'Yes. Classrooms can be inventory locations, so each class has its own list of furniture, boards, teaching aids and other items, alongside department and central store stock.' },
  { q: 'Who can see the inventory of all departments?', a: 'The super admin sees and controls stock across every location and runs institution-wide reports. Other users see only what their role allows.' },
  { q: 'Can we record purchases and bills?', a: 'Yes. Goods received are recorded with vendor name, bill number, reference, unit price and total, so every purchase bill stays on record with the stock it added.' },
  { q: 'Can we record sales, damage and scrap?', a: 'Yes. Sales, damaged, lost and scrapped items are recorded so they leave the stock with a reason, and the history shows exactly what happened.' },
  { q: 'Can we track who has returnable equipment?', a: 'Yes. Items are issued to a staff member or department with a due date where needed. The receiver sees them in their own list, overdue items are marked, and returns are requested and confirmed in the system.' },
  { q: 'What does the receiver see?', a: 'Every item issued to them, with the quantity, location it came from, due date and status: issued, overdue, return requested or returned. They can request a return from the app.' },
  { q: 'What happens when a return is confirmed?', a: 'The in-charge confirms the return, the stock goes back to the location it was issued from, the item leaves the receiver’s list, and both the issue and the return stay in the history.' },
  { q: 'Can inventory be transferred between departments?', a: 'Yes. Stock can be moved between any locations, and every transfer is recorded in the transaction history.' },
  { q: 'Does it show low-stock items?', a: 'Yes. Set a minimum level for each item and the reports show items below it, by item, category or location.' },
  { q: 'Can a wrong entry be cancelled?', a: 'Yes. Transactions can be cancelled with safeguards, for example a purchase cannot be cancelled once its stock has already been issued.' },
  { q: 'Does it include barcodes or asset depreciation?', a: 'No. Barcode scanning and asset depreciation are not standard features. The module focuses on stock, purchases, issues, returns, transfers, scrap and reports.' },
  { q: 'Is inventory included in the price?', a: 'Yes. EduBridge costs ₹10,000 per month for up to 1,000 students with all modules included. Larger schools and groups get a custom quote.' },
];

const related = [
  ['/modules/library', 'Library management'],
  ['/school-task-management-software', 'Task & department management'],
  ['/school-management-software', 'School management software'],
  ['/college-erp', 'College ERP'],
  ['/school-laboratory-inventory-management-software', 'Laboratory inventory'],
  ['/school-fee-management-software', 'Fee management'],
];

export default function InventoryPage() {
  const url = `${base}${path}`;
  const schemas = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${base}/#website` }, about: { '@id': `${url}#software` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN' },
    { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${url}#software`, name: 'EduBridge Inventory Management', applicationCategory: 'BusinessApplication', applicationSubCategory: 'School and college inventory management software', operatingSystem: 'Web, iOS, Android', url, description, provider: { '@id': `${base}/#organization` }, featureList: features.map((f) => f.title) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'Inventory Management Software', item: url }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  return (
    <div className="bg-white text-slate-800">
      <SEOHead
        title={title}
        exactTitle
        description={description}
        path={path}
        keywords={['school inventory management software', 'college inventory management software', 'department wise inventory management system', 'class wise inventory', 'school stock management system', 'school store management software', 'lab inventory management software', 'university inventory management software']}
      />
      {schemas.map((x) => (
        <script key={x['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <Navbar />

      <MotionConfig reducedMotion="user">
        <main>
          <section className={s.hero}>
            <div className={s.heroGrid} aria-hidden="true" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 md:px-8 md:pt-16 lg:grid-cols-[.9fr_1.1fr]">
              <div className="min-w-0">
                <nav aria-label="Breadcrumb" className="mb-5 text-xs font-bold text-slate-500">
                  <Link href="/" className="hover:text-teal-700">Home</Link> <span aria-hidden="true">/</span> <span className="text-slate-700">Inventory Management</span>
                </nav>
                <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-black uppercase tracking-[.16em] text-teal-800"><Boxes size={14} /> Inventory Management</span>
                <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.04em] text-slate-950 md:text-5xl lg:text-[3.3rem]">
                  Inventory management software for schools and colleges, <span className="bg-gradient-to-r from-teal-600 to-orange-500 bg-clip-text text-transparent">every item accounted for</span>.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                  Every department, classroom, lab and store runs its own inventory, while one super admin sees it all. Purchases, bills, issues, returns, transfers, sales and scrap are recorded in one place, down to the smallest item.
                </p>
                <ul className="mt-7 grid gap-2.5">
                  {heroPoints.map((p) => (
                    <li key={p} className="flex items-start gap-2 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-teal-600" /> {p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary hx-btn-glow">Book a free demo <ArrowRight size={18} /></Link>
                  <a href="#ledger" className="hx-btn-light">Try the stock ledger <ArrowRight size={18} /></a>
                </div>
              </div>
              <Reveal delay={0.1} y={40} className="min-w-0"><InventoryBoard /></Reveal>
            </div>
          </section>

          <section className="border-y border-slate-100 bg-slate-50/70 py-16 md:py-20" aria-labelledby="locations-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="mx-auto mb-12 max-w-3xl text-center">
                <span className="brand-kicker">Department-wise · class-wise · general</span>
                <h2 id="locations-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everyone manages their own stock. One super admin sees it all.</h2>
                <p className="mt-5 leading-7 text-slate-600">Each location has its own in-charge and sees only its own stock. The super admin sees every location, moves stock between them and runs one set of reports.</p>
              </Reveal>
              <div className={s.tree}>
                <Reveal className={s.root}>
                  <Crown size={22} />
                  <div><small>Super admin</small><b>Whole institution</b></div>
                </Reveal>
                <div className={s.branches}>
                  {branches.map(({ icon: Icon, title: x, text }, i) => (
                    <Reveal key={x} delay={i * 0.05} className={s.branch}>
                      <span><Icon size={18} /></span>
                      <h3>{x}</h3>
                      <p>{text}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="ledger" className="py-16 md:py-24" aria-labelledby="ledger-title">
            <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 md:px-8 lg:grid-cols-[.8fr_1.2fr]">
              <Reveal className="lg:sticky lg:top-28">
                <span className="brand-kicker">Try it: the stock ledger</span>
                <h2 id="ledger-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Purchase, issue, sale and scrap in one click</h2>
                <p className="mt-5 leading-7 text-slate-600">Press the buttons to post transactions for one item. The balance, running ledger and low-stock warning update instantly, just like in EduBridge.</p>
                <ul className="mt-6 grid gap-3">
                  {['Stock can never go below zero', 'Every entry has a type, quantity, reference and running balance', 'Purchases carry the vendor and bill', 'Cancel a wrong entry, with safeguards'].map((p) => (
                    <li key={p} className="flex items-start gap-2 font-semibold text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-teal-600" /> {p}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1} className="min-w-0"><StockLedger /></Reveal>
            </div>
            <p className="mt-3 text-center text-xs font-semibold text-slate-500">Sample data for illustration.</p>
          </section>

          <section className="border-y border-slate-100 bg-gradient-to-b from-teal-50/60 to-white py-16 md:py-24" aria-labelledby="receiver-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="mb-10 max-w-3xl">
                <span className="brand-kicker">Receiver accountability</span>
                <h2 id="receiver-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everyone knows what they hold, and returns are confirmed</h2>
                <p className="mt-5 leading-7 text-slate-600">Staff see every item issued to them with due dates and overdue warnings. They request a return from the app, the in-charge confirms it, and the stock goes back automatically. Try it below.</p>
              </Reveal>
              <ReceiverView />
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="bills-title">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
              <Reveal>
                <span className="brand-kicker">Bills and purchases</span>
                <h2 id="bills-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Every bill on record, linked to the stock it added</h2>
                <p className="mt-5 leading-7 text-slate-600">Record each purchase with vendor, bill number, reference, unit price and total. The bill stays with the stock it added, so audits and payments are easy to check.</p>
              </Reveal>
              <Reveal delay={0.1} className="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <p className="flex items-center gap-2 font-black text-slate-950"><FileText size={16} className="text-teal-700" /> Bill register</p>
                  <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-teal-800">Sample data</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <thead><tr className="bg-slate-50 text-[11px] font-black uppercase tracking-wider text-slate-500"><th className="px-5 py-2.5">Bill no.</th><th className="px-3 py-2.5">Vendor</th><th className="px-3 py-2.5">Date</th><th className="px-3 py-2.5">Location</th><th className="px-5 py-2.5 text-right">Amount</th></tr></thead>
                    <tbody>
                      {bills.map(([no, v, d, l, a]) => (
                        <tr key={no} className="border-t border-slate-100"><td className="px-5 py-3 font-black text-slate-950">{no}</td><td className="px-3 py-3 font-semibold text-slate-700">{v}</td><td className="px-3 py-3 text-slate-600">{d}</td><td className="px-3 py-3 text-slate-600">{l}</td><td className="px-5 py-3 text-right font-black text-slate-950">₹{a.toLocaleString('en-IN')}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="roles-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">Who does what</span>
                <h2 id="roles-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">The right access for every role</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {roles.map(({ icon: Icon, who, points }, i) => (
                  <Reveal key={who} delay={i * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-700"><Icon size={20} /></span>
                    <h3 className="mt-4 text-lg font-black text-slate-950">{who}</h3>
                    <ul className="mt-3 space-y-2">
                      {points.map((p) => <li key={p} className="flex items-start gap-2 text-sm leading-6 text-slate-600"><CheckCircle2 size={16} className="mt-1 shrink-0 text-teal-600" /> {p}</li>)}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24" aria-labelledby="features-title">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Reveal className="max-w-3xl">
                <span className="brand-kicker">All features</span>
                <h2 id="features-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Everything in EduBridge Inventory</h2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.map(({ icon: Icon, title: x, text }, i) => (
                  <Reveal key={x} delay={(i % 3) * 0.06} className="h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700"><Icon size={20} /></span>
                    <h3 className="mt-4 font-black text-slate-950">{x}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="mx-auto max-w-4xl px-5 md:px-8">
              <Reveal className="text-center">
                <span className="brand-kicker">FAQ</span>
                <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">School inventory management software: FAQs</h2>
              </Reveal>
              <div className="mt-10 space-y-3">
                {faqs.map((f, i) => (
                  <details key={f.q} className="home-faq group" open={i === 0}>
                    <summary>
                      <h3>{f.q}</h3>
                      <ArrowRight size={18} className="shrink-0 text-orange-500 transition group-open:rotate-90" />
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
              <nav aria-label="Related pages" className="mt-12 rounded-3xl border border-slate-200 bg-white p-6">
                <h2 className="font-black text-slate-950">Related</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {related.map(([href, label]) => (
                    <li key={href}><Link href={href} className="inline-flex items-center gap-1.5 font-bold text-orange-700 hover:underline">{label} <ArrowRight size={14} /></Link></li>
                  ))}
                </ul>
              </nav>
            </div>
          </section>

          <BrochurePairCTA location="module_page" className="py-12" />
          <FinalCTA />
        </main>
      </MotionConfig>
      <Footer />
    </div>
  );
}
