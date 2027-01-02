// Conversion tracking. Pushes to window.dataLayer (Google Tag Manager) and to gtag
// when GA4 is configured via NEXT_PUBLIC_GA_MEASUREMENT_ID. Safe no-op otherwise.
const FROM_SEARCH = new Set(['demo_form_open', 'generate_lead']);
export const LAST_SEARCH_KEY = 'edubridge:last-search';
// The site search that led to a demo request in this visit, if there was one.
function lastSearch() {
  try { return JSON.parse(sessionStorage.getItem(LAST_SEARCH_KEY)) || {}; } catch { return {}; }
}

export function track(event, params = {}) {
  if (typeof window === 'undefined') return;
  const data = { page_path: window.location.pathname, ...params, ...(FROM_SEARCH.has(event) ? lastSearch() : {}) };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
  if (typeof window.gtag === 'function') window.gtag('event', event, data);
}

// Any component can open the shared demo form (rendered by the Navbar).
export const OPEN_DEMO_EVENT = 'edubridge:open-demo';
// options: { product, institutionGroup, enquirySource, message } preselect the form and tag the enquiry.
export function openDemo(source, options = {}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_DEMO_EVENT, { detail: { source, ...options } }));
}
