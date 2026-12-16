/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "gmeamarketing.online" }],
        destination: "https://www.gmeamarketing.online/:path*",
        permanent: true,
      },
    ];
  },
  // Serve original image files as plain <img> tags instead of using
  // Vercel's image optimization (which counts against the plan's limit).
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
