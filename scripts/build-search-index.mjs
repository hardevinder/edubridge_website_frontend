#!/usr/bin/env node
// Writes public/search-index.json from the finished pages. Runs by itself after every `npm run build`,
// so a new page is searchable as soon as it is built. Only pages that name themselves as canonical and
// allow indexing are included, which leaves out login, dashboard, admin, API routes and duplicate pages.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PAGES = join(ROOT, '.next/server/pages');
const BASE = 'https://www.edubridgeerp.in';
const BODY = 190; // characters of text kept under each heading
const { searchTerms } = await import(pathToFileURL(join(ROOT, 'data/searchTerms.js')).href);

const category = (u) => {
  if (/^\/(blog|case-studies|locations|privacy|brochures|pricing|contact|features|roles|modules$|how-to|cbse-analyzer|terms|shipping|cancellation|.*-brochure$)/.test(u) || u === '/') return 'resources';
  if (/^\/(branded-mobile-apps|parent-app|fieldpro|modules\/(teacher-app|operations-mobile-apps|accounts-mobile))/.test(u)) return 'apps';
  if (/^\/(ai-|questionforge|modules\/ai-)/.test(u)) return 'ai';
  if (/college-erp|^\/(college|iqac|naac|group-of-colleges|institute)/.test(u)) return 'college';
  if (/^\/(school-management|cbse|state-board|best-school|smart-campus|school-website)/.test(u)) return 'school';
  return 'modules';
};

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', '#x27': "'", '#39': "'" };
const decode = (s) => s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => entities[e.toLowerCase()] ?? (e[0] === '#' ? String.fromCodePoint(e[1] === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : m));
const clean = (s) => decode(s).replace(/\s+/g, ' ').trim();
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const SKIP = new Set(['script', 'style', 'svg', 'nav', 'form', 'template', 'noscript', 'select', 'button']);
const attr = (s, n) => (new RegExp(`\\s${n}="([^"]*)"`).exec(s) || [])[1];

// Splits a page into sections: one per heading or FAQ question, with the text below it.
function sections(html) {
  const start = html.indexOf('<main'); const end = html.lastIndexOf('</main>');
  const src = html.slice(start, end).replace(/<!--[\s\S]*?-->/g, '');
  const stack = []; const out = []; let skip = 0; let head = null; let last = 0;
  const text = (t) => {
    if (skip || !t) return;
    if (head) head.h += t; else if (out.length) out[out.length - 1].x += ` ${t}`;
  };
  for (const m of src.matchAll(/<(\/?)([a-z][a-z0-9]*)((?:\s[^<>"]*(?:"[^"]*"[^<>"]*)*)?)(\/?)>/gi)) {
    text(src.slice(last, m.index)); last = m.index + m[0].length;
    const tag = m[2].toLowerCase(); const a = m[3];
    if (VOID.has(tag) || m[4]) { text(' '); continue; }
    if (!m[1]) {
      const node = { tag, id: attr(a, 'id'), used: false, skip: (SKIP.has(tag) && !(head && tag === 'button')) || attr(a, 'aria-hidden') === 'true' || / data-nosnippet/.test(a) || attr(a, 'role') === 'img' };
      if (node.skip) skip += 1;
      if (!skip && !head && (/^h[1-3]$/.test(tag) || tag === 'summary')) { node.head = true; head = { h: '', x: '', id: node.id, tag }; }
      stack.push(node);
    } else {
      const i = stack.findLastIndex((n) => n.tag === tag);
      if (i < 0) continue;
      for (const n of stack.splice(i)) {
        if (n.skip) skip -= 1;
        if (n.head) {
          // The first heading inside an element with an id can use that id as its address.
          const box = [...stack].reverse().find((s) => s.id && s.tag !== 'main');
          if (box && !box.used) { head.id = box.id; box.used = true; }
          out.push(head); head = null;
        }
      }
      if (!/^(b|i|em|strong|span|a|small)$/.test(tag)) text(' ');
    }
  }
  return out.map((s) => ({ h: clean(s.h).replace(/\s?\+$/, ''), x: clean(s.x), id: s.id, tag: s.tag })).filter((s) => s.h.length > 2);
}

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []));
if (!existsSync(PAGES)) { console.error('Search index: run `next build` first.'); process.exit(1); }

const pages = [];
for (const file of walk(PAGES)) {
  const url = file.slice(PAGES.length, -5).replace(/\\/g, '/').replace(/\/?index$/, '') || '/';
  if (url.startsWith('/privacy/')) continue; // notices for one school's own app, not for visitors
  const html = readFileSync(file, 'utf8');
  if (/name="robots" content="[^"]*noindex/.test(html) || (/rel="canonical" href="([^"]*)"/.exec(html) || [])[1] !== `${BASE}${url}`) continue;
  const title = clean((/<title[^>]*>([\s\S]*?)<\/title>/.exec(html) || [])[1] || '').split(' | ')[0];
  pages.push({ u: url, t: title, d: clean((/name="description" content="([^"]*)"/.exec(html) || [])[1] || ''), c: category(url), a: searchTerms[url] || '', s: sections(html) });
}
if (pages.length < 50) { console.error(`Search index: only ${pages.length} pages found, so it was not written.`); process.exit(1); }

// Headings repeated on many pages (brochure banner, demo call) say nothing about the page they are on.
const seen = {};
for (const p of pages) for (const h of new Set(p.s.map((x) => x.h))) seen[h] = (seen[h] || 0) + 1;
for (const p of pages) p.s = p.s.filter((x) => seen[x.h] <= 8).map(({ h, x, id, tag }) => ({ h, x: p.u.startsWith('/locations/') ? '' : x.length > BODY ? x.slice(0, BODY).replace(/\s\S*$/, '') : x, ...(id ? { id } : {}), ...(tag === 'summary' ? { q: 1 } : {}) }));

pages.sort((a, b) => a.u.localeCompare(b.u));
writeFileSync(join(ROOT, 'public/search-index.json'), JSON.stringify(pages));
for (const u of Object.keys(searchTerms)) if (!pages.some((p) => p.u === u)) console.warn(`Search index: searchTerms.js names ${u}, which is not a public page.`);
console.log(`Search index: ${pages.length} pages, ${pages.reduce((n, p) => n + p.s.length, 0)} sections.`);
