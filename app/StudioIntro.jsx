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
    if (!visible) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || location.hash || window.scrollY > 0) {
      setVisible(false)
      return
    }
    // The first gesture goes straight to the page, including during the intro.
    const dismiss = () => setVisible(false)
    const inputs = ['pointerdown', 'keydown', 'wheel', 'scroll', 'focusin', 'touchstart']
    const timer = window.setTimeout(dismiss, 1500)
    inputs.forEach(type => window.addEventListener(type, dismiss, { passive: true }))
    motion.addEventListener('change', dismiss)
    return () => {
      window.clearTimeout(timer)
      inputs.forEach(type => window.removeEventListener(type, dismiss))
      motion.removeEventListener('change', dismiss)
    }
  }, [visible])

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
