import Image from 'next/image'
import { SiteHeader, SiteFooter } from '../../SiteChrome'
import { pageMetadata } from '../../../lib/pageMetadata'
import { studio } from '../../../lib/studioPolicies'
import { artistPath } from '../../../lib/workGalleries'

export const metadata = pageMetadata({
  path: artistPath, title: 'Daniel Liberal, Tattoo Artist in Vancouver, WA | LBRL',
  description: 'Meet Daniel González Liberal, the artist behind LBRL Tattoo Studio. Raised in Puerto Rico, he designs custom sleeves and large-scale tattoos in Vancouver, WA.',
  image: '/Dany 3.PNG', alt: 'Daniel Liberal working in his studio',
})

export default function ArtistPage() {
  const url = studio.url + artistPath
  const profile = {
    '@context':'https://schema.org', '@type':'ProfilePage', '@id':url, url,
    mainEntity:{'@type':'Person', '@id':studio.url+'/#daniel-liberal', name:'Daniel Liberal',
      alternateName:'Daniel González Liberal', url, jobTitle:'Tattoo artist', image:new URL('/Dany 3.PNG',studio.url).href,
      worksFor:{'@id':studio.url+'/#business'}, sameAs:[studio.instagram,'https://www.tattoodo.com/artists/Dani_lbrl']},
  }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(profile).replace(/</g,'\\u003c')}} />
    <SiteHeader />
    <main className="shell subpage" id="main-content">
      <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / Artist</nav>
      <div className="service-hero">
        <div className="page-heading">
          <p className="eyebrow">Artist &amp; owner · LBRL Tattoo Studio</p>
          <h1>Daniel Liberal.</h1>
          <p className="body-copy">Daniel González Liberal was born in Caracas and raised in Puerto Rico, where he learned to tattoo. He has been tattooing since 2013 and moved to Vancouver, Washington, in 2017. Today he works one-on-one with clients at his private studio.</p>
          <div className="actions"><a className="button primary" href="/work">Explore Daniel’s portfolio ↗</a></div>
        </div>
        <Image src="/Dany 3.PNG" alt="Daniel Liberal at work in his private tattoo studio" width={640} height={800} priority sizes="(max-width: 850px) 90vw, 480px" />
      </div>
      <section className="subsection"><h2>Designing for the body.</h2>
        <p className="body-copy">For a <a className="text-link" href="/tattoos/sleeves-vancouver-wa">custom sleeve</a>, Daniel looks at the arm both bent and at rest before deciding where the main subject belongs. In his <a className="text-link" href="/work/japanese">Japanese-inspired work</a>, a flower or a wave can carry the eye around a shoulder. In his <a className="text-link" href="/work/blackwork">blackwork</a>, the open skin between two dark shapes can do the same thing.</p>
        <p className="body-copy">His work has received recognition at tattoo conventions in New York and Portland. The portfolio includes different angles of the same pieces so you can see how they wrap.</p>
      </section>
      <section className="subsection"><h2>Meet Daniel at the studio.</h2>
        <p className="body-copy">{studio.name} is at {studio.address}. Visits are by appointment. Bring your references and an idea of the placement to your consultation.</p>
        <div className="actions"><a className="button primary" href="/booking">Request a free consultation ↗</a><a className="button outline" href={studio.directions}>Get directions ↗</a></div>
      </section>
    </main>
    <SiteFooter />
  </>
}
