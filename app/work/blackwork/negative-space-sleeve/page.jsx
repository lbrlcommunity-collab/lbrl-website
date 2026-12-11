import Image from 'next/image'
import PhotoArchive from '../../../PhotoArchive'
import { SiteHeader, SiteFooter } from '../../../SiteChrome'
import { pageMetadata } from '../../../../lib/pageMetadata'
import { studio } from '../../../../lib/studioPolicies'
import { artistPath, blackworkSleevePath } from '../../../../lib/workGalleries'

const photos = [
  {file:'IMG_4430.webp', alt:'Full blackwork sleeve with a round opening at the shoulder and diagonal bands across the forearm'},
  {file:'IMG_4433.webp', alt:'Bent elbow showing two thin bands running across the upper arm toward the crease',
    caption:'With the elbow bent, two narrow lines remain visible across the outside of the upper arm.'},
  {file:'IMG_4435.webp', alt:'Side view of the curved shoulder design and the widening strip of open skin on the forearm',
    caption:'From the side, the open skin widens along the forearm before the black narrows again at the wrist.'},
]
const imagePath = file => '/portfolio/blackwork/'+file
const title = 'Negative Space Blackwork Sleeve'
const description = 'See a custom blackwork sleeve by Daniel Liberal in Vancouver, WA. Three angles show how bands of open skin follow the shoulder, elbow and wrist.'

export const metadata = pageMetadata({
  title: title+' by Daniel Liberal | LBRL Tattoo Studio', description, path:blackworkSleevePath,
  image:imagePath(photos[0].file), alt:photos[0].alt,
})

export default function BlackworkSleevePage() {
  const url = studio.url+blackworkSleevePath
  const crumbs = [['Home','/'],['Portfolio','/work'],['Blackwork','/work/blackwork'],['Negative space sleeve',blackworkSleevePath]]
  const graph = [
    {'@type':'VisualArtwork', '@id':url+'#tattoo', name:title, artform:'Tattoo', url, description,
      creator:{'@id':studio.url+'/#daniel-liberal'}, image:photos.map(photo=>studio.url+imagePath(photo.file))},
    {'@type':'BreadcrumbList', itemListElement:crumbs.map(([name,path],i)=>({
      '@type':'ListItem', position:i+1, name, item:studio.url+path,
    }))},
  ]
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}}/>
    <SiteHeader />
    <main id="main-content" className="shell subpage">
      <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/work">Portfolio</a> / <a href="/work/blackwork">Blackwork</a> / Negative space sleeve</nav>
      <PhotoArchive photos={photos.map(photo => ({image: imagePath(photo.file), alt: photo.alt}))}><article>
        <div className="service-hero">
          <div className="page-heading">
            <p className="eyebrow">Tattoo by <a href={artistPath}>Daniel Liberal</a> · Vancouver, WA</p>
            <h1>Negative space blackwork sleeve.</h1>
            <p className="body-copy">Look at the small circle of open skin near the shoulder. A thin line runs out from it across a much larger field of black. Farther down, the gaps widen into diagonal bands that wrap the forearm. Those changes in width give the eye a path from the shoulder to the wrist.</p>
          </div>
          <a data-photo="" aria-haspopup="dialog" href={imagePath(photos[0].file)}><Image src={imagePath(photos[0].file)} alt={photos[0].alt} width={640} height={800} sizes="(max-width:850px) 90vw, 480px" priority /></a>
        </div>
        <section className="subsection"><h2>How the sleeve moves.</h2>
          <p className="body-copy">With the arm hanging, the broad dark shapes line up along its length. Bending the elbow brings the thinner bands closer together. Compare the two views below, especially the distance between the lines just above the elbow.</p>
          <div className="service-gallery">{photos.slice(1).map(({file,alt,caption})=>
            <figure key={file}><a data-photo="" aria-haspopup="dialog" href={imagePath(file)}><Image src={imagePath(file)} alt={alt} width={540} height={675} sizes="(max-width:650px) 90vw, (max-width:1200px) 44vw, 540px" /></a><figcaption>{caption}</figcaption></figure>
          )}</div>
        </section>
      </article></PhotoArchive>
      <section className="subsection"><h2>Planning your own sleeve?</h2>
        <p className="body-copy">Bring a photo of your arm and any existing tattoos to the consultation. Daniel can walk through where you want solid black, which areas you want to leave open and how the design might continue around the elbow.</p>
        <div className="actions"><a className="button primary" href={studio.booking}>Request a sleeve consultation ↗</a><a className="button outline" href="/tattoos/sleeves-vancouver-wa">Explore custom sleeves ↗</a></div>
      </section>
    </main>
    <SiteFooter />
  </>
}
