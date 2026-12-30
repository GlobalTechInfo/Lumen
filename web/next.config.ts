import type { NextConfig } from 'next';

// Security response headers live in vercel.json / netlify.toml: Next.js does
// not apply headers() from config when using `output: 'export'`.
const nextConfig: NextConfig = {
  // Static export: the same `out/` directory deploys anywhere static files
  // are served (Vercel, Netlify, Surge). No server features are used.
  output: 'export',
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
