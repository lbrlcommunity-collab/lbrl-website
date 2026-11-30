'use client'

import { useEffect, useState } from 'react'
import { BOOKING_URL } from '../../lib/studioPolicies'
import styles from './booking.module.css'

const SDK_URL = 'https://www.tattoodo.com/static/assets/sdk.js'

export default function BookingForm() {
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (document.querySelector('script[src="' + SDK_URL + '"]')) return
    const script = document.createElement('script')
    script.src = SDK_URL
    script.async = true
    const onError = () => setFailed(true)
    script.addEventListener('error', onError)
    document.body.appendChild(script)
    return () => script.removeEventListener('error', onError)
  }, [])

  return (
    <div className={styles.form}>
      <p className={styles.provider}>Booking requests are currently processed through Tattoodo. Sending a request does not confirm a tattoo appointment or charge a deposit.</p>
      {failed ? <p role="status" className={styles.provider}>The embedded form could not load. You can continue directly on Tattoodo below.</p> : <div className="ta2do-booking-form" data-user="Dani_lbrl" style={{ width: '100%', minHeight: 400 }} />}
      <a href={BOOKING_URL} className={styles.primary} target="_blank" rel="noopener noreferrer">Continue on Tattoodo ↗</a>
      <p className={styles.provider}>If the embedded form is blank or doesn't work, use the direct link above.</p>
    </div>
  )
}
