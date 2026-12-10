import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { BrainCircuit, CheckCircle2, UserCheck } from 'lucide-react';

const prompt = 'Create a lesson plan for Class 8 Science: Photosynthesis (40 min)';
const steps = [
  ['Learning objectives', '3 outcomes aligned to the chapter'],
  ['Warm-up', '5-minute leaf observation activity'],
  ['Core explanation', 'Chlorophyll, sunlight and CO₂ → glucose'],
  ['Classwork', '6 questions across mixed difficulty'],
  ['Assessment', 'Exit ticket + homework worksheet'],
];

// Illustrative, looping "AI drafting a lesson plan" sequence. Pauses when off-screen.
export default function AIWorkflowDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-15% 0px' });
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(prompt.length);
  const [shown, setShown] = useState(steps.length);

  useEffect(() => {
    if (reduce || !inView) return undefined;
    let cancelled = false;
    const timers = [];
    const wait = (ms) => new Promise((r) => timers.push(setTimeout(r, ms)));

    (async function run() {
      while (!cancelled) {
        setShown(0);
        for (let i = 0; i <= prompt.length && !cancelled; i += 1) {
          setTyped(i);
          await wait(26);
        }
        await wait(450);
        for (let s = 1; s <= steps.length && !cancelled; s += 1) {
          setShown(s);
          await wait(650);
        }
        await wait(3200);
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [inView, reduce]);

  const typing = typed < prompt.length;
  const thinking = !typing && shown === 0;

  return (
    <div ref={ref} className="ai-demo" aria-label="Illustrative example of AI drafting a lesson plan">
      <div className="ai-demo-head">
        <span className="ai-demo-logo"><BrainCircuit size={16} /></span>
        <b>EduBridge AI Assistant</b>
        <small>Illustrative example</small>
      </div>

      <div className="ai-demo-prompt">
        <span>Teacher</span>
        <p>
          {prompt.slice(0, typed)}
          {typing && <i className="ai-caret" />}
        </p>
      </div>

      <div className="ai-demo-output">
        {thinking && (
          <div className="ai-thinking"><i /><i /><i /> Drafting plan</div>
        )}
        <ul>
          {steps.map(([title, desc], i) => (
            <li key={title} className={i < shown ? 'is-in' : ''}>
              <CheckCircle2 size={15} />
              <span><b>{title}</b> · {desc}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={`ai-demo-foot ${shown === steps.length ? 'is-in' : ''}`}>
        <UserCheck size={15} /> Teacher reviews and edits before publishing
      </div>
    </div>
  );
}
