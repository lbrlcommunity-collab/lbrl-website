'use client'
import { useEffect, useRef, useState } from 'react'
import Thread from './Thread'
import TestInbox from './TestInbox'

async function requestDesk(input) {
  const res = await fetch('/panel-dani/api', {
    method: 'POST', cache: 'no-store', credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
  })
  const body = await res.json()
  if (!res.ok) throw Object.assign(new Error(body.error || 'Wix no respondió.'), { status: res.status })
  return body
}

export default function Contacts({ initialAccess, directoryConfigured, testConfigured }) {
  const [open, setOpen] = useState(initialAccess)
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const sequence = useRef(0)
  const password = useRef(null)
  useEffect(() => () => { sequence.current++ }, [])

  async function read(term, offset) {
    const id = ++sequence.current
    setBusy(true)
    setError('')
    setPage(null)
    try {
      const data = await requestDesk({ action: 'contacts', search: term, offset })
      if (id === sequence.current) { setPage({ ...data, offset }); setQuery(term) }
    } catch (err) {
      if (id === sequence.current) { setError(err.message); if (err.status === 401) setOpen(false) }
    } finally { if (id === sequence.current) setBusy(false) }
  }
  async function unlock(event) {
    event.preventDefault()
    if (busy) return
    setBusy(true); setError('')
    const value = password.current.value
    password.current.value = ''
    try {
      await requestDesk({ action: 'unlock', password: value })
      setOpen(true)
    } catch (err) { setError(err.message) }
    finally { setBusy(false) }
  }
  async function lock() {
    ++sequence.current
    setPage(null); setError(''); setOpen(false); setSearch(''); setQuery(''); setBusy(true)
    try { await requestDesk({ action: 'lock' }) }
    catch { setError('No se pudo confirmar el cierre de sesión. Vuelve a intentarlo.')
      setOpen(true) }
    finally { setBusy(false) }
  }
  return <section className="desk-box" aria-label="Directorio privado">
    <h3>Acceso privado de Dani</h3>
    {!open ? <form onSubmit={unlock}><label className="desk-label">Clave privada de Dani<input ref={password} type="password" autoComplete="current-password" required /></label><button disabled={busy}>Desbloquear acceso</button></form> :
      <><button type="button" disabled={busy} onClick={lock}>Bloquear</button>
      {directoryConfigured && <><form onSubmit={event => {event.preventDefault();read(search, 0)}}>
        <label className="desk-label">Nombre o correo<input value={search} maxLength={100} autoComplete="off" onChange={e=>setSearch(e.target.value)} /></label>
        <button disabled={busy}>Consultar Wix</button>
      </form>
      {page && <><ul className="desk-list">{page.contacts.map(c=><li key={c.id}><strong>{c.name}</strong><span>{c.email}</span></li>)}</ul>
        {!page.contacts.length && <p>Sin resultados para esta búsqueda.</p>}
        <div className="desk-buttons">{page.offset>0 && <button disabled={busy} onClick={()=>read(query,page.offset-25)}>Anterior</button>}{page.nextOffset!==null && <button disabled={busy} onClick={()=>read(query,page.nextOffset)}>Siguiente</button>}</div>
      </>}
      <Thread load={requestDesk} onExpired={() => {setPage(null);setOpen(false)}} /></>}
      {testConfigured && <TestInbox call={requestDesk} onExpired={() => {setPage(null);setOpen(false)}} />}
    </>}
    {busy && <p role="status">Consultando…</p>}{error && <p role="alert">{error}</p>}
  </section>
}
