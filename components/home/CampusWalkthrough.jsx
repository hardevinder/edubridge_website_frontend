import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowLeft, Check, GraduationCap, LayoutDashboard, Receipt, Smartphone, Sparkles } from 'lucide-react';
import styles from './CampusWalkthrough.module.css';

const journeys = [
  {
    role: 'Principal', icon: LayoutDashboard, href: '/roles/principal', intro: 'Start with the big picture. Follow through on the details.',
    steps: [
      { time: '8:30 AM', title: 'Your campus, at a glance.', text: 'Bring attendance, academic progress and pending work into your morning review.', label: 'Morning overview', rows: [['Student attendance', 'Review by class'], ['Academic progress', 'Check syllabus coverage'], ['Pending approvals', 'Open your action inbox']], outcome: 'Know where your attention is needed.', link: '/modules/institution-command-center' },
      { time: '11:00 AM', title: 'Turn an insight into a conversation.', text: 'Explore department progress and teacher workflows before planning your next follow-up.', label: 'Academic review', rows: [['Lesson plans', 'Review preparation'], ['Department tasks', 'Check progress'], ['Teacher performance', 'Explore insights']], outcome: 'Give every follow-up the right context.', link: '/roles/hod' },
      { time: '3:00 PM', title: 'Keep the next step moving.', text: 'Review requests and coordinate actions from a focused leadership workspace.', label: 'Actions & approvals', rows: [['Staff requests', 'Review details'], ['Academic plans', 'Add feedback'], ['Campus actions', 'Track follow-through']], outcome: 'Keep decisions connected to daily work.', link: '/modules/action-inbox' },
    ],
  },
  {
    role: 'Teacher', icon: GraduationCap, href: '/roles/teacher', intro: 'From the first lesson to the last update, keep your day connected.',
    steps: [
      { time: '8:00 AM', title: 'Walk into class prepared.', text: 'See your timetable and bring your lesson plan into the same daily workflow.', label: 'Classroom preparation', rows: [['Today’s timetable', 'Know your classes'], ['Lesson plan', 'Review learning objectives'], ['Learning resources', 'Prepare class materials']], outcome: 'Spend less time switching between tools.', link: '/modules/lesson-plans' },
      { time: '10:00 AM', title: 'Make classroom work visible.', text: 'Record attendance and keep students informed through the digital diary.', label: 'During the school day', rows: [['Attendance', 'Mark your class'], ['Classwork', 'Share the day’s learning'], ['Homework', 'Set the next activity']], outcome: 'Keep classroom updates in one place.', link: '/modules/digital-diary' },
      { time: '2:30 PM', title: 'Plan the next learning moment.', text: 'Use AI assistance to draft assessment questions, then review them with your teaching judgment.', label: 'Assessment preparation', rows: [['Topic', 'Choose learning objectives'], ['AI-assisted draft', 'Review suggested questions'], ['Teacher review', 'Edit before publishing']], outcome: 'Stay in control of what students receive.', link: '/ai-assessment-evaluation-school' },
    ],
  },
  {
    role: 'Accounts', icon: Receipt, href: '/school-fee-management-software', intro: 'Follow the fee journey from a clear structure to a useful report.',
    steps: [
      { time: '9:00 AM', title: 'Bring clarity to fee setup.', text: 'Manage fee structures, concessions and dues in a connected finance workflow.', label: 'Fee workspace', rows: [['Fee structure', 'Review applicable charges'], ['Concessions', 'Check student allocations'], ['Outstanding dues', 'See pending balances']], outcome: 'Work from a consistent student fee record.', link: '/modules/fee-management' },
      { time: '12:00 PM', title: 'Connect payments and receipts.', text: 'Give families online payment access and keep collection records available to your team.', label: 'Payment journey', rows: [['Online payments', 'Parent payment access'], ['Collections', 'Review transactions'], ['Receipts', 'Access payment records']], outcome: 'Make payment follow-up easier for everyone.', link: '/modules/online-fee-payments' },
      { time: '4:00 PM', title: 'Close the day with visibility.', text: 'Review collections and outstanding balances with reports for your institution.', label: 'Collection review', rows: [['Collections report', 'Review receipts'], ['Dues report', 'Identify follow-ups'], ['Management view', 'Share financial visibility']], outcome: 'Turn collection records into clear next steps.', link: '/modules/fee-reports' },
    ],
  },
  {
    role: 'Parent', icon: Smartphone, href: '/parent-app-for-schools', intro: 'A closer connection to the school day, wherever you are.',
    steps: [
      { time: '7:30 AM', title: 'Start with a clearer commute.', text: 'Follow school transport through the connected parent experience.', label: 'School transport', rows: [['Bus route', 'View assigned transport'], ['Live tracking', 'Follow the bus location'], ['Pickup & drop', 'See transport attendance']], outcome: 'Stay informed about the school journey.', link: '/modules/live-bus-tracking' },
      { time: '1:00 PM', title: 'Stay close to classroom life.', text: 'Find attendance, diary updates and school notices in your institution’s app.', label: 'Your child’s day', rows: [['Attendance', 'Check daily status'], ['Digital diary', 'Read class updates'], ['Circulars', 'See school announcements']], outcome: 'Catch up without chasing separate messages.', link: '/branded-mobile-apps-for-schools-colleges' },
      { time: '6:00 PM', title: 'Make tomorrow a little easier.', text: 'Review homework and fee information when it suits your family.', label: 'Evening check-in', rows: [['Homework', 'Review upcoming work'], ['Fee information', 'Check payment details'], ['School communication', 'Stay up to date']], outcome: 'Keep everyday school information within reach.', link: '/parent-app-for-schools' },
    ],
  },
];

export default function CampusWalkthrough() {
  const [role, setRole] = useState(0);
  const [step, setStep] = useState(0);
  const reduceMotion = useReducedMotion();
  const journey = journeys[role];
  const scene = journey.steps[step];
  const Icon = journey.icon;

  return (
    <section id="campus-walkthrough" className={styles.section} aria-labelledby="walkthrough-title">
      <div className={styles.glow} aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className={styles.heading}>
          <div>
            <span className="brand-kicker brand-kicker-dark"><Sparkles size={14} /> Explore a school day</span>
            <h2 id="walkthrough-title">One campus.<br /><span>So many connected moments.</span></h2>
          </div>
          <p>Take a look around. Choose your role, then follow three everyday moments to see where EduBridge fits.</p>
        </div>

        <div className={styles.roles} aria-label="Choose a role">
          {journeys.map(({ role: name, icon: RoleIcon }, i) => (
            <button key={name} type="button" aria-pressed={role === i} onClick={() => { setRole(i); setStep(0); }}>
              <RoleIcon size={18} />{name}<ArrowRight size={15} className={styles.roleArrow} />
            </button>
          ))}
        </div>

        <div className={styles.workspace}>
          <div className={styles.story}>
            <p className={styles.eyebrow}>{journey.role} walkthrough</p>
            <p className={styles.intro}>{journey.intro}</p>
            <div className={styles.timeline} aria-label="Choose a moment">
              {journey.steps.map((item, i) => (
                <button key={item.time} type="button" aria-pressed={step === i} aria-controls="campus-scene" onClick={() => setStep(i)}>
                  <span className={styles.number}>{i + 1}</span>
                  <span><small>{item.time}</small><strong>{item.label}</strong></span>
                  {step === i && <ArrowRight size={17} />}
                </button>
              ))}
            </div>
            <Link href={journey.href} className={styles.roleLink}>Explore {journey.role.toLowerCase()} features <ArrowRight size={16} /></Link>
          </div>

          <div id="campus-scene" className={styles.preview} aria-live="polite" aria-atomic="true">
            <div className={styles.previewBar}><span><Icon size={16} /> EduBridge / {journey.role}</span><small>Illustrative walkthrough</small></div>
            <motion.div key={`${role}-${step}`} initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className={styles.scene}>
              <span className={styles.time}>{scene.time} · Moment {step + 1} of 3</span>
              <h3>{scene.title}</h3>
              <p className={styles.description}>{scene.text}</p>
              <div className={styles.cards}>
                {scene.rows.map(([label, detail]) => <div key={label}><span className={styles.check}><Check size={16} /></span><div><strong>{label}</strong><p>{detail}</p></div></div>)}
              </div>
              <p className={styles.outcome}><Sparkles size={17} />{scene.outcome}</p>
              <Link href={scene.link} className={styles.detailLink}>Explore this feature <ArrowRight size={16} /></Link>
            </motion.div>
            <div className={styles.controls}>
              <button type="button" onClick={() => setStep(step - 1)} disabled={step === 0} aria-label="Previous moment"><ArrowLeft size={18} /></button>
              <span>{step + 1} / 3 moments</span>
              <button type="button" onClick={() => { if (step < 2) setStep(step + 1); else { setRole((role + 1) % journeys.length); setStep(0); } }}>
                {step < 2 ? 'Next moment' : 'Try another role'}<ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
        <p className={styles.footer}>Your team’s day could look like this. <Link href="/contact">Let’s walk through it together <ArrowRight size={14} /></Link></p>
      </div>
    </section>
  );
}
