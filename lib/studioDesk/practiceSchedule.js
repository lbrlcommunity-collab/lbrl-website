// All records in this module are invented. Dates are calendar days in Vancouver, WA.
const studioZone = 'America/Los_Angeles'
const dayFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: studioZone, dateStyle: 'short' })

export function studioDay(now = new Date()) {
  return dayFormat.format(now)
}

function utcDate(day) {
  return new Date(day + 'T12:00:00Z')
}

function dateKey(date) {
  return date.toISOString().slice(0, 10)
}

export function moveDay(day, offset) {
  const date = utcDate(day)
  date.setUTCDate(date.getUTCDate() + offset)
  return dateKey(date)
}

export function formatDay(day, options) {
  return utcDate(day).toLocaleDateString('es-US', { ...options, timeZone: 'UTC' })
}

export function moveMonth(day, offset) {
  const date = utcDate(day)
  const dayNumber = date.getUTCDate()
  date.setUTCDate(1)
  date.setUTCMonth(date.getUTCMonth() + offset)
  const last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate()
  date.setUTCDate(Math.min(dayNumber, last))
  return dateKey(date)
}

export function monthCells(day) {
  const first = day.slice(0, 7) + '-01'
  const weekday = (utcDate(first).getUTCDay() + 6) % 7
  const last = moveDay(moveMonth(first, 1), -1)
  const count = Math.ceil((weekday + Number(last.slice(-2))) / 7) * 7
  return Array.from({ length: count }, (_, index) => {
    const cell = moveDay(first, index - weekday)
    return cell.slice(0, 7) === first.slice(0, 7) ? cell : null
  })
}

export const projects = [
  {
    id: 'alex-manga', client: 'Alex', title: 'Manga botánica', placement: 'Brazo izquierdo, del hombro a la muñeca',
    brief: 'Peonías grandes que envuelven el brazo. Dejar piel abierta en el pliegue del codo.',
    references: 'Peonía abierta, hojas alargadas y ondas japonesas.',
    next: 'Revisar el sombreado anterior y conectar la peonía del hombro con el antebrazo.',
  },
  {
    id: 'sam-pierna', client: 'Sam', title: 'Blackwork en la pierna', placement: 'Pantorrilla derecha',
    brief: 'Usar negro sólido para enmarcar el diseño existente.',
    references: 'Foto lateral de la pieza anterior y dos estudios de contraste.',
    next: 'Confirmar a qué cita pertenece el formulario antiguo antes de vincularlo.',
  },
  {
    id: 'alex-espalda', client: 'Alex', title: 'Grulla en la espalda', placement: 'Espalda superior',
    brief: 'Grulla en diagonal con espacio para extender el ala hacia el hombro.',
    references: 'Ala desplegada y silueta en movimiento.',
    next: 'Definir la escala y el recorrido del ala en la consulta.',
  },
]

export function practiceSessions(today) {
  const priorTuesday = (utcDate(today).getUTCDay() + 5) % 7
  const consultDay = moveDay(today, -35 - priorTuesday)
  const rows = [
    { id: 'manga-consulta', project: 'alex-manga', day: consultDay, start: '09:30', end: '10:00', title: 'Consulta', note: 'Se definieron el recorrido y la escala.' },
    { id: 'manga-1', project: 'alex-manga', day: moveDay(today, -28), start: '11:00', end: '15:00', title: 'Sesión 1 de 4', note: 'Composición y líneas principales.', record: 'M-01' },
    { id: 'manga-2', project: 'alex-manga', day: moveDay(today, -14), start: '11:00', end: '15:00', title: 'Sesión 2 de 4', note: 'Negros y primeras sombras.', record: 'M-02' },
    { id: 'manga-3', project: 'alex-manga', day: today, start: '10:00', end: '14:00', title: 'Sesión 3 de 4', note: 'Transición del hombro al antebrazo.', pending: true },
    { id: 'manga-4', project: 'alex-manga', day: moveDay(today, 28), start: '11:00', end: '15:00', title: 'Sesión 4 de 4', note: 'Contraste final y revisión de la manga.', pending: true },
    { id: 'pierna-1', project: 'sam-pierna', day: today, start: '15:30', end: '17:30', title: 'Sesión 1 de 2', note: 'Primera pasada de negro.', review: true },
    { id: 'espalda-consulta', project: 'alex-espalda', day: moveDay(today, 7 - priorTuesday), start: '09:30', end: '10:00', title: 'Consulta', note: 'Revisar referencias y tomar medidas.' },
  ]
  return rows.sort((a, b) => (a.day + a.start).localeCompare(b.day + b.start))
}

export function consentFor(session, receipts) {
  if (session.review) return { kind: 'review', label: 'Por verificar' }
  const record = session.record || receipts[session.id]
  if (record) return { kind: 'signed', label: 'Firmado', record }
  if (session.pending) return { kind: 'pending', label: 'Pendiente' }
  return { kind: 'consult', label: 'Solo consulta' }
}
