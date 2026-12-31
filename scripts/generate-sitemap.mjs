#!/usr/bin/env node
// Generates public/sitemap.xml from the pages/ folder and the module/role catalogs.
// Run with `npm run sitemap` after adding, removing or editing pages, then commit the result.
//
// lastmod = date of the latest git commit touching the page file or the data/ files it imports,
// so it only changes when that page's content actually changes. Blog articles use their own `updated` or `date`,
// and the blog listing uses the newest of them.

import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://www.edubridgeerp.in';
const PAGES_DIR = join(ROOT, 'pages');

// Routes that must never appear in the sitemap (also blocked in robots.txt).
// /roles/accounts and /roles/examination canonicalize to their main product pages.
const EXCLUDED_ROUTES = new Set(['/admin/fieldpro', '/dashboard', '/login', '/404', '/roles/accounts', '/roles/examination']);
const EXCLUDED_DIRS = new Set(['api']);

const { videos: systemVideos } = await import(pathToFileURL(join(ROOT, 'data/schoolSystem.js')).href);
const { videos: collegeVideos } = await import(pathToFileURL(join(ROOT, 'data/collegeSystem.js')).href);
const { videos: cbseVideos } = await import(pathToFileURL(join(ROOT, 'data/cbseErp.js')).href);
const { videos: punjabVideos } = await import(pathToFileURL(join(ROOT, 'data/punjab.js')).href);
const { naacVideo } = await import(pathToFileURL(join(ROOT, 'data/naacVideo.js')).href);
const { video: analyzerVideo } = await import(pathToFileURL(join(ROOT, 'data/resultAnalyzer.js')).href);
const listVideos = (videos) => videos.map((v) => ({
  thumbnail: `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`, title: v.title, description: v.text,
  player: `https://www.youtube-nocookie.com/embed/${v.id}`, duration: v.sec, publication_date: v.date,
}));

// Video entries for pages that embed a walkthrough video.
const VIDEOS = {
  '/school-management-system': listVideos(systemVideos),
  '/college-erp': listVideos(collegeVideos),
  '/naac-record-keeping-software': listVideos([{ id: naacVideo.id, title: naacVideo.name, text: naacVideo.description, sec: naacVideo.sec, date: naacVideo.date }]),
  '/best-school-erp-punjab': listVideos(punjabVideos),
  '/cbse-school-erp-lms': listVideos(cbseVideos),
  '/ai-lesson-plan-generator-school': listVideos(systemVideos.filter((v) => v.id === '7OnB0fdPtGc')),
  '/custom-report-card-designer-school': listVideos(systemVideos.filter((v) => v.id === 'Mrq-GG5RZnQ')),
  '/teacher-substitution-management-software': listVideos(systemVideos.filter((v) => v.id === 'jG-uM6xrF3s')),
  '/lms': listVideos(systemVideos.filter((v) => ['jX8am6fMDHk', '7OnB0fdPtGc', 'Mrq-GG5RZnQ'].includes(v.id))),
  '/college-examination-management-software': listVideos(systemVideos.filter((v) => ['ObbbYkWbT5U', 'JGlX1PpvmOI', 'jX8am6fMDHk'].includes(v.id))),
  '/ai-result-analyzer-for-schools': [{ thumbnail: analyzerVideo.thumbnail, title: analyzerVideo.name, description: analyzerVideo.description, player: analyzerVideo.embed, duration: analyzerVideo.sec, publication_date: analyzerVideo.date }],
  '/ai-chatbot': [
    {
      thumbnail: 'https://i.ytimg.com/vi/ql-z9fRsFmc/maxresdefault.jpg',
      title: 'AI Website Chatbot for Schools & Colleges | 24/7 Admission Assistant | EduBridge ERP',
      description:
        'EduBridge AI Website Chatbot answers parents and students on your existing institution website, captures admission enquiries and brings in your team for live human support.',
      player: 'https://www.youtube-nocookie.com/embed/ql-z9fRsFmc',
      duration: 193,
      publication_date: '2026-12-15T05:51:03-08:00',
    },
  ],
  '/roles/principal': [
    {
      thumbnail: 'https://i.ytimg.com/vi/c3UYCTGikMM/hqdefault.jpg',
      title: 'EduBridge Principal Dashboard and School Command Center',
      description:
        'Watch the Principal Command Center walkthrough covering school AI, classroom monitoring, teacher performance, examinations, class analytics and student health.',
      player: 'https://www.youtube-nocookie.com/embed/c3UYCTGikMM',
      duration: 166,
    },
  ],
};

const escapeXml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return EXCLUDED_DIRS.has(name) ? [] : walk(full);
    return /\.(jsx?|tsx?)$/.test(name) ? [full] : [];
  });
}

// data/ files a page imports directly, e.g. '../data/seoLandingPages'.
function dataImports(file) {
  const src = readFileSync(file, 'utf8');
  return [...src.matchAll(/from\s+['"]([^'"]*\/data\/[^'"]+)['"]/g)].map((m) => {
    const p = resolve(dirname(file), m[1]);
    return /\.m?js$/.test(p) ? p : `${p}.js`;
  });
}

// -z: plain paths, so names such as [slug].jsx are not quoted.
const uncommitted = new Set(execFileSync('git', ['status', '--porcelain', '-z', '--untracked-files=all', '--', 'pages', 'data'], { cwd: ROOT, encoding: 'utf8' }).split('\0').map((l) => l.slice(3)));

function lastCommitDate(files) {
  try {
    // Not committed yet: the change goes out with the next commit, so use today's date.
    if (files.some((f) => uncommitted.has(relative(ROOT, f)))) return new Date().toLocaleDateString('en-CA');
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files.map((f) => relative(ROOT, f))], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out || null;
  } catch {
    return null;
  }
}

const entries = [];

for (const file of walk(PAGES_DIR)) {
  const rel = relative(PAGES_DIR, file).replace(/\\/g, '/').replace(/\.(jsx?|tsx?)$/, '');
  const name = rel.split('/').pop();
  if (name.startsWith('_') || name.includes('[')) continue;
  const route = rel === 'index' ? '/' : `/${rel.replace(/\/index$/, '')}`;
  if (EXCLUDED_ROUTES.has(route)) continue;
  entries.push({ route, lastmod: lastCommitDate([file, ...dataImports(file)]) });
}

// Dynamic routes: pages/modules/[slug].jsx and pages/roles/[slug].jsx.
const dynamicRoutes = [
  { prefix: '/modules', page: 'modules/[slug].jsx', data: 'data/moduleCatalog.js', key: 'modules' },
  { prefix: '/roles', page: 'roles/[slug].jsx', data: 'data/roleCatalog.js', key: 'roles' },
  { prefix: '/locations', page: 'locations/[slug].jsx', data: 'data/locations.js', key: 'locations' },
  { prefix: '/blog', page: 'blog/[slug].jsx', data: 'data/articles.js', key: 'articles' },
];
// Modules with their own product page redirect there, so only the product page is listed.
const { movedModules } = await import(pathToFileURL(join(ROOT, 'data/moduleLinks.mjs')).href);
const moved = new Set(Object.keys(movedModules).map((slug) => `/modules/${slug}`));

for (const { prefix, page, data, key } of dynamicRoutes) {
  const pageFile = join(PAGES_DIR, page);
  const mod = await import(pathToFileURL(join(ROOT, data)).href);
  const lastmod = lastCommitDate([pageFile, ...dataImports(pageFile)]);
  for (const item of mod[key]) {
    const route = `${prefix}/${item.slug}`;
    if (!moved.has(route) && !EXCLUDED_ROUTES.has(route)) entries.push({ route, lastmod: item.updated || item.date || lastmod });
  }
}
const blogDates = entries.filter((e) => e.route.startsWith('/blog/')).map((e) => e.lastmod).sort();
entries.find((e) => e.route === '/blog').lastmod = blogDates.at(-1);

entries.sort((a, b) => (a.route === '/' ? -1 : b.route === '/' ? 1 : a.route.localeCompare(b.route)));

const urls = entries.map(({ route, lastmod }) => {
  const lines = [`  <url>`, `    <loc>${BASE}${route}</loc>`];
  if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
  for (const v of VIDEOS[route] || []) {
    lines.push(
      `    <video:video>`,
      `      <video:thumbnail_loc>${escapeXml(v.thumbnail)}</video:thumbnail_loc>`,
      `      <video:title>${escapeXml(v.title)}</video:title>`,
      `      <video:description>${escapeXml(v.description)}</video:description>`,
      `      <video:player_loc>${escapeXml(v.player)}</video:player_loc>`,
      `      <video:duration>${v.duration}</video:duration>`,
      ...(v.publication_date ? [`      <video:publication_date>${v.publication_date}</video:publication_date>`] : []),
      `    </video:video>`,
    );
  }
  lines.push(`  </url>`);
  return lines.join('\n');
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls.join('\n')}
</urlset>
`;

writeFileSync(join(ROOT, 'public', 'sitemap.xml'), xml);
console.log(`Wrote public/sitemap.xml with ${entries.length} URLs.`);
