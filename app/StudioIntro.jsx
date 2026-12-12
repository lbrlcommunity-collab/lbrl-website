'use client'
import Image from 'next/image'
import { useEffect, useState } from 'react'

// The same LBRL lettering used on the shop. The contours can be drawn
// independently while the solid ink settles behind them.
const lettering = [
  'M51 6H71L28.5 116H81.5L73.5 135H1Z',
  'M91 6H134C151 7 166 23 168 40H207L199.5 59H168.5C167 72 159 83 150 88.5C160 123 131 155 94 155.5H65L73.5 137.5H91C117 137.5 138 116 132.5 95.5H61L64.5 79H83.5L99 39H117L109 63H139C147 63 151 54 150.5 46C150.5 34 139 24.5 130 24.5H83.5Z',
  'M173 6L222 5C244 5 259 22 258 41C258 61 243 76 225 80V96C225 123 242 141 266 141C282 141 293 134 300 120.5H321C312 144 291 159 266 159C233 159 206 136 206 99V81.5H195.5L166.5 155.5H145C160 123 174 86 184 56H202L199.5 62H215C229 62 239 53 239 40C239 30 231 24.5 221 24.5H184Q180 15 173 6Z',
  'M283 1H304.5L269 86.5H340L331 105.5H239Z',
]

export default function StudioIntro({ photo, sizes, onSkip }) {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    if (!visible) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const dismiss = () => { onSkip(true); setVisible(false) }
    if (motion.matches || location.hash || window.scrollY > 0 || document.hidden) {
      dismiss()
      return
    }
    const inputs = ['pointerdown', 'keydown', 'wheel', 'scroll', 'focusin', 'touchstart', 'pagehide']
    const timer = window.setTimeout(() => setVisible(false), 2100)
    inputs.forEach(type => window.addEventListener(type, dismiss, { passive: true }))
    motion.addEventListener('change', dismiss)
    return () => {
      window.clearTimeout(timer)
      inputs.forEach(type => window.removeEventListener(type, dismiss))
      motion.removeEventListener('change', dismiss)
    }
  }, [visible, onSkip])
  if (!visible) return null

  return (
    <div className="brand-intro" aria-hidden="true" onAnimationEnd={event => {
      if (event.target === event.currentTarget && event.animationName === 'lbrl-intro-exit') setVisible(false)
    }}>
      <div className="intro-negative">
        <div className="intro-print">
          <Image src={photo} sizes={sizes} width={900} height={1080} alt="" priority />
          {/* Follow the negative space in the actual shoulder photograph. */}
          <svg viewBox="0 0 572 534" className="intro-contours" fill="none" focusable="false">
            <path pathLength="1" d="M134 148 Q160 111 188 128 Q220 143 258 184"/>
            <path pathLength="1" d="M153 120 C180 94 191 89 209 102 Q235 120 272 176"/>
            <path pathLength="1" d="M202 229 Q229 243 252 262"/>
            <path pathLength="1" d="M141 322 Q169 323 188 349 C215 316 270 354 295 397"/>
            <path pathLength="1" d="M195 413 C238 397 280 416 306 464"/>
          </svg>
        </div>
      </div>
      <span className="intro-coordinate">LBRL / VANCOUVER, WA</span>
      <div className="intro-signature">
        <svg viewBox="-1 -1 343 162" className="intro-wordmark" focusable="false">
          {lettering.map(d => <path key={d} pathLength="1" d={d} />)}
        </svg>
        <div className="intro-subtitle"><span>TATTOO STUDIO</span></div>
      </div>
      <span className="intro-colophon">BODY / FORM / FLOW</span>
    </div>
  )
}
