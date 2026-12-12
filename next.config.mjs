import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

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
  ['/school-result-report-card-software', '/school-report-card-software'],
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
      ...mergedPages.map(([source, destination]) => ({ source, destination, permanent: true })),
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
