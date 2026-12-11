import Image from 'next/image'
import { blackworkSleevePath, workGalleries } from '../../../lib/workGalleries'
import PhotoArchive from '../../PhotoArchive'
import { notFound } from 'next/navigation'
import { tattooServices, getTattooService } from '../../../lib/tattooServices'
import { pageMetadata } from '../../../lib/pageMetadata'
import { studio } from '../../../lib/studioPolicies'
import { SiteHeader, SiteFooter } from '../../SiteChrome'

export const dynamicParams = false
export function generateStaticParams() { return tattooServices.map(({slug}) => ({slug})) }
export function generateMetadata({params}) {
  const s = getTattooService(params.slug)
  if (!s) return {title:'Tattoo Styles | LBRL',robots:{index:false}}
  const [image, alt] = s.images[0]
  return pageMetadata({title: s.title, description: s.description, path: '/tattoos/'+s.slug, image: '/portfolio/'+image, alt})
}

export default function TattooServicePage({params}) {
  const s = getTattooService(params.slug)
  if (!s) notFound()
  const [path,alt] = s.images[0]
  const gallery = workGalleries.find(item => item.service === s.slug)
  const url = studio.url + '/tattoos/' + s.slug
  const structured = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', '@id': url + '#service', url, name: s.short, description: s.description,
        provider: { '@id': studio.url + '/#business' }, areaServed: 'Vancouver, WA',
        image: s.images.map(([file]) => studio.url + '/portfolio/' + file) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: studio.url + '/' },
        { '@type': 'ListItem', position: 2, name: s.short, item: url },
      ] },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structured).replace(/</g, "\\u003c")}} />
      <SiteHeader />
      <main id="main-content" className="shell subpage">
        <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>{s.short}</span></nav>
        <div className="service-hero">
          <div className="page-heading">
            <p className="eyebrow">LBRL / Vancouver, WA</p>
            <h1>{s.short} in Vancouver, WA</h1><p className="body-copy">{s.lead}</p>
            <div className="actions"><a className="button primary" href={studio.booking}>Request a free consultation ↗</a></div>
          </div>
          <Image src={'/portfolio/'+path} alt={alt+' by Daniel Liberal'} width="620" height="496" sizes="(max-width: 850px) 90vw, 480px" priority/>
        </div>
        <section className="subsection">
          <p className="eyebrow">01 / Approach</p><h2>How I approach this work.</h2><p className="body-copy">{s.approach}</p>
          <div className="detail-grid">{s.details.map(([h,d],i) => <article className="panel" key={h}><p className="eyebrow" style={{marginBottom:12}}>0{i+1}</p><h3>{h}</h3><p className="body-copy">{d}</p></article>)}</div>
        </section>
        <section className="subsection">
          <p className="eyebrow">02 / Selected work</p><h2>Tattoo portfolio.</h2>
          <PhotoArchive photos={s.images.map(([file, alt]) => ({image: '/portfolio/' + file, alt}))}><div className="service-gallery">{s.images.map(([p,a])=><figure key={p}><a data-photo="" aria-haspopup="dialog" href={'/portfolio/'+p}><Image src={'/portfolio/'+p} alt={a} sizes="(max-width: 650px) 90vw, (max-width: 1200px) 44vw, 540px" width="480" height="600" loading="lazy" decoding="async"/></a><figcaption>{a}</figcaption></figure>)}</div></PhotoArchive>
          <div className="actions after-grid"><a className="button outline" href={gallery ? '/work/'+gallery.slug : '/work'}>{gallery ? 'Full '+gallery.name.toLowerCase()+' portfolio' : 'Explore all tattoo portfolios'} ↗</a>{['blackwork-vancouver-wa','sleeves-vancouver-wa'].includes(s.slug) && <a className="text-link" href={blackworkSleevePath}>See a negative space sleeve from three angles ↗</a>}</div>
        </section>
        <section className="subsection">
          <p className="eyebrow">03 / Your project</p><h2>{s.faq[0]}</h2><p className="body-copy">{s.faq[1]}</p>
          <div className="policy-panel"><div><h3>Start your custom tattoo.</h3><p className="body-copy">We'll discuss your idea, placement and composition in a free consultation.</p></div><a className="button primary" href={studio.booking}>Start a project ↗</a></div>
        </section>
        <section className="subsection"><p className="eyebrow">04 / Explore</p><h2>More tattoo styles.</h2><div className="actions">{tattooServices.filter(t=>t.slug!==s.slug).map(t=><a className="button outline" key={t.slug} href={'/tattoos/'+t.slug}>{t.short} ↗</a>)}</div></section>
      </main>
      <SiteFooter />
    </>
  )
}
