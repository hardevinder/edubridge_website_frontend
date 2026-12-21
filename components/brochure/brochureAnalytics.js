import { track } from '../../utils/track';

// Brochure events go through the site's existing track() (dataLayer + gtag when GA4 is set).
// No personal data: only the page, CTA location, page number and coarse context.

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
  return out;
}

export function trackBrochure(event, params = {}, brochureType = 'school_erp') {
  if (typeof window === 'undefined') return;
  track(event, {
    brochure_type: brochureType,
    source_page: window.location.pathname,
    device_category: deviceCategory(),
    referrer_category: referrerCategory(),
    ...campaign(),
    ...params,
  });
}

// Events that must fire at most once per page load (section/landing/viewer views).
const sent = new Set();
export function trackBrochureOnce(event, params = {}, key = event) {
  if (typeof window === 'undefined') return;
  const id = `${window.location.pathname}|${key}`;
  if (sent.has(id)) return;
  sent.add(id);
  trackBrochure(event, params);
}
