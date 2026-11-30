import { priceCards, faqs } from '../lib/studioPolicies'

export function PriceGrid() {
  return (
    <div className="price-grid">
      {priceCards.map(card => (
        <article className={'panel ' + (card.key === 'large' ? 'featured' : '')} key={card.key}>
          <p className="eyebrow">{card.title}</p>
          <p className="price">{card.price}<small>{card.unit}</small></p>
          <p className="deposit">{card.deposit}</p>
          <p className="body-copy">{card.description}</p>
        </article>
      ))}
    </div>
  )
}

export function FAQList() {
  return (
    <div className="faq-list">
      {faqs.map(({q,a}) => (
        <details key={q}>
          <summary>{q}<span aria-hidden="true">+</span></summary>
          <p className="body-copy">{a}</p>
        </details>
      ))}
    </div>
  )
}
