'use client'
import { useRef, useState } from 'react'

const examples = [
  { id: 'demo-1', name: 'Alex · Ejemplo', project: 'Manga botánica', message: '¿Puedo llevar fotos de referencia a la consulta?', hasRecord: true },
  { id: 'demo-2', name: 'Sam · Ejemplo', project: 'Blackwork en la pierna', message: 'Quiero revisar la ubicación del diseño.', hasRecord: false },
]

export default function Practice() {
  const [clientId, setClientId] = useState(examples[0].id)
  const [search, setSearch] = useState('')
  const [drafts, setDrafts] = useState({})
  const [threads, setThreads] = useState({})
  const [recordOpen, setRecordOpen] = useState(false)
  const [result, setResult] = useState('')
  const sendLock = useRef(false)
  const client = examples.find(c => c.id === clientId)
  const matches = examples.filter(c => (c.name + ' ' + c.project).toLowerCase().includes(search.trim().toLowerCase()))
  const draft = drafts[clientId] || ''

  function select(id) {
    sendLock.current = false
    setClientId(id); setRecordOpen(false); setResult('')
  }
  function send(event) {
    event.preventDefault()
    if (!draft.trim() || sendLock.current) return
    sendLock.current = true
    setThreads(prev=>({...prev,[clientId]:[...(prev[clientId] || []),draft.trim()]}))
    setDrafts(prev=>({...prev,[clientId]:''}))
    setResult('Respuesta añadida al hilo de prueba.')
  }
  return <div className="desk-practice">
    <div className="desk-box"><h3>Clientes de ejemplo</h3>
      <label className="desk-label">Buscar cliente<input value={search} onChange={e=>setSearch(e.target.value)} /></label>
      <div className="desk-picks">{matches.map(c=><button key={c.id} aria-pressed={c.id === clientId} onClick={()=>select(c.id)}>{c.name}<small>{c.project}</small></button>)}</div>
      {!matches.length && <p>Sin coincidencias.</p>}
    </div>
    <div className="desk-box"><h3>{client.name}</h3><p>{client.project}</p>
      <h4>Conversación de prueba</h4>
      <div className="desk-thread"><p><b>Cliente</b>{client.message}</p>{(threads[clientId] || []).map((m,i)=><p key={i}><b>Dani</b>{m}</p>)}</div>
      <form onSubmit={send}><label className="desk-label">Tu respuesta de prueba<textarea maxLength={2000} value={draft} onChange={e=>{sendLock.current=false;setResult('');setDrafts(prev=>({...prev,[clientId]:e.target.value}))}} /></label>
        <button disabled={!draft.trim()}>Añadir respuesta al ejemplo</button>
      </form>
      <p role="status">{result}</p><h4>Expediente de prueba</h4>
      {client.hasRecord ? <><button aria-expanded={recordOpen} onClick={()=>setRecordOpen(!recordOpen)}>{recordOpen?'Cerrar ficha':'Abrir ficha de ejemplo'}</button>
        {recordOpen && <dl className="desk-record"><dt>Sesión</dt><dd>Manga botánica · antebrazo</dd><dt>Firma de muestra</dt><dd>TEST · Alex</dd><dt>Documento</dt><dd>Ejemplo ficticio de navegación</dd></dl>}</> :
        <p>Este cliente de ejemplo aún no tiene un expediente.</p>}
    </div>
  </div>
}
