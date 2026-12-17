// GET returns the current FieldPro content; PUT saves it and refreshes /fieldpro immediately.
import { isAdmin, sameOrigin } from '../../../lib/cms/auth';
import { loadFieldpro, saveFieldpro } from '../../../lib/cms/fieldproStore';
import { fieldproDefaults } from '../../../data/fieldproDefaults';

export const config = { api: { bodyParser: { sizeLimit: '200kb' } } };

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!isAdmin(req)) return res.status(401).json({ success: false, message: 'Please sign in.' });
  if (req.method === 'GET') return res.status(200).json({ success: true, content: await loadFieldpro(), defaults: fieldproDefaults });
  if (req.method !== 'PUT') { res.setHeader('Allow', 'GET, PUT'); return res.status(405).json({ success: false, message: 'Method not allowed' }); }
  if (!sameOrigin(req)) return res.status(403).json({ success: false, message: 'Origin not allowed' });
  if (!req.body || typeof req.body !== 'object') return res.status(400).json({ success: false, message: 'Invalid content' });
  const saved = await saveFieldpro(req.body.reset ? {} : req.body.content);
  const refreshed = [];
  for (const p of ['/fieldpro']) {
    try { await res.revalidate(p); refreshed.push(p); } catch { /* page not ISR or not built yet */ }
  }
  return res.status(200).json({ success: true, content: saved, refreshed });
}
