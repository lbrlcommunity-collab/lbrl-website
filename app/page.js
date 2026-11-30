import Script from 'next/script'
import LBRLWebsite from './LBRLWebsite'
import { faqs, studioPolicy } from '../lib/studioPolicies'

export const metadata = {
  title: 'Custom Tattoo Studio in Vancouver, WA | LBRL Tattoo Studio',
  description: 'Custom Japanese-inspired, blackwork, ornamental and floral tattoos, plus full sleeves in Vancouver, Washington. Explore original work by Daniel Liberal at LBRL.',
  alternates: { canonical: 'https://www.lbrltattoos.com/' },
  openGraph: {
    title: 'Custom Tattoo Studio in Vancouver, WA | LBRL',
    description: 'Explore custom large-scale tattoos, sleeves, Japanese-inspired, blackwork, ornamental and floral designs in Vancouver, WA.',
    url: 'https://www.lbrltattoos.com/',
  },
}

// ========== LOCAL BUSINESS SCHEMA ==========
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://www.lbrltattoos.com/#business',
  additionalType: 'https://schema.org/TattooParlor',
  name: 'LBRL Tattoo Studio',
  alternateName: 'LBRL Tattoos',
  description:
    'Multi-award winning custom tattoo studio specializing in Japanese, blackwork, ornamental, and botanical fine line tattoos. Body Harmony approach designs each piece to flow with your natural anatomy.',
  url: 'https://www.lbrltattoos.com',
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
  image: 'https://www.lbrltattoos.com/Tribal%20Logo.jpg',
  priceRange: '$$-$$$',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Friday', 'Sunday'],
      opens: '10:00',
      closes: '17:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Friday', 'Sunday'],
      opens: '18:00',
      closes: '22:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Monday', 'Tuesday'],
      opens: '10:00',
      closes: '17:00',
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Custom Tattoo Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Large-Scale Custom Tattoo (Sleeves, Back Pieces)' },
        priceCurrency: 'USD',
        price: String(studioPolicy.hourlyRate),
        priceSpecification: { '@type': 'UnitPriceSpecification', price: String(studioPolicy.hourlyRate), priceCurrency: 'USD', unitText: 'HOUR' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Medium Custom Tattoo' },
        priceCurrency: 'USD',
        price: String(studioPolicy.mediumMin),
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Small Custom Tattoo' },
        priceCurrency: 'USD',
        price: String(studioPolicy.smallMin),
      },
    ],
  },
  founder: {
    '@type': 'Person',
    name: 'Daniel Liberal',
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

// ========== FAQ SCHEMA ==========
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function Home() {
  return (
    <>
      <Script
        id="lbrl-local-business"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Script
        id="lbrl-faq"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <LBRLWebsite />
    </>
  )
}
