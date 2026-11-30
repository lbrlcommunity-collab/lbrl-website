import BookingForm from './BookingForm'
import { SiteHeader, SiteFooter } from '../SiteChrome'
import { PriceGrid, FAQList } from '../StudioInfo'
import { consultationPolicy, eligibilityPolicy, processSteps } from '../../lib/studioPolicies'

export const metadata = {
  title:'Request a Free Tattoo Consultation | LBRL Tattoo Studio',
  description:'Start a custom tattoo project in Vancouver, WA. Learn about consultations, pricing and booking at LBRL Tattoo Studio.',
  alternates:{canonical:'https://www.lbrltattoos.com/booking'},
  openGraph:{title:'Request a Free Tattoo Consultation | LBRL',url:'https://www.lbrltattoos.com/booking'},
}

export default function BookingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="shell subpage booking-page">
        <div className="page-heading booking-heading">
          <p className="eyebrow">LBRL / Start a project</p>
          <h1>Something <em>yours.</em></h1>
          <p className="body-copy">{consultationPolicy} Share your idea, placement, approximate size and the feeling you want your tattoo to have.</p>
          <div className="actions">
            <a className="button primary" href="#request">Request a consultation ↓</a>
            <a className="button outline" href="/#portfolio">Explore the work ↗</a>
          </div>
        </div>
        <section id="request" className="subsection">
          <p className="eyebrow">01 / Your idea</p>
          <h2>Tell me about your tattoo.</h2>
          <p className="body-copy">Have your references and a clear photo of the area ready. {eligibilityPolicy} Please do not submit medical records or ID documents through the inquiry form.</p>
          <BookingForm />
        </section>
        <section className="subsection">
          <p className="eyebrow">02 / The process</p>
          <h2>From idea to skin.</h2>
          <div className="process-grid">{processSteps.map(s => <article className="panel" key={s.number}><p className="large-index">{s.number}</p><h3>{s.title}</h3><p className="body-copy">{s.desc}</p></article>)}</div>
        </section>
        <section className="subsection">
          <p className="eyebrow">03 / Investment</p><h2>Pricing &amp; deposits.</h2>
          <p className="body-copy">These are general rates. We'll discuss your specific project before booking.</p>
          <PriceGrid />
        </section>
        <section className="subsection"><p className="eyebrow">04 / Good to know</p><h2>Before booking.</h2><FAQList /></section>
      </main>
      <SiteFooter />
    </>
  )
}
