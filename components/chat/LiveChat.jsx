import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, CheckCheck, FileText, Lock, Paperclip, Search, Send, ShieldCheck } from 'lucide-react';
import s from '../../styles/Chat.module.css';

// One scripted conversation, shown on the student's phone and the teacher's web inbox at the same time.
const script = [
  { from: 'student', text: 'Good evening ma’am, I couldn’t solve Q4 of the trigonometry worksheet.' },
  { from: 'student', file: 'Q4-attempt.jpg' },
  { from: 'teacher', text: 'Hi Aarav! You’ve used sin instead of cos in step 2. Try again with cos 60° = 1/2.' },
  { from: 'student', text: 'Got it, the height is 5 m. Thank you ma’am!' },
  { from: 'teacher', text: 'Perfect 👍 Well done.' },
];

const threads = [
  { name: 'Aarav Sharma', sub: 'Class 10 - A', active: true },
  { name: 'Diya Patel', sub: 'Class 10 - A', unread: 2 },
  { name: 'Mr. Nair', sub: 'Teacher · Maths dept' },
  { name: 'Kabir Singh', sub: 'Class 9 - B', unread: 1 },
];

const STEP_MS = 2300;

function Ticks({ state }) {
  if (state === 'sent') return <Check size={12} className={s.tick} />;
  return <CheckCheck size={12} className={state === 'seen' ? s.tickSeen : s.tick} />;
}

function Bubble({ m, mine, state }) {
  return (
    <motion.div className={`${s.bubble} ${mine ? s.mine : s.theirs}`} initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.25 }}>
      {m.file ? <span className={s.file}><FileText size={14} /> {m.file}</span> : m.text}
      {mine && <span className={s.meta}><Ticks state={state} /></span>}
    </motion.div>
  );
}

export default function LiveChat() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? script.length : 0);
  const [typing, setTyping] = useState(null);
  const webBox = useRef(null);
  const phoneBox = useRef(null);

  useEffect(() => {
    [webBox, phoneBox].forEach((r) => { if (r.current) r.current.scrollTop = r.current.scrollHeight; });
  }, [n, typing]);

  useEffect(() => {
    if (reduce) return undefined;
    if (n >= script.length) {
      const t = setTimeout(() => setN(0), 6000);
      return () => clearTimeout(t);
    }
    const who = script[n].from;
    const t1 = setTimeout(() => setTyping(who), n === 0 ? 1800 : 500);
    const t2 = setTimeout(() => { setTyping(null); setN((x) => x + 1); }, n === 0 ? 3000 : STEP_MS);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [n, reduce]);

  const shown = script.slice(0, n);
  // a message is "seen" once the other side has replied after it, otherwise "delivered"
  const stateOf = (i) => {
    const later = shown.slice(i + 1).some((x) => x.from !== shown[i].from);
    return later || i < shown.length - 1 ? 'seen' : 'delivered';
  };

  return (
    <div className={s.live}>
      <div className={s.inbox}>
        <div className={s.winBar}>
          <span className={s.dots}><i /><i /><i /></span>
          <b>Secure Chat · Ms. Kaur (web)</b>
          <span className={s.sample}>Sample</span>
        </div>
        <div className={s.inboxBody}>
          <aside className={s.threads}>
            <p className={s.search}><Search size={12} /> Search my students</p>
            {threads.map((t) => (
              <div key={t.name} className={`${s.thread} ${t.active ? s.threadOn : ''}`}>
                <span className={s.av}>{t.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}{t.active && <i className={s.online} />}</span>
                <div><b>{t.name}</b><small>{t.sub}</small></div>
                {t.unread && <em>{t.unread}</em>}
              </div>
            ))}
          </aside>
          <div className={s.conv}>
            <p className={s.convHead}><b>Aarav Sharma</b><small><i className={s.onlineDot} /> Online · Class 10 - A</small></p>
            <div className={s.msgs} ref={webBox}>
              <AnimatePresence initial={false}>
                {shown.map((m, i) => <Bubble key={i} m={m} mine={m.from === 'teacher'} state={stateOf(i)} />)}
              </AnimatePresence>
              {typing === 'student' && <span className={s.typing}>Aarav is typing<i /><i /><i /></span>}
            </div>
            <p className={s.compose}><Paperclip size={13} /> <span>Type a message…</span> <Send size={13} /></p>
          </div>
        </div>
      </div>

      <div className={s.phone}>
        <div className={s.notch} />
        <p className={s.phoneTop}><span className={s.av}>SK<i className={s.online} /></span><span><b>Ms. Kaur</b><small>Mathematics · online</small></span></p>
        <p className={s.secure}><Lock size={10} /> Inside the school app · no phone numbers shared</p>
        <div className={s.msgs} ref={phoneBox}>
          <AnimatePresence initial={false}>
            {shown.map((m, i) => <Bubble key={i} m={m} mine={m.from === 'student'} state={stateOf(i)} />)}
          </AnimatePresence>
          {typing === 'teacher' && <span className={s.typing}>Ms. Kaur is typing<i /><i /><i /></span>}
        </div>
        <p className={s.compose}><Paperclip size={13} /> <span>Message</span> <Send size={13} /></p>
      </div>

      <p className={s.liveNote}><ShieldCheck size={14} /> Real time on web and mobile · typing, delivered and seen status · attachments</p>
    </div>
  );
}
