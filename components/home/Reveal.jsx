import { useEffect, useLayoutEffect, useRef } from 'react';
import { motion, useAnimationControls, useInView, useReducedMotion } from 'framer-motion';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Fades and lifts its content into place the first time it scrolls into view.
// The server HTML is always visible (good for LCP, crawlers and no-JS visitors);
// only elements that start below the fold are hidden after hydration and revealed on scroll.
export default function Reveal({ as = 'div', delay = 0, y = 28, className = '', children, ...rest }) {
  const Comp = motion[as];
  const ref = useRef(null);
  const controls = useAnimationControls();
  const reduce = useReducedMotion();
  const hidden = useRef(false);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });

  // Measure in a layout effect (all reads happen before any writes, so no layout thrash),
  // then hide in a normal effect. Below-fold elements are off-screen, so nothing flashes.
  useIsoLayoutEffect(() => {
    if (reduce || !ref.current) return;
    hidden.current = ref.current.getBoundingClientRect().top > window.innerHeight * 0.92;
  }, []);

  useEffect(() => {
    if (hidden.current && !inView) controls.set({ opacity: 0, y });
  }, []);

  useEffect(() => {
    if (inView && hidden.current) {
      hidden.current = false;
      controls.start({ opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay } });
    }
  }, [inView, controls, delay]);

  return (
    <Comp ref={ref} className={className} animate={controls} {...rest}>
      {children}
    </Comp>
  );
}
