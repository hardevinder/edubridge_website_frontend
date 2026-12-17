// Server-only storage for the editable FieldPro page content.
// Overrides live in CMS_CONTENT_DIR (default ./cms-content, git-ignored) so a `git pull` deploy
// never overwrites what the team edited, and they are merged over data/fieldproDefaults.js.
// Every value is validated against the shape of the defaults; anything invalid falls back.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fieldproDefaults } from '../../data/fieldproDefaults';

export const CONTENT_DIR = process.env.CMS_CONTENT_DIR || path.join(process.cwd(), 'cms-content');
export const UPLOAD_DIR = path.join(CONTENT_DIR, 'uploads');
const FILE = path.join(CONTENT_DIR, 'fieldpro.json');

export const FEATURE_ICONS = ['LayoutDashboard', 'ScanLine', 'FileScan', 'Mic', 'Users', 'UsersRound', 'MapPin', 'CalendarCheck', 'QrCode', 'Receipt', 'Target', 'Sparkles', 'Settings', 'ShieldCheck', 'Map', 'BarChart3', 'BellRing'];

const IMAGE_SRC = /^(\/images\/fieldpro\/[\w-]+\.(webp|jpg|png)|\/api\/cms-image\/[a-f0-9]{24}\.(webp|jpg))$/;
const YOUTUBE = /^https:\/\/(www\.)?(youtube\.com\/(watch\?v=|shorts\/)|youtu\.be\/)[\w-]{11}([?&#][\w=&%.-]*)?$/;

export function youtubeId(url) {
  const m = String(url || '').match(/(?:v=|shorts\/|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : '';
}

// Returns the cleaned string, or null when the value is not acceptable for this field.
function checkString(key, raw) {
  const s = String(raw).replace(/\s+/g, (m) => (m.includes('\n') ? '\n' : ' ')).trim();
  const max = { title: 120, description: 400, heading: 140, subheading: 200, alt: 250, q: 250, a: 1500, text: 400 }[key] ?? 300;
  if (s.length > max) return null;
  if (key === 'src' || key === 'ogImage') return IMAGE_SRC.test(s) ? s : null;
  if (key === 'url') return s === '' || YOUTUBE.test(s) ? s : null;
  if (key === 'android') return s === '' || /^https:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+$/.test(s) ? s : null;
  if (key === 'crmHref') return /^\/[\w/#-]*$/.test(s) ? s : null;
  if (key === 'uploadDate') return s === '' || /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)?)?$/.test(s) ? s : null;
  if (key === 'duration') return s === '' || /^PT(?=\d)(\d+H)?(\d+M)?(\d+S)?$/.test(s) ? s : null;
  if (key === 'icon') return FEATURE_ICONS.includes(s) ? s : null;
  if (key === 'key') return /^[a-z0-9-]{1,40}$/.test(s) ? s : null;
  if (/[<>]/.test(s)) return null; // plain text only
  return s;
}

const blank = (tpl) => (Array.isArray(tpl) ? [] : tpl && typeof tpl === 'object' ? Object.fromEntries(Object.keys(tpl).map((k) => [k, blank(tpl[k])])) : typeof tpl === 'number' ? 0 : '');

// Cleans `value` into the shape of `def`. `strict` (inside new list items) uses blanks, not defaults, as fallback.
function clean(value, def, key = '', strict = false) {
  const fallback = strict ? blank(def) : def;
  if (Array.isArray(def)) {
    if (!Array.isArray(value)) return fallback;
    const tpl = def[0];
    if (typeof tpl === 'string') return value.filter((v) => typeof v === 'string').map((v) => checkString('point', v)).filter(Boolean).slice(0, 25);
    const items = value.slice(0, 40).map((v) => clean(v, tpl, key, true));
    return items.filter((it) => (it.title || it.q || it.src) && (it.src === undefined || it.src) && (it.a === undefined || it.a));
  }
  if (def && typeof def === 'object') {
    const src = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    return Object.fromEntries(Object.keys(def).map((k) => [k, clean(src[k], def[k], k, strict)]));
  }
  if (typeof def === 'number') return Number.isFinite(value) && value > 0 && value < 10000 ? Math.round(value) : fallback;
  if (typeof value !== 'string') return fallback;
  const s = checkString(key, value);
  return s === null ? fallback : s;
}

export function sanitizeContent(input) {
  return clean(input, fieldproDefaults);
}

export async function loadFieldpro() {
  try {
    return sanitizeContent(JSON.parse(await fs.readFile(FILE, 'utf8')));
  } catch {
    return fieldproDefaults;
  }
}

export async function saveFieldpro(input) {
  const data = sanitizeContent(input);
  await fs.mkdir(CONTENT_DIR, { recursive: true });
  const tmp = `${FILE}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify({ ...data, updatedAt: new Date().toISOString() }, null, 2));
  await fs.rename(tmp, FILE);
  return data;
}
