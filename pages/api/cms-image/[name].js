// Serves images uploaded through the CMS. Names are random and never reused, so they cache forever.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { UPLOAD_DIR } from '../../../lib/cms/fieldproStore';

export default async function handler(req, res) {
  const { name } = req.query;
  if (typeof name !== 'string' || !/^[a-f0-9]{24}\.(webp|jpg)$/.test(name)) return res.status(404).end();
  try {
    const file = await fs.readFile(path.join(UPLOAD_DIR, name));
    res.setHeader('Content-Type', name.endsWith('.jpg') ? 'image/jpeg' : 'image/webp');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.status(200).send(file);
  } catch {
    return res.status(404).end();
  }
}
