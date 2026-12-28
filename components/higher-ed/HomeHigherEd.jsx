import dynamic from 'next/dynamic';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, Download } from 'lucide-react';
import HeroDashboards from '../home/HeroDashboards';
import BrochureDownloadButton from '../brochure/BrochureDownloadButton';
import { NaacVideoCard } from './NaacVideo';
import { Heading, Panel, Tabs } from '../school-system/ui';
import { collegeErpBrochure } from '../../data/brochures';
import { openDemo, track } from '../../utils/track';
import h from '../../styles/HigherEd.module.css';

const CollegeDashboardLive = dynamic(() => import('../college/CollegeDashboardLive'), { loading: () => <div className="min-h-[560px] rounded-3xl bg-slate-100" /> });

const audiences = [{ id: 'school', name: 'Schools & K-12 Education' }, { id: 'college', name: 'Colleges & Higher Education' }];

// Hero preview with a school / college choice. The college preview loads when it is chosen.
export function HeroAudience() {
  const [who, setWho] = useState('school');
  const pick = (id) => { setWho(id); track('audience_select', { audience: id }); };
  return (
    <div className="min-w-0">
      <Tabs items={audiences} value={who} onChange={pick} label="Choose your institution" idBase="aud" className={h.switch} itemClass={h.switchTab} onClass={h.switchOn} />
      <Panel id="school" idBase="aud" value={who}>{who === 'school' && <HeroDashboards />}</Panel>
      <Panel id="college" idBase="aud" value={who}>
        {who === 'college' && <><CollegeDashboardLive /><Link href="/college-erp" className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-bold text-orange-700 underline underline-offset-4">Explore College ERP <ArrowRight size={16} aria-hidden="true" /></Link></>}
      </Panel>
    </div>
  );
}

const capabilities = [
  ['IQAC Management', 'Meetings, audits and actions taken', '/iqac-management-software'],
  ['NAAC Record Keeping', 'Evidence by criterion, year and owner', '/naac-record-keeping-software'],
  ['Semester & Credit Management', 'Programs, papers, electives and credits', '/college-erp#academics'],
  ['University Examinations', 'Date sheets, seating, scripts and results', '/college-examination-management-software'],
  ['SGPA & CGPA', 'Your grade scale, with backlogs', '/college-erp#sgpa'],
  ['Training & Placement', 'Drives, rounds, offers and internships', '/college-placement-management-software'],
  ['Department & HOD Management', 'Events, achievements and annual reports', '/roles/hod'],
  ['Hostel Management', 'Rooms, beds, roll call and outings', '/college-hostel-management-software'],
  ['Alumni & Convocation', 'No-dues, degrees and a lasting network', '/college-alumni-management-software'],
  ['AI-Powered College LMS', 'Lesson plans, assignments and assessments', '/college-erp#ai'],
  ['Faculty Performance', 'KPIs, appraisal and workload', '/teacher-performance-appraisal-software'],
  ['Multi-Campus Management', 'Several colleges, one view', '/group-of-colleges-management-software'],
];

const lifecycle = [
  ['Admissions', 'Enquiry to enrolment', '/admission-crm'],
  ['Academic Management', 'Programs, papers and timetables', '/college-erp#academics'],
  ['Teaching and Learning', 'Lectures, attendance and LMS', '/college-lecture-attendance-software'],
  ['Examination and Results', 'SGPA, CGPA and backlogs', '/college-examination-management-software'],
  ['Placement and Progression', 'Internships, drives and offers', '/college-placement-management-software'],
  ['Alumni', 'Convocation and mentoring', '/college-alumni-management-software'],
  ['Institutional Quality Records', 'IQAC activities and NAAC evidence', '/iqac-management-software'],
];

export default function HomeHigherEd() {
  const ask = (source) => { track('cta_click', { cta: `${source}_demo` }); openDemo(source, { product: collegeErpBrochure.product, institutionGroup: collegeErpBrochure.institutionGroup, enquirySource: source }); };
  return (
    <section id="higher-education" className="scroll-mt-20" aria-labelledby="home-he-title">
      <div className="bg-[#f4f6fb] py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading id="home-he-title" title="Built for Modern Colleges. Ready for Higher Education." sub="Manage academics, institutional quality, accreditation documentation, examinations, placements and campus operations through one connected AI-powered platform." />
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/college-erp" className="btn-primary">Explore College ERP <ArrowRight size={18} aria-hidden="true" /></Link>
              <button type="button" onClick={() => ask('home_higher_ed')} className="hx-btn-light gap-2"><CalendarCheck size={18} aria-hidden="true" /> Request a College Demo</button>
              <Link href="/iqac-management-software" className="font-bold text-[#0b1736] underline decoration-orange-500 underline-offset-4">Explore IQAC & NAAC Record Keeping</Link>
              <BrochureDownloadButton brochure={collegeErpBrochure} location="home_higher_ed" className="inline-flex items-center gap-2 font-bold text-[#0b1736] underline decoration-orange-500 underline-offset-4"><Download size={17} aria-hidden="true" /> Download College ERP Brochure</BrochureDownloadButton>
            </div>
          </div>
          <ul className={h.caps}>{capabilities.map(([t, x, u]) => <li key={t}><Link href={u}><b>{t}</b><span>{x}</span></Link></li>)}</ul>
        </div>
        <div className="mx-auto mt-14 max-w-7xl px-5 md:px-8">
          <NaacVideoCard place="home" onDemo={() => ask('home_video')} text="See how a college keeps accreditation records, IQAC meetings and digital evidence in one place, and prepares SSR and AQAR drafts from them." />
        </div>
      </div>
      <div className="bg-[#0b1736] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h3 className="mb-10 text-2xl font-black tracking-tight text-white md:text-4xl">From Admissions to Accreditation</h3>
          <ol className={h.life}>{lifecycle.map(([t, x, u]) => <li key={t}><Link href={u}>{t}</Link><p>{x}</p></li>)}</ol>
        </div>
      </div>
    </section>
  );
}
