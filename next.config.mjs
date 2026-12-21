/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: { dangerouslyAllowSVG: true, contentDispositionType: 'attachment', contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;" },
  experimental: {
    // Keep visited routes in the client router cache, so going back is instant.
    staleTimes: { dynamic: 300, static: 300 },
  },
};

export default nextConfig;
