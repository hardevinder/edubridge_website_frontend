// Session auth for the small website CMS. Needs two server env vars:
//   CMS_ADMIN_PASSWORD  (at least 12 characters)
//   CMS_SESSION_SECRET  (at least 32 characters)
// Without them the admin is switched off. Sessions are HMAC-signed, HttpOnly, SameSite=Strict cookies.
import { createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE = 'eb_cms';
const HOURS = 8;
const attempts = new Map();

export const cmsEnabled = () => (process.env.CMS_ADMIN_PASSWORD || '').length >= 12 && (process.env.CMS_SESSION_SECRET || '').length >= 32;
const sign = (body) => createHmac('sha256', process.env.CMS_SESSION_SECRET).update('cms-session:' + body).digest('base64url');
const same = (a, b) => { const x = Buffer.from(String(a)); const y = Buffer.from(String(b)); return x.length === y.length && timingSafeEqual(x, y); };

export function clientIp(req) {
  return process.env.WEBSITE_TRUST_PROXY === 'true' && typeof req.headers['x-real-ip'] === 'string' ? req.headers['x-real-ip'] : req.socket.remoteAddress || 'unknown';
}

// 8 failed attempts per IP per 15 minutes.
export function loginAllowed(ip) {
  const now = Date.now();
  for (const [k, v] of attempts) if (v.until < now) attempts.delete(k);
  const e = attempts.get(ip);
  return !e || e.count < 8;
}
export function loginFailed(ip) {
  const e = attempts.get(ip);
  if (e) e.count += 1; else attempts.set(ip, { count: 1, until: Date.now() + 15 * 60 * 1000 });
}

export function checkPassword(password) {
  return typeof password === 'string' && password.length <= 200 && same(password, process.env.CMS_ADMIN_PASSWORD);
}

export function sessionCookie() {
  const body = Buffer.from(JSON.stringify({ exp: Date.now() + HOURS * 3600 * 1000 })).toString('base64url');
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  return `${COOKIE}=${body}.${sign(body)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${HOURS * 3600}${secure}`;
}
export const clearCookie = () => `${COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`;

export function isAdmin(req) {
  if (!cmsEnabled()) return false;
  const raw = (req.headers.cookie || '').split(/;\s*/).find((c) => c.startsWith(COOKIE + '='));
  if (!raw) return false;
  const [body, sig] = raw.slice(COOKIE.length + 1).split('.');
  if (!body || !sig || !same(sig, sign(body))) return false;
  try { return JSON.parse(Buffer.from(body, 'base64url').toString()).exp > Date.now(); } catch { return false; }
}

// Writes must come from this site (defence in depth on top of SameSite=Strict).
export function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return false;
  const allowed = (process.env.WEBSITE_ALLOWED_ORIGINS || 'https://edubridgeerp.in,https://www.edubridgeerp.in').split(',').map((s) => s.trim());
  if (allowed.includes(origin)) return true;
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
}
