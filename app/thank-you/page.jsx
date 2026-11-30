import { SiteHeader, SiteFooter } from '../SiteChrome'
import { studio } from '../../lib/studioPolicies'

export const metadata = {title:'Thank you | LBRL Tattoo Studio',robots:{index:false,follow:false}}
export default function ThankYou() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="confirmation">
        <div className="page-heading"><p className="eyebrow">LBRL / Next steps</p><h1>Thank you for reaching out.</h1><p className="body-copy">If you have submitted an inquiry, I aim to review it within 1–3 business days. Consultations are free, and tattoo appointments are confirmed separately after we agree on your project and arrange your deposit.</p></div>
        <div className="panel"><h3>What happens next</h3><ol className="body-copy" style={{listStyle:'decimal',paddingLeft:22}}><li>I review your idea and references.</li><li>We arrange a consultation if appropriate.</li><li>We agree on the project, schedule and deposit.</li></ol></div>
        <div className="actions"><a className="button primary" href="/">Back to LBRL ↗</a><a className="button outline" href={studio.booking}>Booking information</a></div>
        <p className="micro" style={{marginTop:22}}>Questions? <a className="text-link" href={'mailto:'+studio.email}>{studio.email}</a></p>
      </main>
      <SiteFooter />
    </>
  )
}
