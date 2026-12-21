import { track, openDemo } from '../../utils/track';
import { resolveBrochure } from '../../data/brochures';

// Brochure events go through the site's existing track() (dataLayer + gtag when GA4 is set).
// No personal data: only the product, page, CTA location, page number and coarse context.
// `product` (school-erp / college-erp) lets reports compare the two brochures.

function deviceCategory() {
  const w = window.innerWidth;
  return w < 768 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop';
}

function referrerCategory() {
  const ref = document.referrer;
  if (!ref) return 'direct';
  try {
    const host = new URL(ref).hostname;
    if (host === window.location.hostname) return 'internal';
    if (/google\.|bing\.|duckduckgo\.|yahoo\.|yandex\./.test(host)) return 'search';
    if (/facebook\.|instagram\.|linkedin\.|t\.co$|twitter\.|x\.com|youtube\.|whatsapp\./.test(host)) return 'social';
    return 'referral';
  } catch {
    return 'unknown';
  }
}

function campaign() {
  const p = new URLSearchParams(window.location.search);
  const out = {};
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign']) {
    const v = p.get(k);
    if (v) out[k] = v.slice(0, 100);
  }
  if (out.utm_source) out.campaign_source = out.utm_source;
  return out;
}

export function trackBrochure(event, params = {}, brochure = 'school-erp') {
  if (typeof window === 'undefined') return;
  const b = resolveBrochure(brochure);
  track(event, {
    product: b.id,
    brochure_type: b.type,
    source_page: window.location.pathname,
    device_category: deviceCategory(),
    referrer_category: referrerCategory(),
    ...campaign(),
    ...params,
  });
}

// Events that must fire at most once per page load and brochure (section/landing/viewer/page views).
const sent = new Set();
export function trackBrochureOnce(event, params = {}, key = event, brochure = 'school-erp') {
  if (typeof window === 'undefined') return;
  const id = `${window.location.pathname}|${resolveBrochure(brochure).id}|${key}`;
  if (sent.has(id)) return;
  sent.add(id);
  trackBrochure(event, params, brochure);
}

// Opens the shared demo form with the brochure's product and institution type preselected.
// The enquiry source (e.g. "college-erp:brochure_landing_hero") travels with the enquiry.
export function openBrochureDemo(brochure, location) {
  const b = resolveBrochure(brochure);
  trackBrochure('brochure_demo_click', { cta_location: location }, b);
  openDemo(`${b.id}:${location}`, { product: b.product, institutionGroup: b.institutionGroup, enquirySource: `${b.id}:${location}` });
}
