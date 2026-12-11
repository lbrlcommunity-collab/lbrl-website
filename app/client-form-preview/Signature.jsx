'use client'

import { useRef, useState } from 'react'

export default function Signature({ strokes, setStrokes, onChange }) {
  const live = useRef(null)
  const svg = useRef(null)
  const [pending, setPending] = useState('')
  const [erased, setErased] = useState(null)
  const [large, setLarge] = useState(false)
  const [feedback, setFeedback] = useState('')

  const padHeight = large ? 540 : 390
  const occupiedWidth = Math.max(0, ...strokes.map(stroke => stroke.right))
  const occupiedHeight = Math.max(0, ...strokes.map(stroke => stroke.bottom))
  const scale = Math.max(1, occupiedWidth / 600, occupiedHeight / padHeight)
  const width = 600 * scale
  const height = padHeight * scale

  // Use the SVG transform so resizing, zoom and device rotation keep ink aligned.
  function point(event) {
    const matrix = svg.current.getScreenCTM()
    if (!matrix) return null
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
    const x = Math.max(0, Math.min(width, p.x))
    const y = Math.max(0, Math.min(height, p.y))
    return { x, y, text: x.toFixed(1) + ' ' + y.toFixed(1) }
  }

  function start(event) {
    if (live.current || event.button !== 0 || !event.isPrimary) return
    const position = point(event)
    if (!position) return
    event.currentTarget.setPointerCapture(event.pointerId)
    live.current = { pointer: event.pointerId, path: 'M' + position.text + ' l0.1 0', right: position.x, bottom: position.y }
    setPending(live.current.path)
    setFeedback('')
  }

  function move(event) {
    if (live.current?.pointer !== event.pointerId) return
    const position = point(event)
    if (!position) return
    live.current.right = Math.max(live.current.right, position.x)
    live.current.bottom = Math.max(live.current.bottom, position.y)
    live.current.path += ' L' + position.text
    setPending(live.current.path)
  }

  function end(event) {
    if (live.current?.pointer !== event.pointerId) return
    const { path, right, bottom } = live.current
    const completed = { path, right, bottom }
    live.current = null
    setPending('')
    if (event.type === 'pointercancel' || event.type === 'lostpointercapture') return
    setStrokes(old => [...old, completed])
    setErased(null)
    setFeedback('Mark added.')
    onChange()
  }

  function undo() {
    setStrokes(old => old.slice(0, -1))
    setErased(null)
    setFeedback('Last stroke removed.')
    onChange()
  }

  function clear() {
    setErased(strokes)
    setStrokes([])
    setFeedback('Signature cleared. You can restore it below.')
    onChange()
  }

  return <div className={'ink-module' + (large ? ' expanded' : '')}>
    <div className="ink-heading"><h3>Draw your signature</h3><button className="text-btn" type="button" aria-pressed={large} onClick={() => setLarge(v => !v)}>{large ? 'Normal size' : 'Enlarge pad'}</button></div>
    <p id="ink-help">Use a finger, stylus or mouse. Try a sample mark in this preview.</p>
    <div className="paper-wrap"><svg ref={svg} viewBox={`0 0 ${width} ${height}`} style={{aspectRatio: `600 / ${padHeight}`}} className="ink-paper" role="img" aria-label="Handwritten signature pad" aria-describedby="ink-help"
      onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
      <path d={`M${width * .04} ${height * .75} H${width * .96}`} stroke="#b1ada0" strokeWidth="1" strokeDasharray="4 5" fill="none" />
      <g fill="none" stroke="#17201b" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">{[...strokes.map(stroke => stroke.path), pending].filter(Boolean).map((path, i) => <path key={i} d={path} />)}</g>
    </svg></div>
    <div className="ink-tools">
      <button type="button" disabled={!strokes.length} onClick={undo}>Undo last stroke</button>
      {erased && !strokes.length
        ? <button type="button" onClick={() => {setStrokes(erased); setErased(null); setFeedback('Signature restored.'); onChange()}}>Restore signature</button>
        : <button type="button" disabled={!strokes.length} onClick={clear}>Clear signature</button>}
    </div>
    <span className="ink-feedback" role="status">{feedback}</span>
  </div>
}
