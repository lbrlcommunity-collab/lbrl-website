'use client'
import Image from 'next/image'
import { useState } from 'react'
import Contacts from './Contacts'
import Practice from './Practice'

function WixLink({ url, children }) {
  return <a className="desk-action" href={url} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span><span className="desk-sr"> (abre Wix en otra pestaña)</span></a>
}

export default function Desk({ links, directoryConfigured, testConfigured, initialAccess }) {
  const [practice, setPractice] = useState(false)
  return <main lang="es" id="main-content" className="desk">
    <header className="desk-head"><div className="desk-brand"><Image alt="" src="/Tribal Logo.jpg" width="42" height="42"/><span>LBRL<small>TATTOO STUDIO</small></span></div><span>Vista privada de pruebas</span></header>
    <section className="desk-intro"><p>Daniel Liberal · Vancouver, WA</p><h1>Panel del <em>estudio.</em></h1></section>
    <nav className="desk-mode" aria-label="Modo del panel"><button aria-pressed={!practice} onClick={()=>setPractice(false)}>Estudio</button><button aria-pressed={practice} onClick={()=>setPractice(true)}>Práctica</button></nav>
    {practice ? <section><h2>Práctica</h2><p className="desk-explain">Usa solo texto de ejemplo. Las respuestas se quedan en esta pantalla y se descartan al salir de Práctica.</p><Practice /></section> :
    <section><h2>Estudio</h2><p className="desk-explain">Abre los registros originales con tu cuenta de Wix. Desde su bandeja, una respuesta sí llega al cliente.</p>
      <div className="desk-grid">
        <article><h3>Clientes</h3><p>Busca contactos y consulta su ficha en el directorio de LBRL.</p><WixLink url={links.contacts}>Abrir directorio</WixLink></article>
        <article><h3>Mensajes</h3><p>Lee la conversación completa y responde desde el mismo hilo.</p><WixLink url={links.inbox}>Abrir bandeja de Wix</WixLink></article>
        <article><h3>Formularios firmados</h3><p>Revisa los envíos y la firma de cada cliente en <strong>Health Declaration 2</strong>, el archivo de Dani.</p><WixLink url={links.records}>Abrir archivo de Dani</WixLink></article>
      </div>
      {(directoryConfigured || testConfigured) && <Contacts initialAccess={initialAccess} directoryConfigured={directoryConfigured} testConfigured={testConfigured} />}
    </section>}
    <footer>LBRL Tattoo Studio · Daniel Liberal</footer>
  </main>
}
