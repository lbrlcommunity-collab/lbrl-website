import BookingForm from './BookingForm'
import { consultationPolicy, eligibilityPolicy, priceCards, processSteps, faqs, STUDIO_EMAIL } from '../../lib/studioPolicies'
import styles from './booking.module.css'

export const metadata = {
  title: 'Request a Free Tattoo Consultation | LBRL Tattoo Studio',
  description: 'Start your custom tattoo project in Vancouver, WA. Learn about the free consultation, pricing, deposits and booking process at LBRL Tattoo Studio.',
  alternates: { canonical: 'https://www.lbrltattoos.com/booking' },
  openGraph: {
    title: 'Request a Free Tattoo Consultation | LBRL',
    description: 'Tell me about your tattoo idea. Explore the process, pricing and next steps.',
    url: 'https://www.lbrltattoos.com/booking',
  },
}

export default function BookingPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a href="/" className={styles.brand}><img src="/Tribal Logo.jpg" alt="" width="44" height="44" /><span>LBRL</span></a>
        <a href="/#portfolio" className={styles.link}>View portfolio</a>
      </header>
      <div className={styles.content}>
        <div className={styles.hero}>
          <p className={styles.eyebrow}>Private tattoo studio · Vancouver, WA</p>
          <h1>Let's start your project.</h1>
          <p className={styles.intro}>{consultationPolicy} Tell me what you have in mind, where it will go, and how you want it to feel.</p>
          <a href="#request" className={styles.primary}>Request a free consultation</a>
        </div>
        <section aria-labelledby="process-heading" className={styles.section}>
          <h2 id="process-heading">How it works</h2>
          <div className={styles.grid}>
            {processSteps.map(step => <article className={styles.card} key={step.number}><p className={styles.eyebrow}>{step.number}</p><h3>{step.title}</h3><p>{step.desc}</p></article>)}
          </div>
        </section>
        <section aria-labelledby="pricing-heading" className={styles.section}>
          <h2 id="pricing-heading">Investment in your art</h2>
          <p className={styles.intro}>These are general starting prices. We'll discuss your specific project before booking.</p>
          <div className={styles.prices}>
            {priceCards.map(card => <article className={styles.card} key={card.key}><p className={styles.eyebrow}>{card.title}</p><p className={styles.price}>{card.price}<small>{card.unit}</small></p><p className={styles.deposit}>{card.deposit}</p><p>{card.description}</p></article>)}
          </div>
        </section>
        <section id="request" aria-labelledby="request-heading" className={styles.section}>
          <h2 id="request-heading">Tell me about your tattoo</h2>
          <p className={styles.intro}>Have your idea, placement, approximate size, reference images, and a clear photo of the area ready. {eligibilityPolicy} Please do not submit medical records or identification documents through the inquiry form.</p>
          <BookingForm />
        </section>
        <section aria-labelledby="faq-heading" className={styles.section}>
          <h2 id="faq-heading">Before booking</h2>
          {faqs.map(({q,a}) => <details key={q} className={styles.faq}><summary>{q}</summary><p>{a}</p></details>)}
        </section>
        <footer className={styles.footer}>
          <a href="/" className={styles.link}>Back to LBRL</a>
          <a href={'mailto:' + STUDIO_EMAIL} className={styles.link}>{STUDIO_EMAIL}</a>
        </footer>
      </div>
    </main>
  )
}
