'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Observe each heading once. Its contents and layout are available without JS.
export default function HeadingMotion() {
  const path = usePathname()
  useEffect(() => {
    if (!window.IntersectionObserver) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const headings = document.querySelectorAll('main :is(.section-heading,.specialty-heading,.review-panel > div:first-child,.contact-content,.subsection > h2,.work-tile h2)')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        entry.target.dataset.arrived = ''
      }
    })
    function observe() {
      observer.disconnect()
      headings.forEach(node => {
        delete node.dataset.arrived
        if (!preference.matches && node.getBoundingClientRect().bottom > 0) observer.observe(node)
      })
    }
    observe()
    preference.addEventListener('change', observe)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', observe)
      headings.forEach(node => { delete node.dataset.arrived })
    }
  }, [path])
  return null
}
