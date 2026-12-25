#!/usr/bin/env node
// Checks the finished build. Run with `npm run check:links` after `npm run build`.
// Fails when a page links to an address that redirects or does not exist, when a page and its canonical
// disagree about a moved module, or when the sitemap lists something it should not.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://www.edubridgeerp.in';
const PAGES = join(ROOT, '.next/server/pages');
if (!existsSync(PAGES)) { console.error('Run `npm run build` first.'); process.exit(1); }
const load = (p) => import(pathToFileURL(join(ROOT, p)).href);
const { movedModules } = await load('data/moduleLinks.mjs');
const { modules } = await load('data/moduleCatalog.js');

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const built = new Map(walk(PAGES).filter((f) => f.endsWith('.html')).map((f) => [f.slice(PAGES.length, -5).replace(/\\/g, '/').replace(/\/?index$/, '') || '/', readFileSync(f, 'utf8')]));
const routes = JSON.parse(readFileSync(join(ROOT, '.next/routes-manifest.json'), 'utf8'));
const redirects = new Map(routes.redirects.filter((r) => !r.has && !r.source.includes(':')).map((r) => [r.source, r.destination]));
const served = (u) => built.has(u) || routes.staticRoutes.some((r) => r.page === u) || existsSync(join(ROOT, 'public', decodeURIComponent(u)));

const problems = [];
const slugs = new Set(modules.map((m) => m.slug));
for (const [slug, to] of Object.entries(movedModules)) {
  if (!slugs.has(slug)) problems.push(`moduleLinks.mjs: "${slug}" is not in the module catalogue`);
  if (!built.has(to)) problems.push(`moduleLinks.mjs: ${slug} points to ${to}, which is not a page`);
  if (built.has(`/modules/${slug}`)) problems.push(`/modules/${slug} is still built although it has moved`);
}
for (const [from, to] of redirects) if (redirects.has(to)) problems.push(`Redirect chain: ${from} -> ${to} -> ${redirects.get(to)}`);

let links = 0;
for (const [url, html] of built) {
  for (const [, raw] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
    const path = raw.replace(BASE, '').split(/[?#]/)[0].replace(/(.)\/$/, '$1');
    if (!path.startsWith('/') || path.startsWith('//')) continue;
    links += 1;
    if (redirects.has(path)) problems.push(`${url} links to ${path}, which redirects to ${redirects.get(path)}`);
    else if (!served(path)) problems.push(`${url} links to ${path}, which does not exist`);
  }
}

const listed = [...readFileSync(join(ROOT, 'public/sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(BASE, '') || '/');
for (const u of listed) {
  if (redirects.has(u)) problems.push(`Sitemap lists ${u}, which redirects`);
  else if (built.has(u)) {
    const canonical = (/rel="canonical" href="([^"]*)"/.exec(built.get(u)) || [])[1];
    if (canonical && (canonical.replace(BASE, '') || '/') !== u) problems.push(`Sitemap lists ${u}, but its canonical is ${canonical}`);
  } else if (!served(u)) problems.push(`Sitemap lists ${u}, which does not exist`);
}
for (const to of new Set(Object.values(movedModules))) if (!listed.includes(to)) problems.push(`Sitemap does not list ${to}. Run npm run sitemap.`);

for (const p of new Set(problems)) console.error(`- ${p}`);
console.log(`${built.size} pages, ${links} internal links, ${redirects.size} redirects, ${listed.length} sitemap entries: ${problems.length ? `${new Set(problems).size} problems` : 'no problems'}.`);
process.exit(problems.length ? 1 : 0);
