'use client'
import Image from 'next/image'

import { useRef, useState } from 'react'
import StudioIntro from './StudioIntro'
import { portfolioItems } from '../lib/studioContent'
import { studio } from '../lib/studioPolicies'

// Existing studio photographs, not stock or generated replacement art.
const selectedWork = [
  { path: '/portfolio/japanese/IMG_9844.jpeg', label: 'Neo-Japanese', detail: 'Neck composition' },
  { path: '/portfolio/blackwork/IMG_4430.webp', label: 'Blackwork', detail: 'Anatomical flow' },
  { path: '/portfolio/ornamental/IMG_0735.webp', label: 'Ornamental', detail: 'Leg composition' },
  { path: '/portfolio/floral/IMG_1222.jpeg', label: 'Botanical', detail: 'Organic form' },
].map(work => ({ ...work, item: portfolioItems.find(item => item.image === work.path) })).filter(work => work.item)

export default function StudioHero({ onGuide }) {
  const [active, setActive] = useState(0)
  const [requested, setRequested] = useState(0)
  const [underlay, setUnderlay] = useState(null)
  const latest = useRef(0)
  const work = selectedWork[active]
  const layers = [...new Set([underlay, active, requested])].filter(index => index !== null)

  function select(index) {
    latest.current = index
    setRequested(index)
    if (index === underlay) {
      setUnderlay(active)
      setActive(index)
    }
  }

  function showLoaded(index) {
    if (latest.current !== index || index === active) return
    setUnderlay(active)
    setActive(index)
  }

  return (
    <section className="premium-hero" aria-labelledby="hero-title">
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="shell hero-composition">
        <div className="hero-copy">
          <div className="hero-identity">
            <span className="eyebrow"><span className="dot" />PRIVATE TATTOO STUDIO</span>
            <span className="micro hero-place">VANCOUVER, WA</span>
          </div>
          <h1 id="hero-title"><span className="hero-index">CUSTOM TATTOOS BY DANIEL LIBERAL</span><span className="hero-line">Art that</span><span className="hero-line">becomes <em>you.</em></span></h1>
          <span className="hero-rule" aria-hidden="true" />
          <p className="hero-description">Daniel Liberal designs custom sleeves, back pieces and large-scale tattoos around the way your body moves. Visit his private studio in Vancouver, Washington, by appointment.</p>
          <div className="actions hero-actions">
            <a className="button primary" href={studio.booking}>Start your project <span aria-hidden="true">↗</span></a>
            <a className="button outline" href="#portfolio">Explore the work <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-bottom">
            <p className="micro">Complimentary consultations<br />By appointment only</p>
            <button type="button" className="text-link guide-link" onClick={onGuide}>How I work ↗</button>
          </div>
        </div>
        <div className="hero-exhibit">
          <div className="exhibit-top"><span>SELECTED WORK / LBRL</span><span>{String(active + 1).padStart(2,'0')} — {String(selectedWork.length).padStart(2,'0')}</span></div>
          <figure className="exhibit-figure">
            <div className="exhibit-image">
              {layers.map(index => {
                const photo = selectedWork[index].item
                const isFront = index === active
                return <Image key={photo.image} className={isFront ? 'exhibit-front' : index === underlay ? 'exhibit-underlay' : 'exhibit-pending'}
                  sizes="(max-width: 760px) 94vw, (max-width: 1300px) 44vw, 620px"
                  src={photo.image} alt={isFront ? photo.alt : ''} aria-hidden={!isFront}
                  width={900} height={1080} priority={index === 0} loading={index === 0 ? undefined : 'eager'}
                  onLoad={() => showLoaded(index)} onError={() => { if (latest.current === index) select(active) }} />
              })}
            </div>
            <figcaption className="exhibit-caption" aria-live="polite">
              <div><span className="eyebrow">{work?.label || 'Original work'}</span><strong>{work?.detail || 'Custom tattoo'}</strong></div>
              <a className="exhibit-gallery-link" href={'/work/' + work.item.style} aria-label={'View ' + work.label + ' portfolio'}>
                <StudioIntro /><span>View portfolio ↗</span>
              </a>
            </figcaption>
          </figure>
          <div className="exhibit-selector" role="group" aria-label="Select featured tattoo">
            {selectedWork.map((entry,index) => (
              <button type="button" key={entry.path} aria-pressed={active === index} className={'exhibit-option ' + (active === index ? 'is-active' : '')} onClick={() => select(index)}>
                <Image className="exhibit-swatch" src={entry.item.image} alt="" width={48} height={48} sizes="48px" />
                <span>{entry.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="shell hero-edition"><span>FORM. MOVEMENT. INTENTION.</span><a href="#portfolio">SCROLL TO DISCOVER ↓</a></div>
    </section>
  )
}
