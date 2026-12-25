import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { CalendarCheck, Phone } from 'lucide-react';
import { openDemo, track } from '../utils/track';

const TEL = 'tel:+919417873297';
const WHATSAPP = 'https://wa.me/919417873297?text=' + encodeURIComponent('Hi, I would like to know more about EduBridge ERP.');
const HIDDEN_ON = ['/login', '/dashboard']; // staff screens

function WhatsAppIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

// Contact shortcuts on every public page. Phones and small tablets: a fixed bar with Call, WhatsApp and
// Book Demo. Desktop: a WhatsApp button on the left, well away from the chatbot on the right.
export default function StickyMobileCTA() {
  const { pathname } = useRouter();
  const hidden = HIDDEN_ON.includes(pathname);

  // Reserves the bar's height at the page end and moves the chatbot up (see --cta-h in globals.css).
  useEffect(() => {
    document.documentElement.classList.toggle('has-contact-bar', !hidden);
    return () => document.documentElement.classList.remove('has-contact-bar');
  }, [hidden]);

  if (hidden) return null;
  const demo = <><CalendarCheck size={17} aria-hidden="true" /> Book Demo</>;
  return (
    <>
      <nav className="sticky-cta" aria-label="Contact EduBridge">
        <a href={TEL} className="sticky-cta-call"><Phone size={17} aria-hidden="true" /> Call</a>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="sticky-cta-wa"><WhatsAppIcon size={18} /> WhatsApp</a>
        {pathname === '/_error'
          // The error page has no menu, and the menu holds the demo form.
          ? <Link href="/contact" className="sticky-cta-demo">{demo}</Link>
          : <button type="button" className="sticky-cta-demo" onClick={() => { track('cta_click', { cta: 'sticky_mobile_demo' }); openDemo('sticky_mobile'); }}>{demo}</button>}
      </nav>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Chat with EduBridge on WhatsApp" title="WhatsApp: +91 94178 73297" className="whatsapp-float"><WhatsAppIcon size={28} /></a>
    </>
  );
}
