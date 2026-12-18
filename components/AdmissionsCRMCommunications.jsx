import Link from 'next/link';
import { ArrowRight, Mail, MessageCircle, ListChecks } from 'lucide-react';

const channels = [
  { Icon: Mail, title: 'Email campaign preparation', status: 'Bulk sending simulated', text: 'Prepare programme-specific updates, counselling invitations and application reminders.', points: ['Segment recipients by programme, stage or source.', 'Create reusable templates, review drafts and preview recipients.', 'Individual email requires configured SMTP. Confirm live bulk delivery readiness for your deployment.'] },
  { Icon: MessageCircle, title: 'WhatsApp admission campaigns', status: 'Integration-dependent', text: 'Plan relevant messages for prospective students and families who have opted in.', points: ['Prepare admission reminders and event invitations.', 'Review recipients, consent and message templates before launch.', 'Live messaging requires a configured WhatsApp Business provider and applicable approved templates.'], link: ['/whatsapp-admission-marketing', 'Explore WhatsApp admission marketing'] },
  { Icon: ListChecks, title: 'Communication history & follow-ups', status: 'Recorded activity', text: 'Keep the next conversation connected to each enquiry’s progress.', points: ['Review contact notes, priorities and next follow-up dates.', 'Keep available individual email and call activity with the enquiry.', 'WhatsApp history depends on the deployed integration; recordings require enabled telephony and authorised access.'] },
];

export default function AdmissionsCRMCommunications() {
  return <section id="communications" aria-labelledby="crm-communications-title" className="scroll-mt-24 bg-slate-50 py-16 md:py-20">
    <div className="mx-auto max-w-7xl px-5 md:px-8">
      <p className="text-xs font-bold uppercase tracking-widest text-violet-700">Admission communication & campaigns</p>
      <h2 id="crm-communications-title" className="mt-4 max-w-3xl text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Plan the message. Keep the follow-up in view.</h2>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Prepare relevant outreach for each admission stage, with clear delivery requirements and a next action for the team.</p>
      <div className="mt-9 grid gap-5 lg:grid-cols-3">
        {channels.map(({ Icon, title, status, text, points, link }) => <article key={title} className="rounded-3xl border border-slate-200 bg-white p-6 md:p-7">
          <div className="flex flex-wrap items-center gap-3"><span className="rounded-xl bg-violet-50 p-3 text-violet-700"><Icon size={23} aria-hidden="true" /></span><span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">{status}</span></div>
          <h3 className="mt-5 text-xl font-bold text-slate-950">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-6 text-slate-600">{points.map(point => <li key={point}>{point}</li>)}</ul>
          {link && <Link href={link[0]} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 underline underline-offset-4">{link[1]} <ArrowRight size={16} aria-hidden="true" /></Link>}
        </article>)}
      </div>
      <div className="mt-8 rounded-3xl bg-slate-950 p-6 text-white md:p-9">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-300">Planned advertising integrations</p>
        <h3 className="mt-3 text-2xl font-bold">From campaign source to admission outcome.</h3>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">Recorded source attribution, expenses and confirmed admissions support cost and conversion comparisons today. The brochure describes these advertising connections as planned, subject to platform support and tested deployment.</p>
        <dl className="mt-6 grid gap-4 md:grid-cols-3">{[['Meta', 'API and messaging integration planned for Facebook, Instagram and WhatsApp enquiries.'], ['Google', 'Webhook and campaign-tagging connections planned for supported lead forms and website traffic.'], ['ChatGPT-related referrals', 'Campaign-tagged referral attribution planned. No direct ChatGPT lead-form integration is claimed.']].map(([title, text]) => <div key={title} className="rounded-2xl border border-white/15 bg-white/5 p-5"><dt className="font-bold">{title}</dt><dd className="mt-3 text-sm leading-6 text-slate-300">{text}</dd></div>)}</dl>
        <div className="mt-7 flex flex-col gap-5 border-t border-white/15 pt-6 md:flex-row md:items-center md:justify-between"><p className="max-w-2xl text-sm leading-6 text-slate-300">AI website chatbot enquiries currently stay in the chatbot dashboard and can be exported. Automatic CRM sync is in development.</p><Link href="/contact" className="inline-flex shrink-0 items-center gap-2 font-bold text-violet-200 underline underline-offset-4">Discuss your campaign setup <ArrowRight size={17} aria-hidden="true" /></Link></div>
      </div>
    </div>
  </section>;
}
