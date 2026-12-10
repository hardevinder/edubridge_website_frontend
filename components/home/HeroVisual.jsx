import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Activity, BrainCircuit, Smartphone, Sparkles } from 'lucide-react';

// Sample insights shown in the floating AI card (illustrative, not customer data).
const insights = [
  { label: 'Attendance dip flagged', meta: 'Class 9-B · 3 days in a row' },
  { label: 'Syllabus 86% complete', meta: 'Science · on track for term exam' },
  { label: 'Exam seating generated', meta: '640 students · 18 rooms' },
  { label: 'Fee reminders queued', meta: 'Sent to parents via app & WhatsApp' },
];

export default function HeroVisual() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });
  const glareX = useTransform(mx, [-0.5, 0.5], ['20%', '80%']);
  const glare = useTransform(glareX, (x) => `radial-gradient(420px circle at ${x} 30%, rgba(255,255,255,.16), transparent 60%)`);

  const [index, setIndex] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    if (reduce) return undefined;
    timer.current = setInterval(() => setIndex((i) => (i + 1) % insights.length), 3200);
    return () => clearInterval(timer.current);
  }, [reduce]);

  const onPointerMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const insight = insights[index];

  return (
    <div className="hx-visual" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div className="hx-orbit" aria-hidden="true"><i /><i /><i /></div>

      <motion.div
        className="hx-shell"
        style={{ rotateX, rotateY }}
        initial={{ y: 40, scale: 0.96 }}
        animate={{ y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hx-shell-inner">
          <div className="hx-browser-bar">
            <div className="hx-dots"><span /><span /><span /></div>
            <div className="hx-browser-label">EduBridge ERP · Management Overview</div>
            <span className="hx-live"><i /> Live overview</span>
          </div>
          <div className="hx-screen">
            <Image
              src="/images/screenshots/Admin.png"
              alt="EduBridge ERP management dashboard"
              width={1024}
              height={1024}
              priority
              sizes="(max-width: 1023px) 100vw, 54vw"
              className="block w-full"
            />
            <span className="hx-scan" aria-hidden="true" />
            <motion.span className="hx-glare" style={{ background: glare }} aria-hidden="true" />
          </div>
          <div className="hx-shell-footer">
            <span><Activity size={14} /> Real-time visibility</span>
            <span>Academics</span><i /><span>Operations</span><i /><span>Engagement</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="hx-chip hx-chip-ai"
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <span className="hx-chip-icon"><BrainCircuit size={18} /></span>
        <span className="hx-chip-body" aria-live="polite">
          <small><Sparkles size={11} /> AI insight · sample</small>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={insight.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="block"
            >
              <b>{insight.label}</b>
              <em>{insight.meta}</em>
            </motion.span>
          </AnimatePresence>
        </span>
      </motion.div>

      <motion.div
        className="hx-chip hx-chip-apps"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <span className="hx-chip-icon"><Smartphone size={18} /></span>
        <span className="hx-chip-body">
          <b>Institution-branded apps</b>
          <em>Your identity on iOS & Android</em>
        </span>
      </motion.div>
    </div>
  );
}
