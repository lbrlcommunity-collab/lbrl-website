import Image from 'next/image'
import { SiteHeader, SiteFooter } from '../SiteChrome'
import { pageMetadata } from '../../lib/pageMetadata'
import { portfolioItems } from '../../lib/studioContent'
import { workGalleries, artistPath } from '../../lib/workGalleries'

export const metadata = pageMetadata({
  path: '/work', title: 'Tattoo Portfolio by Daniel Liberal | LBRL Tattoo Studio',
  description: 'Browse Daniel Liberal’s tattoo portfolio from his private studio in Vancouver, WA. Explore four galleries with full views and close details of original work.',
  image: '/portfolio/japanese/IMG_9844.jpeg', alt: 'Mask and blossoms at the nape',
})

export default function WorkPage() {
  return <>
    <SiteHeader />
    <main id="main-content" className="shell subpage">
      <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / Portfolio</nav>
      <div className="page-heading">
        <p className="eyebrow">Daniel Liberal · Vancouver, Washington</p>
        <h1>Tattoo portfolio.</h1>
        <p className="body-copy">Choose a style to see the whole piece and the details up close. Several photographs show the same tattoo from different angles.</p>
      </div>
      <div className="work-index">
        {workGalleries.map(({slug, name, cover}, index) => {
          const works = portfolioItems.filter(item => item.style === slug)
          return <a className="work-tile" href={'/work/'+slug} key={slug}>
            <Image src={cover} alt={works.find(item => item.image === cover).alt} width={600} height={600} sizes="(max-width: 650px) 90vw, (max-width: 1200px) 43vw, 530px" priority={index===0} />
            <div><h2>{name}</h2><span>{works.length} photographs ↗</span></div>
          </a>
        })}
      </div>
      <div className="actions after-grid"><a className="button outline" href={artistPath}>Meet Daniel Liberal ↗</a><a className="button primary" href="/booking">Request a consultation ↗</a></div>
    </main>
    <SiteFooter />
  </>
}
