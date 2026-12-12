import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Clock3, Moon, Send, Sparkles, UserRound } from 'lucide-react';
import s from '../../styles/Chat.module.css';

// Illustrative answers for the upcoming student AI assistant (sample school data).
const qa = [
  { q: 'When is my Maths exam?', a: 'Your half-yearly Mathematics exam is on Tuesday, 15 December, 9:00 AM to 12:00 PM, Room 204. Syllabus: Chapters 1–7.' },
  { q: 'Is school open on 25 December?', a: 'No. 25 December is a holiday (Christmas). Winter break runs from 25 December to 2 January; school reopens on 3 January.' },
  { q: 'What is the Science syllabus for the half-yearly?', a: 'Science half-yearly syllabus: Chemical Reactions, Acids Bases & Salts, Life Processes, Control & Coordination, and Light (Reflection).' },
  { q: 'What is my timetable tomorrow?', a: 'Tomorrow (Saturday): P1 English, P2 Maths, P3 Physics lab, P4 Hindi, P5 Social Science. School closes at 12:30 PM.' },
  { q: 'I need help with a doubt in Q4', a: 'That needs your teacher. I’ve left a message for Ms. Kaur in Secure Chat; she is offline now and will reply when she is back at 8:00 AM.', handoff: true },
];

export default function AiHelper() {
  const [log, setLog] = useState([{ from: 'ai', text: 'Hi Aarav! Your teacher is offline right now. I can help with date sheets, holidays, syllabus, timetable and more, any time.' }]);
  const [thinking, setThinking] = useState(false);
  const box = useRef(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }, [log, thinking]);

  const ask = (item) => {
    if (thinking) return;
    setLog((l) => [...l, { from: 'me', text: item.q }]);
    setThinking(true);
    timer.current = setTimeout(() => {
      setThinking(false);
      setLog((l) => [...l, { from: 'ai', text: item.a, handoff: item.handoff }]);
    }, 1100);
  };

  return (
    <div className={s.ai}>
      <div className={s.phone}>
        <div className={s.notch} />
        <p className={s.phoneTop}>
          <span className={`${s.av} ${s.avAi}`}><Bot size={14} /></span>
          <span><b>School AI assistant</b><small><Moon size={10} /> Ms. Kaur is offline · AI is answering</small></span>
        </p>
        <p className={s.soon}><Sparkles size={10} /> Coming soon · preview</p>
        <div className={s.msgs} ref={box} aria-live="polite">
          <AnimatePresence initial={false}>
            {log.map((m, i) => (
              <motion.div key={i} className={`${s.bubble} ${m.from === 'me' ? s.mine : s.theirs} ${m.from === 'ai' ? s.aiBubble : ''}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                {m.text}
                {m.handoff && <span className={s.handoff}><UserRound size={11} /> Sent to teacher</span>}
              </motion.div>
            ))}
          </AnimatePresence>
          {thinking && <span className={s.typing}>AI is answering<i /><i /><i /></span>}
        </div>
        <p className={s.compose}><span>Ask a question…</span> <Send size={13} /></p>
      </div>

      <div className={s.aiSide}>
        <p className={s.aiHead}><Clock3 size={15} /> Tap a question to try it</p>
        <div className={s.chips}>
          {qa.map((x) => (
            <button key={x.q} type="button" onClick={() => ask(x)} disabled={thinking}>{x.q}</button>
          ))}
        </div>
        <ul className={s.aiPoints}>
          <li><b>24 × 7 answers</b> when the teacher is not available</li>
          <li><b>From school data</b>: date sheet, holidays, syllabus, timetable</li>
          <li><b>Hands over to the teacher</b> for doubts it should not answer</li>
          <li><b>Inside Secure Chat</b>, so no personal numbers are ever needed</li>
        </ul>
        <button type="button" className={s.resetLink} onClick={() => { clearTimeout(timer.current); setThinking(false); setLog((l) => l.slice(0, 1)); }}>Clear chat</button>
      </div>
    </div>
  );
}
