'use client'
import Image from 'next/image'

import { useEffect, useState } from 'react'

/**
 * A decorative 1.5-second brand entrance, not a loading gate.
 * CSS also hides the overlay if hydration is slow or JavaScript is unavailable.
 */
export default function StudioIntro() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false)
      return
    }
    const timer = window.setTimeout(() => setVisible(false), 1500)
    return () => window.clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="brand-intro" aria-hidden="true" onAnimationEnd={e => {
      if (e.target === e.currentTarget && e.animationName === 'lbrl-intro-exit') setVisible(false)
    }}>
      <span className="intro-coordinate">LBRL / VANCOUVER, WA</span>
      <div className="intro-center">
        <div className="intro-emblem">
          <svg viewBox="0 0 240 240" className="intro-geometry" fill="none">
            <circle className="intro-orbit" cx="120" cy="120" r="109" />
            <circle className="intro-orbit intro-orbit-inner" cx="120" cy="120" r="86" />
            <path className="intro-shape" d="M120 18 208 69 208 171 120 222 32 171 32 69Z M120 18 208 171 32 171Z M32 69 208 69 120 222Z" />
            <path className="intro-cross" d="M120 0V22M120 218V240M0 120H22M218 120H240" />
          </svg>
          <Image src="/Tribal Logo.jpg" alt="" width="88" height="88" />
        </div>
        <p className="intro-wordmark">LBRL</p>
        <p className="intro-subtitle">TATTOO STUDIO</p>
        <div className="intro-progress"><span /></div>
      </div>
      <span className="intro-signature">BODY / FORM / FLOW</span>
    </div>
  )
}
