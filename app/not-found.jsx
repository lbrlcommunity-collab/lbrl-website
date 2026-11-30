import { SiteHeader, SiteFooter } from './SiteChrome'
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="confirmation">
        <div className="page-heading"><p className="eyebrow">LBRL / 404</p><h1>Back to the drawing board.</h1><p className="body-copy">This page is no longer available. Explore the portfolio or start your own project.</p></div>
        <div className="actions"><a className="button primary" href="/">Return to LBRL ↗</a><a className="button outline" href="/booking">Booking information</a></div>
      </main>
      <SiteFooter />
    </>
  )
}
