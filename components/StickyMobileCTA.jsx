import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { CalendarCheck, Phone } from 'lucide-react';
import { openDemo, track } from '../utils/track';

const PHONE = '+919417873297';
const HIDDEN_ON = ['/contact', '/login', '/dashboard', '/404'];

// Small-screen demo bar. Appears after the visitor scrolls past the hero and
// never blocks content: the body gets matching bottom padding while it shows.
export default function StickyMobileCTA() {
  const { pathname } = useRouter();
  const [show, setShow] = useState(false);
  const hidden = HIDDEN_ON.includes(pathname);

  useEffect(() => {
    if (hidden) return undefined;
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [hidden, pathname]);

  useEffect(() => {
    document.body.classList.toggle('has-sticky-cta', show && !hidden);
    return () => document.body.classList.remove('has-sticky-cta');
  }, [show, hidden]);

  if (hidden) return null;
  return (
    <div className={`sticky-cta ${show ? 'is-on' : ''}`} aria-hidden={!show}>
      <a href={`tel:${PHONE}`} tabIndex={show ? 0 : -1} className="sticky-cta-call" aria-label="Call EduBridge on +91 94178 73297">
        <Phone size={17} /> Call
      </a>
      <button type="button" tabIndex={show ? 0 : -1} className="sticky-cta-demo" onClick={() => { track('cta_click', { cta: 'sticky_mobile_demo' }); openDemo('sticky_mobile'); }}>
        <CalendarCheck size={17} /> Book a free demo
      </button>
    </div>
  );
}
