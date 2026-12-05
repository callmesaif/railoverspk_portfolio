/** @type {import('next').NextConfig} */
const nextConfig = {
  // Automatically handles trailing slash removal globally without redirect loops
  trailingSlash: false,
  poweredByHeader: false,
  reactStrictMode: true,

  // ── Redirects — old URLs ko new pe bhejo ────────────────────────────
  async redirects() {
    return [
      // Old pages jo ab exist nahi karti
      { source: '/blog',               destination: '/blogs',    permanent: true },
      { source: '/vlogs',              destination: '/blogs',    permanent: true },
      { source: '/home',               destination: '/',         permanent: true },
      { source: '/community',          destination: '/',         permanent: true },
      { source: '/community/view',     destination: '/',         permanent: true },
      { source: '/heritage',           destination: '/about',    permanent: true },
      { source: '/schedule',           destination: '/reviews',  permanent: true },
      { source: '/planner',            destination: '/reviews',  permanent: true },
      { source: '/fares',              destination: '/refunds',  permanent: true },
      { source: '/support',            destination: '/contact',  permanent: true },
      { source: '/updates',            destination: '/blogs',    permanent: true },
      { source: '/gallery',            destination: '/',         permanent: true },

      // Old review slug format (named slugs)
      { source: '/reviews/mehran',      destination: '/reviews', permanent: true },
      { source: '/reviews/greenline',   destination: '/reviews', permanent: true },
      { source: '/reviews/karachi',     destination: '/reviews', permanent: true },
      { source: '/reviews/shalimar',    destination: '/reviews', permanent: true },
      { source: '/reviews/khybermail',  destination: '/reviews', permanent: true },
      { source: '/reviews/bolanmail',   destination: '/reviews', permanent: true },
      { source: '/reviews/pakbusiness', destination: '/reviews', permanent: true },
      { source: '/reviews/allamaiqbal', destination: '/reviews', permanent: true },
      { source: '/reviews/karakoram',   destination: '/reviews', permanent: true },
      { source: '/reviews/subakkharam', destination: '/reviews', permanent: true },

      // Wildcards
      { source: '/offers/:path*',       destination: '/',        permanent: true },
      { source: '/updates/:path*',      destination: '/blogs',   permanent: true },
    ];
  },

  // ── Image optimization ──────────────────────────────────────────────
  images: {
    formats: ['image/avif', 'image/webp'],
    // Include every quality used by next/image in the app (Next.js 16 allow-list).
    qualities: [60, 75, 85],
    deviceSizes: [360, 414, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    remotePatterns: [
      { protocol: 'https', hostname: 'i.ytimg.com'                    },
      { protocol: 'https', hostname: 'img.youtube.com'                },
      { protocol: 'https', hostname: 'images.unsplash.com'            },
      { protocol: 'https', hostname: 'firebasestorage.googleapis.com' },
      { protocol: 'https', hostname: 'i.ibb.co'                       },
      { protocol: 'https', hostname: 'ibb.co'                         },
    ],
  },

  // ── Compression ─────────────────────────────────────────────────────
  compress: true,

  // ── Headers — cache static assets aggressively ──────────────────────
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control',  value: 'on'                          },
          { key: 'X-Content-Type-Options',  value: 'nosniff'                     },
          { key: 'Referrer-Policy',         value: 'strict-origin-when-cross-origin' },
        ],
      },
      {
        // Cache fonts and static files for 1 year
        source: '/(.*)\\.(woff|woff2|ttf|eot|ico|svg|png|jpg|jpeg|webp|avif)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },

  // ── Experimental ────────────────────────────────────────────────────
  experimental: {
    optimizePackageImports: [
      '@tiptap/react',
      '@tiptap/pm',
      '@tiptap/starter-kit',
      'firebase/firestore',
      'firebase/auth',
    ],
  },
};

module.exports = nextConfig;