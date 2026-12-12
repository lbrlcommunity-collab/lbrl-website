'use client'
import Image from 'next/image'

import { useEffect, useRef, useState } from 'react'
import { studio } from '../lib/studioPolicies'

const links = [
  ['Work', '/work'],
  ['Philosophy', '/#about'],
  ['Process', '/#process'],
  ['Pricing', '/#pricing'],
  ['FAQ', '/#faqs'],
  ['Shop', studio.shop],
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  const header = useRef(null)
  useEffect(() => {
    if (!open) return
    function closeOutside(event) {
      if (!header.current?.contains(event.target)) setOpen(false)
    }
    function dismiss(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 961px)')
    function reset() { if (desktop.matches) setOpen(false) }
    desktop.addEventListener('change', reset)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', dismiss)
    return () => {
      desktop.removeEventListener('change', reset)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', dismiss)
    }
  }, [open])
  return (
    <header className="site-header" ref={header} onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <div className="shell header-inner">
        <a className="brand" href="/" aria-label="LBRL home">
          <Image src="/Tribal Logo.jpg" alt="" width="40" height="40" />
          <span>LBRL<small>TATTOO STUDIO</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([name, url]) => <a key={url} href={url}>{name}{url === studio.shop && <span aria-hidden="true"> ↗</span>}</a>)}
        </nav>
        <a className="button primary header-cta" href={studio.booking}>Request consultation <span aria-hidden="true">↗</span></a>
        <a className="mobile-shop" href={studio.shop}>Shop <span aria-hidden="true">↗</span></a>
        <button ref={menuButton} type="button" className="button outline menu-toggle" aria-expanded={open} aria-controls={open ? 'mobile-nav' : undefined} onClick={() => setOpen(v => !v)}>
          {open ? 'Close ×' : 'Menu +'}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="shell mobile-nav" aria-label="Mobile navigation">
          {links.map(([name, url]) => <a key={url} href={url} onClick={() => setOpen(false)}>{name} ↗</a>)}
          <a className="button primary" href={studio.booking} onClick={() => setOpen(false)}>Request a consultation ↗</a>
        </nav>
      )}
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <a className="brand" href="/"><Image src="/Tribal Logo.jpg" alt="" width="40" height="40" /><span>LBRL<small>TATTOO STUDIO</small></span></a>
          <p className="body-copy">Original art. Designed for the body.<br />Vancouver, WA · By appointment only</p>
        </div>
        <div className="footer-links">
          <p className="eyebrow">Studio</p>
          <a href={studio.booking}>Free consultation</a>
          <a href="/work">Tattoo portfolio</a>
          <a href="/artist/daniel-liberal">Meet Daniel Liberal</a>
          <a href={studio.shop}>Procreate brushes ↗</a>
          <a href="/#pricing">Pricing &amp; policies</a>
          <a href={studio.release} target="_blank" rel="noopener noreferrer">Existing clients · Release form ↗</a>
        </div>
        <div className="footer-links">
          <p className="eyebrow">Connect</p>
          <a href={'tel:' + studio.phone}>Call (360) 901-0636</a>
          <a href={'mailto:' + studio.email}>{studio.email}</a>
          <a href={studio.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
          <a href={studio.facebook} target="_blank" rel="noopener noreferrer">Facebook ↗</a>
          <a href={studio.directions}>Directions to {studio.address} ↗</a>
          <a href={studio.google} target="_blank" rel="noopener noreferrer">Google reviews ↗</a>
        </div>
      </div>
      <div className="shell footer-end"><span>© LBRL Tattoo Studio · Daniel Liberal</span><span>VANCOUVER / WA / USA</span></div>
    </footer>
  )
}
