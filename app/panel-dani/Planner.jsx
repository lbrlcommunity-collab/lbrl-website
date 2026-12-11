'use client'
import { useRef, useState } from 'react'
import {
  consentFor, formatDay, monthCells, moveDay, moveMonth, practiceSessions, projects,
} from '../../lib/studioDesk/practiceSchedule'

const longDate = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
const shortDate = { day: 'numeric', month: 'short', year: 'numeric' }
const weekdays = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do']

function ConsentBadge({ value }) {
  return <span className={'planner-status status-' + value.kind}>{value.label}</span>
}

function DayAgenda({ date, sessions, receipts, openProject }) {
  const appointments = sessions.filter(session => session.day === date)
  return <div className="planner-agenda">
    <h3>{formatDay(date, longDate)}</h3>
    {appointments.length === 0 ? <p className="planner-empty">Sin citas de ejemplo para este día.</p> :
      <ul>{appointments.map(session => {
        const project = projects.find(item => item.id === session.project)
        return <li key={session.id}>
          <div className="planner-time"><time>{session.start}</time><small>hasta {session.end}</small></div>
          <div className="planner-who"><h4>{project.client} · {project.title}</h4><p>{session.title}</p></div>
          <ConsentBadge value={consentFor(session, receipts)} />
          <button aria-label={'Abrir proyecto de ' + project.client + ', ' + project.title}
            onClick={() => openProject(project.id, session.id)}>Ver ficha <span aria-hidden="true">↗</span></button>
        </li>
      })}</ul>}
  </div>
}

function Calendar({ date, today, sessions, selectDate }) {
  const calendarRef = useRef(null)
  const counts = new Map()
  for (const session of sessions) counts.set(session.day, (counts.get(session.day) || 0) + 1)

  function arrowDay(event, day) {
    const offsets = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }
    if (!(event.key in offsets)) return
    event.preventDefault()
    const next = moveDay(day, offsets[event.key])
    selectDate(next)
    requestAnimationFrame(() => calendarRef.current?.querySelector('[data-day="' + next + '"]')?.focus())
  }

  return <div className="planner-calendar" ref={calendarRef}>
    <div className="planner-month">
      <h3 aria-live="polite">{formatDay(date, { month: 'long', year: 'numeric' })}</h3>
      <div><button aria-label="Mes anterior" onClick={() => selectDate(moveMonth(date, -1))}>‹</button>
        <button aria-label="Mes siguiente" onClick={() => selectDate(moveMonth(date, 1))}>›</button></div>
    </div>
    <div className="planner-month-grid" role="group" aria-label="Elegir día del calendario">
      {weekdays.map(day => <span key={day} aria-hidden="true">{day}</span>)}
      {monthCells(date).map((day, index) => day ?
        <button key={day} data-day={day} tabIndex={date === day ? 0 : -1} aria-pressed={date === day}
          aria-current={today === day ? 'date' : undefined}
          aria-label={formatDay(day, longDate) + ', ' + (counts.get(day) || 0) + (counts.get(day) === 1 ? ' cita' : ' citas')}
          onKeyDown={event => arrowDay(event, day)} onClick={() => selectDate(day)}>
          {Number(day.slice(-2))}{counts.has(day) && <i aria-hidden="true" />}
        </button> : <span key={'blank-' + index} />)}
    </div>
    <div className="planner-calendar-foot"><span><i aria-hidden="true" /> Día con citas</span>
      <button onClick={() => selectDate(today)}>Volver a hoy</button></div>
  </div>
}

function ProjectFile({ project, sessions, selectedSession, selectSession, receipts, receiveSample, showDate }) {
  const timeline = sessions.filter(item => item.project === project.id)
  const session = timeline.find(item => item.id === selectedSession)
  const consent = consentFor(session, receipts)
  return <div className="planner-project">
    <div className="planner-project-head"><p>{project.client} · {project.placement}</p><h3>{project.title}</h3></div>
    <dl className="planner-notes">
      <div><dt>Diseño acordado</dt><dd>{project.brief}</dd></div>
      <div><dt>Referencias</dt><dd>{project.references}</dd></div>
      <div><dt>Próximo paso</dt><dd>{project.next}</dd></div>
    </dl>
    <div className="planner-split">
      <div className="planner-card"><h4>Citas del proyecto</h4>
        <ul className="planner-timeline">{timeline.map(item => <li key={item.id}>
          <button aria-pressed={item.id === selectedSession} onClick={() => selectSession(item.id)}>
            <span><strong>{item.title}</strong><small>{formatDay(item.day, shortDate)}</small></span>
            <span>{consentFor(item, receipts).label}</span>
          </button>
        </li>)}</ul>
      </div>
      <section className="planner-card planner-session" aria-label="Detalle de la cita" aria-live="polite">
        <h4>{session.title}</h4><p>{formatDay(session.day, longDate)} · {session.start}–{session.end}</p>
        <p>{session.note}</p><h5>Consentimiento de esta cita</h5>
        <ConsentBadge value={consent} />
        {consent.kind === 'signed' && <details key={session.id}>
          <summary>Ver formulario de ejemplo</summary>
          <dl><dt>Firmante ficticio</dt><dd>{project.client}</dd><dt>Proyecto y cita</dt>
            <dd>{project.title} · {session.title} · {formatDay(session.day, shortDate)}</dd>
            <dt>Referencia ficticia</dt><dd>{consent.record}</dd></dl>
        </details>}
        {consent.kind === 'pending' && <div><p>Esta cita aún no tiene un formulario vinculado. La simulación se descarta al salir de la agenda o recargar.</p>
          <button onClick={() => receiveSample(session)}>Simular recepción de formulario</button></div>}
        {consent.kind === 'review' && <p>El formulario antiguo de ejemplo no identifica la cita. La asociación requiere revisión manual.</p>}
        {consent.kind === 'consult' && <p>Esta cita de ejemplo es para conversar sobre el diseño.</p>}
        <button className="planner-quiet" onClick={() => showDate(session.day)}>Ver esta cita en el calendario</button>
      </section>
    </div>
  </div>
}

export default function Planner({ view, setView, today }) {
  const [date, setDate] = useState(today)
  const [selection, setSelection] = useState(null)
  const [receipts, setReceipts] = useState({})
  const sessions = practiceSessions(today)
  const project = projects.find(item => item.id === selection?.project)
  function openProject(projectId, sessionId) {
    setSelection({ project: projectId, session: sessionId })
    setView('proyectos')
  }
  function showDate(day) {
    setDate(day)
    setView('calendario')
  }
  function receiveSample(session) {
    if (consentFor(session, receipts).kind !== 'pending') return
    setReceipts(previous => ({ ...previous, [session.id]: 'DEMO-' + session.id }))
  }
  return <section className="desk-planner">
    <p className="planner-demo">Agenda de práctica · Clientes ficticios · Hora de Vancouver, WA</p>
    {view === 'hoy' && <>
      <div className="planner-heading"><h2 tabIndex={-1}>Hoy</h2><button onClick={() => showDate(today)}>Abrir calendario</button></div>
      <DayAgenda date={today} sessions={sessions} receipts={receipts} openProject={openProject} />
      <div className="planner-upcoming"><h3>Próximos siete días</h3>
        {sessions.filter(item => item.day > today && item.day <= moveDay(today, 7)).map(item => {
          const upcomingProject = projects.find(entry => entry.id === item.project)
          return <button key={item.id} onClick={() => showDate(item.day)}>
            <span>{formatDay(item.day, { weekday: 'short', day: 'numeric', month: 'short' })} · {item.start}</span>
            <strong>{upcomingProject.client} · {upcomingProject.title}</strong><span>{item.title} →</span>
          </button>
        })}
      </div>
    </>}
    {view === 'calendario' && <>
      <h2 tabIndex={-1}>Calendario</h2>
      <div className="planner-calendar-layout"><Calendar date={date} today={today} sessions={sessions} selectDate={setDate} />
        <DayAgenda date={date} sessions={sessions} receipts={receipts} openProject={openProject} /></div>
    </>}
    {view === 'proyectos' && <>
      <div className="planner-heading"><h2 tabIndex={-1}>Proyectos</h2>
        {project && <button onClick={() => setSelection(null)}>Todos los proyectos</button>}</div>
      {project ? <ProjectFile project={project} sessions={sessions} selectedSession={selection.session}
        selectSession={id => setSelection({ project: project.id, session: id })} receipts={receipts}
        receiveSample={receiveSample} showDate={showDate} /> :
        <div className="desk-grid">{projects.map(item => <article key={item.id}><small>{item.client}</small>
          <h3>{item.title}</h3><p>{item.placement}</p><button onClick={() => {
            const list = sessions.filter(session => session.project === item.id)
            openProject(item.id, (list.find(session => session.day >= today) || list[list.length - 1]).id)
          }} aria-label={'Abrir proyecto de ' + item.client + ', ' + item.title}>Ver ficha <span aria-hidden="true">↗</span></button></article>)}</div>}
    </>}
  </section>
}
