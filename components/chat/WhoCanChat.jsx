import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Ban, CheckCircle2, GraduationCap, Landmark, UserRound } from 'lucide-react';
import s from '../../styles/Chat.module.css';

// Mirrors the EduBridge secure chat policy (schoolChatPolicy.service.js).
const rules = {
  student: {
    label: 'Student',
    icon: GraduationCap,
    allow: [['Their own assigned teachers', 'Subject and class teachers of their class'], ['School authorities', 'Principal, admin, coordinator, HR and accounts']],
    block: [['Teachers who don’t teach them', 'Not assigned to the student'], ['Other students', 'No student-to-student chat'], ['Anyone outside the school', 'Only institution users exist in the chat']],
  },
  teacher: {
    label: 'Teacher',
    icon: UserRound,
    allow: [['Their assigned students', 'Only the classes and subjects they teach'], ['Other teachers', 'Colleagues across departments']],
    block: [['Students they don’t teach', 'Not assigned to the teacher'], ['Personal numbers', 'No phone number is ever shown']],
  },
  authority: {
    label: 'Principal & admin',
    icon: Landmark,
    allow: [['All teachers', 'Principal, admin, coordinators, HR and accounts can message teachers'], ['Students who reach out', 'Students can message school authorities']],
    block: [['Outside contacts', 'Chat is limited to institution users']],
  },
};

export default function WhoCanChat() {
  const [role, setRole] = useState('student');
  const r = rules[role];
  return (
    <div className={s.who}>
      <div className={s.whoTabs} role="tablist" aria-label="Choose a role">
        {Object.entries(rules).map(([k, x]) => (
          <button key={k} type="button" role="tab" aria-selected={role === k} className={role === k ? s.whoOn : ''} onClick={() => setRole(k)}>
            <x.icon size={16} /> {x.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={role} className={s.whoGrid} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <div className={s.allow}>
            <p><CheckCircle2 size={15} /> A {r.label.toLowerCase()} can chat with</p>
            {r.allow.map(([a, b]) => <div key={a}><b>{a}</b><small>{b}</small></div>)}
          </div>
          <div className={s.block}>
            <p><Ban size={15} /> Blocked automatically</p>
            {r.block.map(([a, b]) => <div key={a}><b>{a}</b><small>{b}</small></div>)}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
