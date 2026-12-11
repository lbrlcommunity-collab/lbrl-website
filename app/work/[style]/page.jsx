import Image from 'next/image'
import PhotoArchive from '../../PhotoArchive'
import { notFound } from 'next/navigation'
import { SiteHeader, SiteFooter } from '../../SiteChrome'
import { blackworkSleevePath, workGalleries } from '../../../lib/workGalleries'
import { portfolioItems } from '../../../lib/studioContent'
import { studio } from '../../../lib/studioPolicies'
import { pageMetadata } from '../../../lib/pageMetadata'

export const dynamicParams = false
export function generateStaticParams() {
  return workGalleries.map(({slug}) => ({style: slug}))
}

function getGallery(style) {
  const gallery = workGalleries.find(item => item.slug === style)
  if (!gallery) notFound()
  return gallery
}

export function generateMetadata({params}) {
  const gallery = getGallery(params.style)
  const cover = portfolioItems.find(item => item.image === gallery.cover)
  return pageMetadata({
    path: '/work/'+gallery.slug, title: gallery.name+' Tattoo Portfolio | Daniel Liberal, Vancouver WA',
    description: gallery.description, image: cover.image, alt: cover.alt,
  })
}

export default function StyleGallery({params}) {
  const gallery = getGallery(params.style)
  const photos = portfolioItems.filter(item => item.style === gallery.slug)
  const url = studio.url+'/work/'+gallery.slug
  const graph = [
    {'@type':'CollectionPage', '@id':url, url, name:gallery.name+' tattoo portfolio', description:gallery.description,
      author:{'@id':studio.url+'/#daniel-liberal'}, isPartOf:{'@id':studio.url+'/#website'},
      primaryImageOfPage:new URL(gallery.cover,studio.url).href},
    {'@type':'BreadcrumbList', itemListElement:[['Home','/'],['Tattoo portfolio','/work'],[gallery.name,'/work/'+gallery.slug]].map(([name, path], i) => ({
      '@type':'ListItem', position:i+1, name, item:studio.url+path,
    }))},
  ]
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}} />
    <SiteHeader />
    <main id="main-content" className="shell subpage">
      <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/work">Portfolio</a> / {gallery.name}</nav>
      <div className="page-heading">
        <p className="eyebrow">Daniel Liberal · Vancouver, WA</p>
        <h1>{gallery.name} tattoo portfolio.</h1><p className="body-copy">{gallery.description}</p>
        <div className="actions"><a className="text-link" href={'/tattoos/'+gallery.service}>Planning a {gallery.name.toLowerCase()} tattoo ↗</a><a className="text-link" href="/booking">Request a consultation ↗</a></div>
      </div>
      {gallery.slug==='blackwork' && <p className="body-copy"><a className="text-link" href={blackworkSleevePath}>Featured project · A negative space sleeve in three views ↗</a></p>}
      <PhotoArchive photos={photos}><div className="work-photos">{photos.map(({id,image,alt}, index) =>
        <figure key={id} id={'photo-'+id}><a data-photo="" aria-haspopup="dialog" href={image} aria-label={'Open full photograph: '+alt}>
          <Image src={image} alt={alt} width={640} height={800} sizes="(max-width: 650px) 90vw, (max-width: 900px) 43vw, (max-width: 1250px) 29vw, 360px" priority={index===0} />
        </a><figcaption>{alt}</figcaption></figure>
      )}</div></PhotoArchive>
      <nav className="actions after-grid" aria-label="Other tattoo portfolios">
        {workGalleries.filter(item=>item.slug!==gallery.slug).map(item => <a className="button outline" href={'/work/'+item.slug} key={item.slug}>{item.name} portfolio ↗</a>)}
      </nav>
    </main>
    <SiteFooter />
  </>
}
