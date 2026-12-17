import { track } from '../../utils/track';

// The EduBridge Chat widget (loaded site-wide in _app.js) renders inside an open
// shadow root on a host element whose id starts with "edubridge-chat-".
// Opens it when present; returns false when it is not loaded (dev, blocked, slow).
export function openLiveChat(source) {
  if (typeof document === 'undefined') return false;
  track('cta_click', { cta: 'try_ai_chatbot', source });
  const host = document.querySelector('[id^="edubridge-chat-"]');
  const launcher = host?.shadowRoot?.getElementById('eb-launcher');
  if (!launcher) return false;
  if (launcher.getAttribute('aria-expanded') !== 'true') launcher.click();
  return true;
}
