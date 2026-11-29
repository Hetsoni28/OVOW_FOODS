import type { NextConfig } from 'next';
import withPWAInit from '@ducanh2912/next-pwa';

const withPWA = withPWAInit({
  dest: 'public',
  cacheOnFrontEndNav: true,
  aggressiveFrontEndNavCaching: true,
  disable: process.env.NODE_ENV === 'development',
  workboxOptions: {
    disableDevLogs: true,
  },
});

const nextConfig: NextConfig = {
  // Allow mobile devices on the local network to load JS chunks
  allowedDevOrigins: [
    '192.168.1.10',
    '192.168.1.*',
    '192.168.*',
    '10.0.*',
  ],
  images: {
    // Sanity photos are resized by Sanity's CDN, not the Next.js server (see lib/imageLoader.ts)
    loader: 'custom',
    loaderFile: './lib/imageLoader.ts',
    // Serve modern formats (WebP/AVIF) for 30-50% smaller image files
    formats: ['image/avif', 'image/webp'],
    // Optimize Sanity CDN images automatically
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
    // Fix: Sanity CDN (cdn.sanity.io) resolves to an IPv6 NAT64 address (64:ff9b::)
    // which Next.js incorrectly flags as a private IP via SSRF protection.
    // This is a known false-positive — cdn.sanity.io is a legitimate public CDN.
    dangerouslyAllowLocalIP: true,
    // Cache optimized images for 1 year
    minimumCacheTTL: 31536000,
    // Common device widths for responsive images
    deviceSizes: [390, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 64, 128, 256, 384, 512],
  },
  // Compress all responses
  compress: true,
  // Enable React strict mode for better performance profiling
  reactStrictMode: false,
  // Silence Turbopack error caused by next-pwa injecting Webpack config
  turbopack: {},
  // Static media in /public isn't content-hashed, so cache for 30 days and
  // revalidate in the background rather than marking it immutable.
  async headers() {
    const mediaCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return ["/videos/:path*", "/images/:path*", "/logo/:path*", "/icons/:path*", "/og-image.jpg", "/noise.png"].map(
      (source) => ({ source, headers: mediaCache })
    );
  },
};

export default withPWA(nextConfig);
