import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Database, GraduationCap, Landmark, Send, Sparkles, UserRound, UsersRound } from 'lucide-react';
import s from '../../styles/AiSchool.module.css';

// Sample prompts and answers that show how EduBridge AI works on the school's own data.
const roles = {
  principal: {
    label: 'Principal',
    icon: Landmark,
    prompts: [
      {
        q: 'What needs my attention today?',
        a: ['Staff: 3 teachers on leave; 14 periods need substitutes.', 'Students: Class VII attendance is 81% today.', 'Fees: ₹2.4 lakh pending for the current quarter from 46 students.', 'Academics: 6 lesson plans for next week are not submitted yet.'],
        based: ['Staff attendance', 'Student attendance', 'Fees', 'Lesson plans'],
      },
      {
        q: 'How many students are absent in Class VII today?',
        a: ['Class VII: 21 of 112 students are absent today (81% present).', 'VII-B has the most absences: 9 students.', 'Names are listed in the ERP attendance view, not in the AI summary.'],
        based: ['Student attendance'],
      },
      {
        q: 'What is the current session pending fee position?',
        a: ['Pending for the session: ₹18.6 lakh across 312 students.', 'Highest pending: Class XI (₹3.1 lakh).', 'Collected this month so far: ₹9.8 lakh.'],
        based: ['Fee collection', 'Fee pending'],
      },
    ],
  },
  teacher: {
    label: 'Teacher',
    icon: UserRound,
    prompts: [
      {
        q: 'Create a 30-mark test on Polynomials for Class 10',
        a: ['Drafted 12 questions: 6 MCQ, 4 short answer, 2 long answer.', 'Balanced to 30 marks across easy, medium and hard.', 'Answer key ready. Review and edit before you publish.'],
        based: ['Syllabus topics', 'Blueprint'],
      },
      {
        q: 'Draft a lesson plan for 8-B Science, Chapter 6',
        a: ['Lesson plan drafted: Combustion and Flame.', 'Objectives, activities, a quick check and homework included.', 'Linked to the syllabus breakup. Edit, then submit for review.'],
        based: ['Syllabus breakup', 'Uploaded material'],
      },
    ],
  },
  coordinator: {
    label: 'Coordinator',
    icon: UsersRound,
    prompts: [
      {
        q: 'Evaluate this lesson plan from Ms. Rao',
        a: ['Objectives are clear and match the syllabus topic.', 'Add a hands-on activity for the second period.', 'Assessment: include 2 higher-order questions.', 'Suggested remarks are ready for you to edit and send.'],
        based: ['Lesson plan', 'Syllabus'],
      },
    ],
  },
  student: {
    label: 'Student',
    icon: GraduationCap,
    prompts: [
      {
        q: 'Why did I lose marks in Unit Test 3?',
        a: ['You scored 41 / 50.', 'Q12: method correct, arithmetic slip in step 3 (−1).', 'Q15: equations formed, elimination not completed (−2).', 'Remedial: 10 practice questions on the elimination method.'],
        based: ['Teacher-approved evaluation'],
      },
    ],
  },
};

export default function AiConsole() {
  const reduce = useReducedMotion();
  const [role, setRole] = useState('principal');
  const [active, setActive] = useState(null);
  const [lines, setLines] = useState(0);
  const auto = useRef(true);

  const r = roles[role];
  const p = active != null ? r.prompts[active] : null;

  useEffect(() => {
    if (!p) return undefined;
    setLines(0);
    if (reduce) { setLines(p.a.length); return undefined; }
    let i = 0;
    const t = setInterval(() => { i += 1; setLines(i); if (i >= p.a.length) clearInterval(t); }, 520);
    return () => clearInterval(t);
  }, [p, reduce]);

  // play the first prompt by itself once, shortly after load
  useEffect(() => {
    const t = setTimeout(() => { if (auto.current) setActive(0); }, reduce ? 0 : 2200);
    return () => clearTimeout(t);
  }, [reduce]);

  const pick = (k) => { auto.current = false; setRole(k); setActive(null); };
  const ask = (i) => { auto.current = false; setActive(i); };

  return (
    <div className={s.console}>
      <div className={s.winBar}>
        <span className={s.dots}><i /><i /><i /></span>
        <b>EduBridge AI · works on your school’s data</b>
        <span className={s.sample}>Sample</span>
      </div>
      <div className={s.roleTabs} role="tablist" aria-label="Choose a role">
        {Object.entries(roles).map(([k, x]) => (
          <button key={k} type="button" role="tab" aria-selected={role === k} className={role === k ? s.roleOn : ''} onClick={() => pick(k)}>
            <x.icon size={14} /> {x.label}
          </button>
        ))}
      </div>
      <div className={s.chat}>
        <AnimatePresence mode="wait" initial={false}>
          {p ? (
            <motion.div key={`${role}-${active}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className={s.q}>{p.q}</p>
              <div className={s.a}>
                <span className={s.aiIcon}><Sparkles size={13} /></span>
                <div>
                  {p.a.slice(0, lines).map((x) => (
                    <motion.p key={x} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>{x}</motion.p>
                  ))}
                  {lines < p.a.length && <span className={s.cursor} />}
                  {lines >= p.a.length && (
                    <motion.p className={s.based} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <Database size={11} /> Based on: {p.based.join(' · ')}
                    </motion.p>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.p key={`empty-${role}`} className={s.empty} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Pick a question below to see how the {r.label.toLowerCase()} uses EduBridge AI.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <div className={s.prompts}>
        {r.prompts.map((x, i) => (
          <button key={x.q} type="button" className={active === i ? s.promptOn : ''} onClick={() => ask(i)}>{x.q}</button>
        ))}
      </div>
      <p className={s.inputBar}><span>Ask about attendance, fees, lesson plans, exams…</span><Send size={14} /></p>
    </div>
  );
}
