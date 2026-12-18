/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  experimental: {
    // Keep visited routes in the client router cache, so going back is instant.
    staleTimes: { dynamic: 300, static: 300 },
  },
};

export default nextConfig;
