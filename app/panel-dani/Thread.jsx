'use client'
import { useEffect, useRef, useState } from 'react'

export default function Thread({ load, onExpired }) {
  const [id, setId] = useState('')
  const [active, setActive] = useState('')
  const [messages, setMessages] = useState([])
  const [cursor, setCursor] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const revision = useRef(0)
  useEffect(() => () => { revision.current++ }, [])

  async function show(older = false) {
    const sequence = ++revision.current
    const thread = older ? active : id.trim()
    if (!older) { setMessages([]); setActive(''); setCursor(null) }
    setError(''); setBusy(true)
    try {
      const result = await load({ action: 'thread', conversationId: thread, cursor: older ? cursor : '' })
      if (sequence !== revision.current) return
      setMessages(previous => {
        const merged = [...(older ? previous : []), ...result.messages]
        return [...new Map(merged.map(message => [message.id, message])).values()]
      })
      setCursor(result.nextCursor); setActive(thread)
    } catch (err) {
      if (sequence !== revision.current) return
      if (err.status === 401) onExpired()
      else setError(err.message)
    } finally { if (sequence === revision.current) setBusy(false) }
  }

  return <section className="desk-inbox-reader"><h3>Historial de mensajes</h3>
    <form onSubmit={e=>{e.preventDefault();show()}}>
      <label className="desk-label">ID de una conversación existente en Wix<input autoComplete="off" value={id} onChange={e=>setId(e.target.value)} required maxLength={36} /></label>
      <button disabled={busy || !id.trim()}>Leer conversación</button>
    </form>
    {busy && <p role="status">Cargando conversación…</p>}
    {error && <p role="alert">{error}</p>}
    {active && <><div className="desk-thread">{messages.map(m=><p key={m.id}><b>{m.fromStudio ? 'Estudio' : 'Cliente'}</b>{m.text}<small>{m.date && new Date(m.date).toLocaleString('es-US')}</small></p>)}</div>
      {!messages.length && <p>Este hilo no contiene mensajes visibles para ambos participantes.</p>}
      {cursor && <button disabled={busy} onClick={()=>show(true)}>Ver mensajes anteriores</button>}
    </>}
  </section>
}
