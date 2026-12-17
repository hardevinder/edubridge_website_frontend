// POST {password} signs in, DELETE signs out, GET tells the admin page whether it is signed in.
import { checkPassword, clearCookie, clientIp, cmsEnabled, isAdmin, loginAllowed, loginFailed, sameOrigin, sessionCookie } from '../../../lib/cms/auth';

export const config = { api: { bodyParser: { sizeLimit: '2kb' } } };

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!cmsEnabled()) return res.status(503).json({ success: false, message: 'The CMS is not configured on this server (set CMS_ADMIN_PASSWORD and CMS_SESSION_SECRET).' });
  if (req.method === 'GET') return res.status(200).json({ success: true, signedIn: isAdmin(req) });
  if (!sameOrigin(req)) return res.status(403).json({ success: false, message: 'Origin not allowed' });
  if (req.method === 'DELETE') { res.setHeader('Set-Cookie', clearCookie()); return res.status(200).json({ success: true }); }
  if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST, DELETE'); return res.status(405).json({ success: false, message: 'Method not allowed' }); }
  const ip = clientIp(req);
  if (!loginAllowed(ip)) return res.status(429).json({ success: false, message: 'Too many attempts. Try again in 15 minutes.' });
  if (!checkPassword(req.body?.password)) { loginFailed(ip); return res.status(401).json({ success: false, message: 'Incorrect password.' }); }
  res.setHeader('Set-Cookie', sessionCookie());
  return res.status(200).json({ success: true });
}
