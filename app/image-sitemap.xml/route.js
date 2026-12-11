import { workGalleries } from '../../lib/workGalleries'
import { portfolioItems } from '../../lib/studioContent'
import { studio } from '../../lib/studioPolicies'

export const dynamic = 'force-static'

function location(path) {
  return new URL(path, studio.url).href.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export function GET() {
  const entries = workGalleries.map(({slug}) => {
    const images = portfolioItems.filter(item => item.style === slug)
      .map(item => '<image:image><image:loc>'+location(item.image)+'</image:loc></image:image>')
    return '<url><loc>'+location('/work/'+slug)+'</loc>'+images.join('')+'</url>'
  })
  const xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'+entries.join('')+'</urlset>'
  return new Response(xml, {headers:{'Content-Type':'application/xml; charset=utf-8'}})
}
