import { useEffect } from 'react';
import Script from 'next/script';
import { useRouter } from 'next/router';

// Public by design: it only identifies this website to the chat service.
const KEY = 'eb_23dab0abd50ab8ba994b78fda0b8b4f97e7d3300428b17c3';
const SMALL = '(max-width: 1023px)';

// Phones and small tablets only: a round launcher above the contact bar, no welcome panel or label,
// two suggested questions. Desktop keeps the widget's own design, so nothing goes outside the media query.
// --cta-h is the contact bar height, set in globals.css.
const css = `@media ${SMALL} {
  div#eb-widget { right: 14px !important; bottom: calc(var(--cta-h, 0px) + 14px) !important; z-index: 70; }
  div#eb-widget #eb-launcher { width: 56px !important; height: 56px !important; min-width: 56px !important; min-height: 56px !important; }
  div#eb-widget #eb-launcher-label, div#eb-widget #eb-invite { display: none !important; }
  div#eb-widget .eb-quick-actions .eb-quick-action:nth-of-type(n+3) { display: none !important; }
  div#eb-widget #eb-panel:not(.eb-panel-maximized) { height: min(var(--eb-theme-height, 570px), calc(100dvh - 110px - var(--cta-h, 0px))) !important; }
  div#eb-widget #eb-panel.eb-panel-maximized:not([hidden]) { inset: 0 0 var(--cta-h, 0px) 0 !important; height: auto !important; padding-bottom: 0; }
}
@media ${SMALL} and (max-height: 500px) {
  div#eb-widget #eb-panel:not(.eb-panel-maximized):not([hidden]) { position: fixed; inset: 8px 82px calc(var(--cta-h, 0px) + 8px) auto; height: auto !important; }
}`;

function styleWidget() {
  const root = document.getElementById(`edubridge-chat-${KEY}`)?.shadowRoot;
  if (!root || root.getElementById('site-small-screens')) return;
  const style = document.createElement('style');
  style.id = 'site-small-screens';
  style.textContent = css;
  root.appendChild(style);
}

// The widget shows its welcome panel once per page and plays a sound with it. Marking the page
// as already welcomed stops both on small screens.
function skipWelcome() {
  if (!window.matchMedia(SMALL).matches) return;
  try { sessionStorage.setItem(`eb_chat_session_${KEY}_page_invite_${window.location.pathname}`, '1'); } catch { /* the CSS still hides it */ }
}

// EduBridge AI Website Chatbot (our own product).
export default function ChatWidget() {
  const { asPath } = useRouter();
  useEffect(skipWelcome, [asPath]);
  return (
    <Script id="edubridge-live-chat" src="https://widget.edubridgeerp.in/widget.js" data-widget-key={KEY} strategy="lazyOnload" onReady={styleWidget} />
  );
}
