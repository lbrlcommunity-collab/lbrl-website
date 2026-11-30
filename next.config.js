/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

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
        destination: '/#portfolio',
        permanent: true,
      },
      {
        source: '/about-1',
        destination: '/#about',
        permanent: true,
      },
      // Route to Wix booking site
      {
        source: '/release-form',
        destination: 'https://book.lbrltattoos.com/release-form',
        permanent: true,
      },
      // Route old booking calendar to the studio booking page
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
