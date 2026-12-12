/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Include the two-column mobile and three-column desktop portfolio widths.
  images: { imageSizes: [16, 32, 48, 64, 96, 128, 192, 256, 384, 432] },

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
