/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  async headers() {
    return [{
      source: '/panel-dani/:path*',
      headers: [
        { key: 'Cache-Control', value: 'private, no-store, max-age=0' },
        { key: 'Referrer-Policy', value: 'no-referrer' },
        { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
        { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
      ],
    }]
  },

  async redirects() {
    return [
      // CRITICAL: Kill ghost /contact-me page showing wrong address (903 Main St)
      {
        source: '/contact-me',
        destination: '/#contact',
        permanent: true,
      },
      // Old Wix routes still indexed by Google
      {
        source: '/gallery',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/about-1',
        destination: '/artist/daniel-liberal',
        permanent: true,
      },
      // Route to Wix booking site
      {
        source: '/release-form',
        destination: 'https://book.lbrltattoos.com/release-form',
        permanent: true,
      },
      // Route old booking calendar to Tattoodo
      {
        source: '/booking-calendar/:path*',
        destination: '/booking',
        permanent: true,
      },
      // Catch any old Wix copy-of duplicate pages
      {
        source: '/copy-of-:path*',
        destination: '/',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
