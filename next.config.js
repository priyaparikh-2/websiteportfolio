/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }]
  },
  async rewrites() {
    // Place by PCP procurement desk site, a static page in public/place
    return [{ source: "/place", destination: "/place/index.html" }];
  }
};
module.exports = nextConfig;
