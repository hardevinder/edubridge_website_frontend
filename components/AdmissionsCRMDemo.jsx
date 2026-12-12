export const crmDemoUrl = 'https://www.youtube.com/watch?v=fL4VYH0pvrA';

const chapters = [
  [36, '0:36', 'Director Command Centre', 'Review admission performance, course-wise analytics and counsellor productivity in one management dashboard.'],
  [55, '0:55', 'AI Admission Advisor', 'Identify overdue student follow-ups and explore recommended actions to support admission conversions.'],
  [73, '1:13', 'Automated management briefings', 'Keep leadership informed with daily email briefings covering revenue projections and marketing insights.'],
  [88, '1:28', 'Student enquiries and counsellor assignment', 'Centralize student enquiries and distribute leads using workload-based counsellor assignment.'],
  [114, '1:54', 'Admission targets and revenue projections', 'Set course-wise admission targets and monitor progress alongside projected revenue.'],
  [134, '2:14', 'Field operations and school visits', 'Plan daily field activities, track school visits and manage institutional relationships.'],
  [193, '3:13', 'Marketing analytics and ROI', 'Compare marketing channel performance and use cost and conversion insights to guide budget allocation.'],
  [223, '3:43', 'Cloud telephony and QR registration', 'See the demonstrated calling and call-recording workflow, alongside QR-based student registration for events and visits.'],
];

export function AdmissionsCRMPlayer() {
  return <div id="crm-demo" className="scroll-mt-24 overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl">
    <div className="aspect-video">
      <iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/fL4VYH0pvrA" loading="lazy" title="EduBridge Admissions CRM product demo: AI advisor, counsellors, marketing analytics and QR registration" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
    </div>
    <div className="p-5 text-white"><p className="font-bold">Watch EduBridge Admissions CRM in action</p><p className="mt-2 text-sm leading-6 text-slate-300">A guided product demo from first enquiry to enrollment.</p><a href={crmDemoUrl} className="mt-3 inline-block text-sm font-semibold text-orange-300 underline underline-offset-4">Watch on YouTube</a></div>
  </div>;
}

export default function AdmissionsCRMDemo({ showPlayer = false }) {
  return <section aria-labelledby="crm-demo-heading" className="py-14 md:py-20">
    <div className="mx-auto max-w-7xl px-5 md:px-8">
      <span className="brand-kicker">Admissions CRM product demonstration</span>
      <h2 id="crm-demo-heading" className="mt-4 max-w-4xl text-3xl font-black text-slate-950 md:text-4xl">Explore AI-powered student enrollment management.</h2>
      <p className="mt-5 max-w-3xl leading-7 text-slate-600">See how EduBridge Admissions CRM connects student enquiries, counsellor follow-ups, field outreach and marketing intelligence for colleges and universities. Choose a chapter to watch that workflow on YouTube.</p>
      {showPlayer && <div className="mt-8 max-w-4xl"><AdmissionsCRMPlayer /></div>}
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {chapters.map(([seconds, time, title, description]) => <article key={seconds} className="rounded-2xl border border-slate-200 p-5">
          <a href={`${crmDemoUrl}&t=${seconds}s`} className="font-bold text-orange-700 underline underline-offset-4" aria-label={`Watch ${title} at ${time} on YouTube`}>{time} · Watch chapter</a>
          <h3 className="mt-3 text-lg font-bold text-slate-950">{title}</h3><p className="mt-3 leading-7 text-slate-600">{description}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
