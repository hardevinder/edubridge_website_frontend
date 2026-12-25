import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';
import { moduleRedirects } from './data/moduleLinks.mjs';

// Old URLs merged into a stronger page (permanent 308 redirects).
const mergedPages = [
  ['/exam-management', '/school-examination-management-software'],
  ['/ai-powered-school-erp', '/ai-school-management-software'],
  ['/erp-software-for-schools', '/school-management-software'],
  ['/college-management-software', '/college-erp'],
  // One page per search keyword, so these pages no longer compete with each other in Google.
  ['/school-erp', '/school-management-software'],
  ['/school-erp-software-india', '/school-management-software'],
  ['/school-erp-lms-india', '/school-management-software'],
  ['/best-ai-powered-school-erp-india', '/ai-school-management-software'],
  ['/best-school-college-erp-india', '/'],
  ['/college-erp-lms-software', '/college-erp'],
  ['/school-result-report-card-software', '/custom-report-card-designer-school'],
  ['/ai-student-performance-analysis-school', '/exam-result-analysis-software'],
];

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Send every non-www URL to www (path and query string are kept).
      // /api/* is left alone so existing API clients on edubridgeerp.in keep working.
      {
        source: '/:path((?!api/).*)',
        has: [{ type: 'host', value: 'edubridgeerp.in' }],
        destination: 'https://www.edubridgeerp.in/:path',
        permanent: true,
      },
      // Modules with their own product page. The list is data/moduleLinks.mjs. 301 is asked for by name (permanent: true would send 308).
      ...moduleRedirects,
      // Older pages merged into a newer one.
      ...[
        ['/mobile-app', '/branded-mobile-apps-for-schools-colleges'],
        ['/school-report-card-software', '/custom-report-card-designer-school'],
        ['/school-substitution-management-software', '/teacher-substitution-management-software'],
      ].map(([source, destination]) => ({ source, destination, statusCode: 301 })),
      ...mergedPages.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      // Brochure page images rarely change: cache for a week, revalidate in the background.
      {
        source: '/brochures/:brochure/:dir(pages|hd|thumbnails)/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
      // Point search engines from each PDF to its landing page so the two do not compete.
      ...[
        ['/brochures/school-erp/edubridge-school-erp-brochure.pdf', '/school-erp-brochure'],
        ['/brochures/college-erp/edubridge-college-erp-software-brochure.pdf', '/college-erp-brochure'],
      ].map(([source, page]) => ({
        source,
        headers: [
          { key: 'Link', value: `<https://www.edubridgeerp.in${page}>; rel="canonical"` },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
        ],
      })),
    ];
  },
  async rewrites() {
    return [{ source: "/website-enquiry-api", destination: "/api/website-enquiry" }];
  },
};

export default function config(phase) {
  return {
    ...nextConfig,
    // Production builds must not replace a running dev server's manifests.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  };
}
