// Conversion tracking. Pushes to window.dataLayer (Google Tag Manager) and to gtag
// when GA4 is configured via NEXT_PUBLIC_GA_MEASUREMENT_ID. Safe no-op otherwise.
export function track(event, params = {}) {
  if (typeof window === 'undefined') return;
  const data = { page_path: window.location.pathname, ...params };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
  if (typeof window.gtag === 'function') window.gtag('event', event, data);
}

// Any component can open the shared demo form (rendered by the Navbar).
export const OPEN_DEMO_EVENT = 'edubridge:open-demo';
// options: { product, institutionGroup, enquirySource } preselect the form and tag the enquiry.
export function openDemo(source, options = {}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_DEMO_EVENT, { detail: { source, ...options } }));
}
