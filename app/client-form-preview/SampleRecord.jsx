import { agreement, screenings } from './agreement'
import { studio } from '../../lib/studioPolicies'

export const draftVersion = 'Studio review · 2026-12-11 · v2'

export function ageOnDate(birth, session) {
  if (!birth || !session) return null
  const difference = Number(session.slice(0, 4)) - Number(birth.slice(0, 4))
  return difference - Number(session.slice(5) < birth.slice(5))
}

export function SignatureMark({ mode, typed, strokes }) {
  if (mode === 'type') return <p className="typed-paper">{typed}</p>
  const width = Math.max(600, ...strokes.map(stroke => stroke.right)) + 4
  const height = Math.max(390, ...strokes.map(stroke => stroke.bottom)) + 4
  return <svg className="final-ink" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Preview of your handwritten mark">
    <g fill="none" stroke="#17201b" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
      {strokes.map((stroke, i) => <path key={i} d={stroke.path} />)}
    </g>
  </svg>
}

export default function SampleRecord({ fields, contactLabels, hasSample, signed }) {
  function item(label, value) {
    return <div key={label}><dt>{label}</dt><dd>{value ?? 'Not entered'}</dd></div>
  }
  function field(label) { return item(label, fields[label] || undefined) }

  return <article className="sample-record" aria-label="Printable sample release">
    <h1>LBRL Tattoo Studio</h1><h2>Sample tattoo release</h2>
    <p>Design preview · Sample only · {draftVersion}. This is not a submitted client record.</p>
    <h3>Client</h3><dl>{contactLabels.map(field)}{['Gender','International','ID type'].map(field)}
      {item('ID attachment', hasSample ? 'Example file only' : 'No example file selected')}
      {item('ID verification', 'Pending in-person staff verification')}
    </dl>
    <h3>Procedure</h3><dl>{item('Artist', studio.artist)}{item('Studio location', studio.address)}
      {field('Procedure date')}{item('Age on procedure date', ageOnDate(fields['Date of birth'], fields['Procedure date']))}
      {['Description of tattoo','Body location','Any important notes?'].map(field)}
    </dl>
    <h3>Health screening</h3><dl>{screenings.map(([label]) => item(label, fields[label]?.length ? fields[label].join(', ') : 'No selection recorded'))}</dl>
    <h3>Agreement</h3><dl>{field('Name on the agreement')}</dl>
    <p>I hereby acknowledge and agree to the following terms and conditions related to the tattooing services provided by Daniel G. Liberal.</p>
    <ol>{agreement.map(([title, body]) => <li key={title}><strong>{title}.</strong> {body}</li>)}</ol>
    <div className="record-signature"><h3>Signature</h3><p>By signing below, I acknowledge that I have read, understand, and agree to the terms and conditions of this release form.</p>
      <SignatureMark {...signed} />
      <dl>{item('Printed name', signed.printed)}{item('Signature date', signed.date)}
        {item('Terms and conditions', 'Selected in the preview')}</dl>
    </div>
  </article>
}
