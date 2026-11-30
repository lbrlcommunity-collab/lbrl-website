'use client'

import { useState, useEffect } from 'react'
import { studio } from '../../lib/studioPolicies'

const SDK = 'https://www.tattoodo.com/static/assets/sdk.js'

export default function BookingForm() {
  const [open, setOpen] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!open) return
    let script = document.querySelector('script[src="' + SDK + '"]')
    const onError = () => setFailed(true)
    if (!script) {
      script = document.createElement('script')
      script.src = SDK
      script.async = true
      script.addEventListener('error', onError)
      document.body.appendChild(script)
    } else {
      script.addEventListener('error', onError)
    }
    return () => script.removeEventListener('error', onError)
  }, [open])
  return (
    <div className="panel booking-panel">
      <p className="eyebrow" style={{marginBottom:12}}>Request channel / Tattoodo</p>
      <h3>Start a conversation.</h3>
      <p className="body-copy">Inquiries are currently processed through Tattoodo. Your request is not a confirmed tattoo appointment. We arrange the actual tattoo date and deposit separately.</p>
      <div className="actions">
        <a className="button primary" href={studio.provider} target="_blank" rel="noopener noreferrer">Continue on Tattoodo ↗</a>
        {!open && <button type="button" className="button outline" onClick={() => setOpen(true)}>Open form here</button>}
      </div>
      {open && (
        <div className="embed-container">
          {failed ? <p role="status" className="body-copy">The embedded form could not load. Please use the direct link above.</p> : <div className="ta2do-booking-form" data-user="Dani_lbrl" style={{minHeight:400,width:'100%'}} />}
          <p className="micro">If the embedded form is blank or unavailable, continue directly on Tattoodo.</p>
        </div>
      )}
    </div>
  )
}
