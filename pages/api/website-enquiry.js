import { createHmac, randomInt, randomBytes, timingSafeEqual } from 'node:crypto';

export const config = { api: { bodyParser: { sizeLimit: '16kb' } } };
const limits = new Map();
function allow(key, max, windowMs) {
  const now = Date.now();
  for (const [k, v] of limits) if (v.until <= now) limits.delete(k);
  const entry = limits.get(key);
  if (entry) { if (entry.count >= max) return false; entry.count++; return true; }
  if (limits.size >= 10000) return false;
  limits.set(key, { count: 1, until: now + windowMs });
  return true;
}
const sign = (value, secret) => createHmac('sha256', secret).update('website-captcha:' + value).digest('hex');
function checkChallenge(token, answer, secret) {
  if (typeof token !== 'string' || token.length > 256 || !/^\d{1,2}$/.test(String(answer))) return false;
  const [body, sig, extra] = token.split('.');
  if (extra !== undefined || !/^[a-f0-9]{64}$/.test(sig || '')) return false;
  if (!timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(sign(body, secret), 'hex'))) return false;
  try {
    const { a, b, expires } = JSON.parse(Buffer.from(body, 'base64url').toString());
    return expires > Date.now() && Number(answer) === a + b;
  } catch { return false; }
}
const text = (v, n) => typeof v === 'string' && v.trim().length <= n ? v.trim() : null;
const fail = (res, status, message) => res.status(status).json({ success: false, message });
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const secret = process.env.CRM_WEBSITE_INTEGRATION_SECRET || '';
  const base = process.env.CRM_API_URL || '';
  if (secret.length < 32 || !base) return fail(res, 503, 'Enquiry service unavailable. Please try again later.');
  if (!['GET', 'POST'].includes(req.method)) { res.setHeader('Allow', 'GET, POST'); return fail(res, 405, 'Method not allowed'); }
  // Default to socket IP. Enable proxy header only when nginx overwrites it and Next is not directly public.
  const ip = process.env.WEBSITE_TRUST_PROXY === 'true' && typeof req.headers['x-real-ip'] === 'string' ? req.headers['x-real-ip'] : req.socket.remoteAddress || 'unknown';
  if (!allow(`${req.method}:${ip}`, req.method === 'GET' ? 60 : 12, 600000) || !allow(`global:${req.method}`, req.method === 'GET' ? 600 : 120, 600000)) return fail(res, 429, 'Too many requests. Please try again later.');
  if (req.method === 'GET') {
    const a = randomInt(10), b = randomInt(10);
    const body = Buffer.from(JSON.stringify({ a, b, expires: Date.now() + 600000, nonce: randomBytes(16).toString('hex') })).toString('base64url');
    return res.status(200).json({ a, b, token: `${body}.${sign(body, secret)}` });
  }
  if (!req.headers['content-type']?.startsWith('application/json')) return fail(res, 415, 'JSON required');
  const allowed = (process.env.WEBSITE_ALLOWED_ORIGINS || 'https://edubridgeerp.in,https://www.edubridgeerp.in').split(',').map(s => s.trim());
  if (!allowed.includes(req.headers.origin)) return fail(res, 403, 'Origin not allowed');
  const data = req.body || {};
  if (!checkChallenge(data.captchaToken, data.captchaAnswer, secret)) return fail(res, 400, 'Verification expired or incorrect. Please try again.');
  const payload = {};
  // Required: name, phone and institution name.
  for (const [key, max] of Object.entries({ requestId: 36, contactName: 255, institutionName: 255, phone: 30 })) {
    const value = text(data[key], max);
    if (!value) return fail(res, 400, 'Please check all required fields.');
    payload[key] = value;
  }
  if (!/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(payload.requestId) || !/^\+?[0-9 ()-]{7,30}$/.test(payload.phone) || payload.phone.replace(/\D/g, '').length < 7 || payload.phone.replace(/\D/g, '').length > 15) return fail(res, 400, 'Please check your phone number.');
  // Optional: sent on only when filled in, and validated when present.
  for (const [key, max] of Object.entries({ institutionGroup: 16, state: 100, email: 255, product: 255, message: 4000, sourcePage: 1024, utmSource: 255, utmCampaign: 255 })) {
    const value = text(data[key] ?? '', max);
    if (value === null) return fail(res, 400, 'Enquiry field is too long.');
    if (value) payload[key] = value;
  }
  if (payload.institutionGroup && !['SCHOOL','COLLEGE'].includes(payload.institutionGroup)) return fail(res, 400, 'Please check your institution type.');
  if (payload.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) return fail(res, 400, 'Please check your email address.');
  try {
    const url = new URL(base.replace(/\/+$/, '') + '/integrations/website-enquiries');
    if (url.protocol !== 'https:' && !(url.protocol === 'http:' && ['localhost','127.0.0.1','[::1]'].includes(url.hostname))) throw Error('Invalid CRM URL');
    const upstream = await fetch(url, { method: 'POST', redirect: 'error', headers: { 'Content-Type': 'application/json', 'x-website-integration-secret': secret }, body: JSON.stringify(payload), signal: AbortSignal.timeout(55000) });
    const result = await upstream.json();
    if (upstream.ok && result.success === true) return res.status(200).json({ success: true });
    if (upstream.status === 400) return fail(res, 400, 'Please check your institution, state and contact details.');
    if (upstream.status === 409) return fail(res, 409, 'This enquiry requires review. Please contact our team.');
    return fail(res, 503, 'Unable to confirm submission. Please retry without changing your details.');
  } catch { return fail(res, 503, 'Unable to confirm submission. Please retry without changing your details.'); }
}
