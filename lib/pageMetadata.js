import { studio } from './studioPolicies'

export function pageMetadata({title, description, path, image, alt}) {
  const url = studio.url + path
  const images = [{url: new URL(image, studio.url).href, alt}]
  return {
    title, description,
    alternates: {canonical: url},
    openGraph: {type: 'website', siteName: studio.name, locale: 'en_US', url, title, description, images},
    twitter: {card: 'summary_large_image', title, description, images},
  }
}
