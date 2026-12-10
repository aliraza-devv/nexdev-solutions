/** @type {import('next').NextConfig} */
const nextConfig = {
  // /landing-page moved to root ("/") - these keep any existing bookmarks,
  // shared links, or indexed search results pointing at the old paths
  // working instead of 404ing.
  async redirects() {
    return [
      // The qualification step was removed: every CTA goes straight to the
      // calendar. The /qualify page and /api/qualify code are kept in the repo,
      // so reverting is deleting this one entry (browsers cache a permanent
      // redirect, so returning visitors may need a hard refresh afterwards).
      {
        source: "/qualify",
        destination: "/book-call",
        permanent: true,
      },
      // The SYNC Method pages were removed. Old links and search results go to
      // the home page. A real 301: `permanent: true` would send a 308.
      {
        source: "/sync-method",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/sync-method-3d",
        destination: "/",
        statusCode: 301,
      },
      // The contact page (only ever "coming soon") was removed. Old links go to
      // the booking page. /landing-page/contact is listed first so it is a single
      // hop instead of a chain through the /landing-page rule below.
      {
        source: "/contact",
        destination: "/book-call",
        statusCode: 301,
      },
      {
        source: "/landing-page/contact",
        destination: "/book-call",
        statusCode: 301,
      },
      {
        source: "/landing-page",
        destination: "/",
        permanent: true,
      },
      {
        source: "/landing-page/:path*",
        destination: "/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.microlink.io',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
