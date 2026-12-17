// Image upload for the CMS. Raw image body (PNG, JPEG or WebP, up to 6 MB). The image is decoded and
// re-encoded with sharp (which rejects non-images and strips metadata such as GPS EXIF) to WebP, max 1200 px.
import { randomBytes } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { isAdmin, sameOrigin } from '../../../lib/cms/auth';
import { UPLOAD_DIR } from '../../../lib/cms/fieldproStore';

export const config = { api: { bodyParser: false } };
const MAX = 6 * 1024 * 1024;

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on('data', (c) => { size += c.length; if (size > MAX) { reject(new Error('too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!isAdmin(req)) return res.status(401).json({ success: false, message: 'Please sign in.' });
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ success: false, message: 'Method not allowed' }); }
  if (!sameOrigin(req)) return res.status(403).json({ success: false, message: 'Origin not allowed' });
  if (!/^image\/(png|jpeg|webp)$/.test(req.headers['content-type'] || '')) return res.status(415).json({ success: false, message: 'Upload a PNG, JPEG or WebP image.' });
  try {
    const input = await readBody(req);
    const meta = await sharp(input).metadata();
    if (!['png', 'jpeg', 'webp'].includes(meta.format)) throw new Error('format');
    const name = `${randomBytes(12).toString('hex')}.webp`;
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const out = await sharp(input).rotate().resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(UPLOAD_DIR, name));
    return res.status(200).json({ success: true, src: `/api/cms-image/${name}`, w: out.width, h: out.height });
  } catch (e) {
    return res.status(e.message === 'too large' ? 413 : 400).json({ success: false, message: e.message === 'too large' ? 'Image is larger than 6 MB.' : 'That file is not a valid image.' });
  }
}
