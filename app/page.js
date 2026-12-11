import LBRLWebsite from './LBRLWebsite'
import { studio, faqs } from '../lib/studioPolicies'

import { pageMetadata } from '../lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Custom Tattoo Studio in Vancouver, WA | LBRL Tattoo Studio',
  description: 'Explore custom tattoo sleeves, Japanese-inspired work, blackwork and botanical tattoos by Daniel Liberal in Vancouver, WA. View the portfolio or request a consultation.',
  path: '/', image: '/portfolio/japanese/IMG_9844.jpeg', alt: 'Neo-Japanese neck tattoo with a mask and cherry blossoms by Daniel Liberal',
})

// ========== LOCAL BUSINESS SCHEMA ==========
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'TattooParlor',
  '@id': 'https://www.lbrltattoos.com/#business',
  name: 'LBRL Tattoo Studio',
  alternateName: 'LBRL Tattoos',
  description:
    'Multi-award winning custom tattoo studio specializing in Japanese, blackwork, ornamental, and botanical fine line tattoos. Body Harmony approach designs each piece to flow with your natural anatomy.',
  url: studio.url + '/',
  telephone: '+1-360-901-0636',
  email: 'Liberaltattoos@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '9013 NE Hwy 99',
    addressLocality: 'Vancouver',
    addressRegion: 'WA',
    postalCode: '98665',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 45.6879,
    longitude: -122.6578,
  },
  logo: studio.url + '/Tribal%20Logo.jpg',
  image: [studio.url + '/portfolio/japanese/IMG_9844.jpeg', studio.url + '/portfolio/blackwork/IMG_4430.webp'],
  priceRange: '$$-$$$',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Custom Tattoo Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Large-Scale Custom Tattoo (Sleeves, Back Pieces)' },
        priceCurrency: 'USD',
        price: String(studio.hourlyRate),
        priceSpecification: { '@type': 'UnitPriceSpecification', price: String(studio.hourlyRate), priceCurrency: 'USD', unitText: 'HOUR' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Medium Custom Tattoo' },
        priceCurrency: 'USD',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: studio.mediumMin, maxPrice: studio.mediumMax, priceCurrency: 'USD' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Small Custom Tattoo' },
        priceCurrency: 'USD',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: studio.smallMin, maxPrice: studio.smallMax, priceCurrency: 'USD' },
      },
    ],
  },
  founder: {
    '@type': 'Person',
    '@id': studio.url + '/#daniel-liberal',
    name: 'Daniel Liberal',
    url: studio.url + '/artist/daniel-liberal',
    jobTitle: 'Lead Artist & Owner',
    knowsAbout: ['Japanese Tattoo', 'Blackwork', 'Ornamental Tattoo', 'Botanical Fine Line', 'Body Harmony Tattoo Design'],
    award: ['3rd Place Asian Category - Portland Tattoo Expo 2024', 'Award Winner - New York Tattoo Convention 2016'],
  },
  sameAs: [
    'https://www.instagram.com/danilbrl_tattoo/',
    'https://www.instagram.com/lbrltattoostudio/',
    'https://www.facebook.com/lbrltattoos',
    'https://www.tattoodo.com/Dani_lbrl',
  ],
}

const siteSchema = {
  '@context': 'https://schema.org', '@type': 'WebSite',
  '@id': studio.url + '/#website', url: studio.url + '/', name: studio.name,
  alternateName: 'LBRL Tattoos', publisher: { '@id': studio.url + '/#business' },
}

// ========== FAQ SCHEMA ==========
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({q,a}) => ({
    '@type': 'Question',
    name:q,
    acceptedAnswer:{'@type':'Answer',text:a},
  })),
}

export default function Home() {
  return (
    <>
      <script id="lbrl-website" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
      <script id="lbrl-local-business" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c") }} />
      <script id="lbrl-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <LBRLWebsite />
    </>
  )
}
