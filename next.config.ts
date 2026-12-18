import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [25, 50, 75, 90, 100],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.cdninstagram.com',
      },
      {
        protocol: 'https',
        hostname: '**.fbcdn.net',
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb',
    },
  },
  async redirects() {
    return [
      // Cover-up URL consolidation (301 to canonical /services/cover-up-tattoos/)
      {
        source: '/best-tattoo-cover-up-studio-london/',
        destination: '/services/cover-up-tattoos/',
        statusCode: 301,
      },
      {
        source: '/best-tattoo-cover-up-studio-london',
        destination: '/services/cover-up-tattoos/',
        statusCode: 301,
      },
      {
        source: '/styles/cover-ups/',
        destination: '/services/cover-up-tattoos/',
        statusCode: 301,
      },
      {
        source: '/styles/cover-ups',
        destination: '/services/cover-up-tattoos/',
        statusCode: 301,
      },
      // Canonical mapping from legacy /areas-we-serve/* to /areas/*
      {
        source: '/areas-we-serve/:slug/',
        destination: '/areas/:slug/',
        permanent: true,
      },
      // Legacy Blog Articles & Legal Routes
      {
        source: '/the-history-of-tattoos-from-ancient-traditions-to-modern-art/',
        destination: '/blog/the-history-of-tattoos-from-ancient-traditions-to-modern-art/',
        permanent: true,
      },
      {
        source: '/top-10-most-popular-tattoo-styles-in-2024-find-your-next-design-inspiration/',
        destination: '/blog/top-10-most-popular-tattoo-styles-in-2024-find-your-next-design-inspiration/',
        permanent: true,
      },
      {
        source: '/discover-the-diverse-tattoo-styles-at-angel-tattooz-in-london/',
        destination: '/blog/discover-the-diverse-tattoo-styles-at-angel-tattooz-in-london/',
        permanent: true,
      },
      {
        source: '/the-dark-side-of-laser-tattoo-removal-why-cover-ups-are-a-better-bet/',
        destination: '/blog/the-dark-side-of-laser-tattoo-removal-why-cover-ups-are-a-better-bet/',
        permanent: true,
      },
      {
        source: '/the-ultimate-guide-to-tattoo-aftercare-keeping-your-ink-fresh/',
        destination: '/blog/the-ultimate-guide-to-tattoo-aftercare-keeping-your-ink-fresh/',
        permanent: true,
      },
      {
        source: '/discover-the-ultimate-tattoo-experience-at-angel-tattooz/',
        destination: '/blog/discover-the-ultimate-tattoo-experience-at-angel-tattooz/',
        permanent: true,
      },
      {
        source: '/top-tattoo-styles-in-2026-find-your-next-design-inspiration/',
        destination: '/blog/top-tattoo-styles-in-2026-find-your-next-design-inspiration/',
        permanent: true,
      },
      {
        source: '/privacy/',
        destination: '/privacy-policy/',
        permanent: true,
      },
      {
        source: '/booking-terms/',
        destination: '/terms-of-service/',
        permanent: false,
      },
      {
        source: '/terms/',
        destination: '/terms-of-service/',
        permanent: true,
      },
      {
        source: '/terms-and-conditions/',
        destination: '/terms-of-service/',
        permanent: true,
      },
      // Core URL Aliases
      {
        source: '/about/',
        destination: '/about-us/',
        permanent: true,
      },
      {
        source: '/contact/',
        destination: '/contact-us/',
        permanent: true,
      },
      {
        source: '/booking/',
        destination: '/bookings/',
        permanent: true,
      },
      {
        source: '/payment/',
        destination: '/payments/',
        permanent: true,
      },
      {
        source: '/blogs/',
        destination: '/blog/',
        permanent: true,
      },
      {
        source: '/portfolio/',
        destination: '/gallery/',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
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
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://vitals.vercel-insights.com https://va.vercel-scripts.com https://www.googletagmanager.com https://www.youtube.com https://www.youtube-nocookie.com https://s.ytimg.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' blob: data: https://cdn.sanity.io https://images.unsplash.com https://i.ytimg.com https://*.cdninstagram.com https://*.fbcdn.net https://maps.gstatic.com https://*.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://www.google.com https://maps.google.com; connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com https://e1ur0uih.api.sanity.io https://cdn.sanity.io https://www.google-analytics.com; object-src 'none'; base-uri 'self';",
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
