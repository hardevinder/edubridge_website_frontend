/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [{ source: "/website-enquiry-api", destination: "/api/website-enquiry" }];
  },
};

export default nextConfig;
