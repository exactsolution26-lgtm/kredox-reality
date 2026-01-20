import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Image optimization enabled
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },

  // React strict mode enabled
  reactStrictMode: true,

  // Production optimizations
  productionBrowserSourceMaps: false, // Disable source maps for production

  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn'], // Keep error and warn logs
    } : false,
  },

  // Output configuration
  output: 'standalone',

  // Cache strategy - ISR (Incremental Static Regeneration) where applicable
  // Admin routes are excluded from caching
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          // HTTPS enforcement headers
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
        ],
      },
    ];
  },

  // Performance budget (warn on large bundles)
  // Note: Actual enforcement requires bundle analyzer plugin
  // This is a reminder to check bundle sizes
  experimental: {
    // Enable bundle size analysis in CI/CD
    // Use: ANALYZE=true npm run build
  },
};

// Performance budget limits (enforce in CI/CD)
export const PERFORMANCE_BUDGET = {
  maxBundleSize: 250 * 1024, // 250KB per JS bundle
  maxImagePayload: 500 * 1024, // 500KB total images per page
  maxTotalSize: 1000 * 1024, // 1MB total page weight
};

export default nextConfig;
