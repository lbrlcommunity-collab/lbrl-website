'use client'
import Image from 'next/image'

import { useRef, useState } from 'react'
import StudioIntro from './StudioIntro'
import { PhotoDialog } from './PhotoArchive'
import { portfolioItems } from '../lib/studioContent'
import { studio } from '../lib/studioPolicies'

// Existing studio photographs, not stock or generated replacement art.
const selectedWork = [
  { path: '/portfolio/blackwork/IMG_4430.webp', label: 'Blackwork', detail: 'Anatomical flow' },
  { path: '/portfolio/japanese/IMG_9844.jpeg', label: 'Neo-Japanese', detail: 'Neck composition' },
  { path: '/portfolio/ornamental/IMG_0735.webp', label: 'Ornamental', detail: 'Leg composition' },
  { path: '/portfolio/floral/IMG_1222.jpeg', label: 'Botanical', detail: 'Organic form' },
].map(work => ({ ...work, item: portfolioItems.find(item => item.image === work.path) })).filter(work => work.item)

const heroSizes = '(max-width: 760px) 90vw, (max-width: 1440px) 42vw, 610px'
const featuredPhotos = selectedWork.map(work => work.item)

export default function StudioHero({ onGuide }) {
  const [skipIntro, setSkipIntro] = useState(false)
  const [active, setActive] = useState(0)
  const [requested, setRequested] = useState(0)
  const [underlay, setUnderlay] = useState(null)
  const [enlarged, setEnlarged] = useState(null)
  const latest = useRef(0)
  const start = useRef(null)
  const dragged = useRef(false)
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

  function move(step) {
    select((latest.current + step + selectedWork.length) % selectedWork.length)
  }

  function finishGesture(event) {
    const origin = start.current
    start.current = null
    if (!origin || event.changedTouches.length !== 1) return
    const end = event.changedTouches[0]
    const dx = end.clientX - origin.x
    if (Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(end.clientY - origin.y) * 1.5) return
    dragged.current = true
    move(dx < 0 ? 1 : -1)
  }

  function showLoaded(index) {
    if (latest.current !== index || index === active) return
    setUnderlay(active)
    setActive(index)
  }

  return <>
    <StudioIntro photo={featuredPhotos[0].image} sizes={heroSizes} onSkip={setSkipIntro} />
    <section className="premium-hero" data-instant={skipIntro || undefined} aria-labelledby="hero-title">
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="shell hero-composition">
        <div className="hero-copy">
          <div className="hero-identity">
            <span className="eyebrow"><span className="dot" />PRIVATE TATTOO STUDIO</span>
            <span className="micro hero-place">VANCOUVER, WA</span>
          </div>
          <h1 id="hero-title"><span className="hero-index">CUSTOM TATTOOS BY DANIEL LIBERAL</span>{' '}<span className="hero-line"><span>Art that</span></span>{' '}<span className="hero-line"><span>becomes <em>you.</em></span></span></h1>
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
            <a className="exhibit-image" href={work.item.image} aria-haspopup="dialog"
              aria-label={'Enlarge ' + work.item.alt}
              onPointerDown={() => { dragged.current = false }}
              onTouchStart={event => {
                const touch = event.touches[0]
                start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
              }}
              onTouchCancel={() => { start.current = null }}
              onTouchEnd={finishGesture}
              onKeyDown={event => {
                if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
                event.preventDefault()
                move(event.key === 'ArrowRight' ? 1 : -1)
              }}
              onClick={event => {
                if (dragged.current && event.detail) {
                  event.preventDefault()
                  dragged.current = false
                  return
                }
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !window.HTMLDialogElement?.prototype.showModal) return
                event.preventDefault()
                setEnlarged(active)
              }}>
              {layers.map(index => {
                const photo = selectedWork[index].item
                const isFront = index === active
                return <Image key={photo.image} className={isFront ? 'exhibit-front' : index === underlay ? 'exhibit-underlay' : 'exhibit-pending'}
                  sizes={heroSizes}
                  src={photo.image} alt={isFront ? photo.alt : ''} aria-hidden={!isFront}
                  width={900} height={1080} priority={index === 0} loading={index === 0 ? undefined : 'eager'}
                  onLoad={() => showLoaded(index)} onError={() => { if (latest.current === index) select(active) }} />
              })}
              <span className="enlarge-mark" aria-hidden="true">+</span>
            </a>
            <figcaption className="exhibit-caption" aria-live="polite">
              <div key={work.path}><span className="eyebrow">{work?.label || 'Original work'}</span><strong>{work?.detail || 'Custom tattoo'}</strong></div>
              <span className="exhibit-mark" aria-hidden="true">L.</span>
              <div className="exhibit-links">
                <a className="exhibit-gallery-link" href={'/work/' + work.item.style} aria-label={'View ' + work.label + ' portfolio'}>
                  <span>View portfolio ↗</span>
                </a>
                <a className="exhibit-reference" href={studio.booking + '?reference=' + work.item.id + '#request'}>Use as reference ↗</a>
              </div>
            </figcaption>
          </figure>
          <div className="exhibit-selector" role="group" aria-label="Select featured tattoo">
            {selectedWork.map((entry,index) => (
              <button type="button" key={entry.path} aria-pressed={active === index} className={'exhibit-option ' + (active === index ? 'is-active' : '')} onClick={() => select(index)}>
                <Image className="exhibit-swatch" src={entry.item.image} alt="" width={48} height={48} sizes="48px" />
                <span><span className="exhibit-option-index">{String(index + 1).padStart(2, '0')}</span>{entry.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {enlarged !== null && <PhotoDialog photos={featuredPhotos} index={enlarged} onSelect={setEnlarged} />}
      <div className="shell hero-edition"><span>FORM. MOVEMENT. INTENTION.</span><a href="#portfolio">SCROLL TO DISCOVER ↓</a></div>
    </section>
  </>
}
