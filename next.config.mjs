/** @type {import('next').NextConfig} */

// Old URLs merged into a stronger page (permanent 308 redirects).
const mergedPages = [
  ['/exam-management', '/school-examination-management-software'],
  ['/exam-seating-plan-software', '/modules/exam-seating'],
  ['/ai-powered-school-erp', '/ai-school-management-software'],
  ['/erp-software-for-schools', '/school-erp'],
  ['/college-management-software', '/college-erp'],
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

export default nextConfig;
