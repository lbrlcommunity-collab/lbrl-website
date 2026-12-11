'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { portfolioItems } from '../../lib/studioContent'
import { studio } from '../../lib/studioPolicies'

export default function BookingReference() {
  const [item, setItem] = useState(null)
  const [feedback, setFeedback] = useState('')
  const link = useRef(null)
  useEffect(() => {
    function readReference() {
      const id = new URLSearchParams(window.location.search).get('reference')
      setItem(portfolioItems.find(photo => String(photo.id) === id) ?? null)
      setFeedback('')
    }
    readReference()
    window.addEventListener('popstate', readReference)
    return () => window.removeEventListener('popstate', readReference)
  }, [])
  if (!item) return null
  const path = '/work/' + item.style + '#photo-' + item.id
  async function copyReference() {
    try {
      await navigator.clipboard.writeText(studio.url + path)
      setFeedback('Reference link copied.')
    } catch {
      setFeedback('Use the photo link below to copy its address.')
      link.current?.focus()
    }
  }

  return <aside className="booking-reference" aria-label="Selected portfolio reference">
    <Image src={item.image} alt="" width={120} height={145} sizes="80px"/>
    <div><h3>Your portfolio reference</h3><p>{item.alt}</p>
      <p>Include this link in your inquiry if you’d like to discuss this piece with Dani.</p>
      <div className="ref-actions"><button className="button outline" onClick={copyReference}>Copy reference link</button>
        <a className="text-link" ref={link} href={path}>View photo in portfolio ↗</a></div>
      <span role="status">{feedback}</span>
    </div>
  </aside>
}
