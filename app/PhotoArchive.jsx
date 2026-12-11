'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { portfolioItems } from '../lib/studioContent'
import { studio } from '../lib/studioPolicies'

export function PhotoDialog({ photos, index, onSelect }) {
  const dialog = useRef(null)
  const touch = useRef(null)
  const current = photos[index]
  const reference = current && portfolioItems.find(item => item.image === current.image)
  const booking = reference ? studio.booking + '?reference=' + reference.id + '#request' : studio.booking
  const open = Boolean(current)
  useEffect(() => {
    const element = dialog.current
    if (open && !element.open) element.showModal()
    if (!open && element.open) element.close()
    touch.current = null
  }, [open])

  function move(offset) {
    onSelect((index + offset + photos.length) % photos.length)
  }
  function release(event) {
    const origin = touch.current
    touch.current = null
    if (!origin || event.pointerId !== origin.id) return
    const dx = event.clientX - origin.x
    const dy = event.clientY - origin.y
    if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) move(dx < 0 ? 1 : -1)
  }

  return <dialog ref={dialog} className="studio-dialog lightbox photo-room" aria-label="Enlarged tattoo portfolio"
    onClose={() => onSelect(null)} onClick={event => { if (event.target === dialog.current) dialog.current.close() }}
    onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowRight' ? 1 : -1)
      }
    }}>
    {current && <div className="dialog-body">
      <div className="photo-heading"><span className="eyebrow">Daniel Liberal · Portfolio</span>
        <span className="photo-count">{index + 1} / {photos.length}</span>
        <button className="icon-button" aria-label="Close photo" onClick={() => dialog.current.close()}>×</button>
      </div>
      <figure className="photo-figure">
        <div className="photo-stage" onPointerDown={event => {
          if (event.pointerType === 'touch' && event.isPrimary) touch.current = { id:event.pointerId, x:event.clientX, y:event.clientY }
          else touch.current = null
        }} onPointerCancel={() => { touch.current = null }} onPointerUp={release}>
          <Image key={current.image} src={current.image} alt={current.alt} fill draggable={false}
            quality={82} sizes="(max-width: 760px) 94vw, (max-width: 1160px) 85vw, 1000px" loading="eager" />
        </div>
        <figcaption aria-live="polite">{current.alt}</figcaption>
      </figure>
      <div className="photo-controls">
        <div role="group" aria-label="Browse photographs"><button className="icon-button" aria-label="Previous photo" onClick={() => move(-1)}>←</button>
          <button className="icon-button" aria-label="Next photo" onClick={() => move(1)}>→</button></div>
        <a className="text-link" href={current.image} target="_blank" rel="noopener noreferrer">Original image ↗</a>
        <a className="button primary" href={booking}>Request consultation ↗</a>
      </div>
    </div>}
  </dialog>
}

export default function PhotoArchive({ photos, children }) {
  const [index, setIndex] = useState(null)
  function openPhoto(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = event.target.closest('a[data-photo]')
    if (!link || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return
    const position = photos.findIndex(photo => photo.image === link.getAttribute('href'))
    if (position < 0) return
    event.preventDefault()
    setIndex(position)
  }
  return <><div onClick={openPhoto}>{children}</div><PhotoDialog photos={photos} index={index} onSelect={setIndex} /></>
}
