'use client'
import { useState, useRef } from 'react'

export default function TestInbox({ call, onExpired }) {
  const [messages, setMessages] = useState(null)
  const [draft, setDraft] = useState('')
  const [operation, setOperation] = useState(null)
  const [status, setStatus] = useState('')
  const [unconfirmed, setUnconfirmed] = useState(false)
  const [busy, setBusy] = useState(false)
  const flight = useRef(false)

  async function run(job) {
    if (flight.current) return
    flight.current = true; setBusy(true)
    try { await job() }
    catch (err) { if (err.status === 401) onExpired(); else setStatus(err.message) }
    finally { flight.current = false; setBusy(false) }
  }
  function reload() {
    run(async () => {
      const data = await call({action:'test-history'})
      setMessages(data.messages); setUnconfirmed(false);setOperation(null);setStatus('Historial consultado.')
    })
  }
  function send() {
    if (!operation || unconfirmed) return
    run(async () => {
      setUnconfirmed(true)
      const data = await call({action:'test-reply',operationId:operation,text:draft.trim()})
      if (!data.messageId) throw new Error('Wix no confirmó el envío. Revisa el hilo.')
      setDraft('');setOperation(null);setStatus('Wix confirmó el mensaje de prueba. Actualiza para leer el hilo.')
    })
  }
  return <section className="desk-inbox-reader"><h3>Conversación controlada de Wix</h3>
    <p>Esta bandeja corresponde exclusivamente al sitio de pruebas configurado.</p>
    <button disabled={busy} onClick={reload}>Consultar hilo de pruebas</button>
    {messages && <><div className="desk-thread">{messages.map(m=><p key={m.id}><b>{m.fromStudio?'Estudio':'Contacto de prueba'}</b>{m.text}</p>)}</div>
      <label className="desk-label">Mensaje al contacto de pruebas<textarea value={draft} maxLength={2000} disabled={busy || unconfirmed} onChange={e=>{setDraft(e.target.value);setOperation(null);setStatus('')}} /></label>
      {!operation ? <button disabled={!draft.trim() || busy || unconfirmed} onClick={()=>setOperation(crypto.randomUUID())}>Revisar envío de prueba</button> :
        <><p>Destinatario: conversación de pruebas de Wix. Texto: {draft}</p><button disabled={busy || unconfirmed} onClick={send}>Confirmar envío de prueba</button></>}
    </>}
    <p role="status">{status}</p></section>
}
