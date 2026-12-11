'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { agreement, screenings } from './agreement'
import Signature from './Signature'
import SampleRecord, { ageOnDate, SignatureMark } from './SampleRecord'
import { studio } from '../../lib/studioPolicies'

const steps = ['Client details', 'Tattoo & health', 'Read the agreement', 'Sign & review']
const contactFields = [
  ['First name', 'text'], ['Last name', 'text'], ['Email', 'email'], ['Date of birth', 'date'],
  ['Phone number', 'tel'], ['Street address', 'text'], ['Apartment or unit (optional)', 'text'],
  ['City', 'text'], ['State', 'text'], ['Zip code', 'text'], ['Country', 'text'],
  ['Emergency contact name', 'text'], ['Emergency contact phone number', 'tel'],
]

function Field({ label, type = 'text', ...props }) {
  return <label className="release-field"><span>{label}</span><input type={type} autoComplete="off" {...props} /></label>
}

function Choices({ label, options, multiple = false, onSelect }) {
  return <fieldset className="choices"><legend>{label}</legend><div className="choice-grid">
    {options.map(option => <label key={option}><input type={multiple ? 'checkbox' : 'radio'} name={multiple ? undefined : label} onChange={e => onSelect(option, e.target.checked)} />{option}</label>)}
  </div></fieldset>
}

export default function ReleasePreview() {
  const [step, setStep] = useState(0)
  const [hasSample, setHasSample] = useState(false)
  const [strokes, setStrokes] = useState([])
  const [mode, setMode] = useState('draw')
  const [typed, setTyped] = useState('')
  const [printed, setPrinted] = useState('')
  const [date, setDate] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [review, setReview] = useState(false)
  const [message, setMessage] = useState('')
  const heading = useRef(null)
  const [fields, setFields] = useState({})
  const age = ageOnDate(fields['Date of birth'], fields['Procedure date'])
  function editField(label, value) {
    setFields(previous => ({ ...previous, [label]: value }))
    revise()
  }
  function selectMultiple(label, option, checked) {
    setFields(previous => {
      const options = previous[label] || []
      return { ...previous, [label]: checked ? [...options, option] : options.filter(value => value !== option) }
    })
    revise()
  }
  function fieldProps(label) {
    return { value: fields[label] || '', onChange: event => editField(label, event.target.value) }
  }

  function go(next) {
    setStep(next)
    setReview(false)
    setMessage('')
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true })
      heading.current?.scrollIntoView({ block: 'start' })
    })
  }

  function revise() {
    setReview(false)
    setAgreed(false)
    setMessage('')
  }

  function checkSignature() {
    if (age !== null && age < studio.minimumAge) return setMessage('Check the date of birth and procedure date. Clients must be 18 or older on the procedure date.')
    if (!(mode === 'draw' ? strokes.length : typed.trim())) return setMessage('Add a sample signature above first.')
    if (!printed.trim()) return setMessage('Add a sample printed name before reviewing.')
    if (!date) return setMessage('Choose the date you want to preview.')
    if (!agreed) return setMessage('Select the agreement checkbox to preview the completed signature.')
    setMessage('')
    setReview(true)
    requestAnimationFrame(() => document.getElementById('signature-review')?.focus())
  }

  return <main className="release-page" id="main-content">
    <header className="release-bar"><div className="release-brand"><Image src="/Tribal Logo.jpg" alt="" width={40} height={40} /><span>LBRL<small>TATTOO STUDIO</small></span></div><span>Vancouver, WA</span></header>
    <div className="release-container">
      <div className="release-top"><div><h1>Client <em>release.</em></h1><p>Daniel G. Liberal · Private tattoo studio</p></div><div className="preview-note"><strong>Studio preview</strong><p>Use sample details only. This demo does not upload ID or send a signed release.</p><button className="text-btn" onClick={() => go(3)}>Try the signature pad →</button></div></div>
      <nav className="release-steps" aria-label="Form sections">{steps.map((label, i) => <button key={label} onClick={() => go(i)} aria-current={step === i ? 'step' : undefined}><span>0{i+1}</span>{label}</button>)}</nav>
      <div className="release-content">
        <div className="step-title"><p className="section-index">Step {step + 1} of 4</p><h2 ref={heading} tabIndex={-1}>{steps[step]}</h2></div>
        <div hidden={step !== 0}>
          <div className="field-grid">{contactFields.map(([label,type]) => <Field key={label} label={label} type={type} {...fieldProps(label)} />)}</div>
          <Choices onSelect={value => editField('Gender', value)} label="Gender" options={['Male','Female']} /><Choices onSelect={value => editField('International', value)} label="International" options={['Yes','No']} />
          <Choices onSelect={value => editField('ID type', value)} label="ID type" options={['Driver’s license','Passport','State ID','Government ID']} />
          <div className="id-sample"><h3>Photo identification</h3><p>The original form accepts an ID file up to 15 MB. This preview uses an example file.</p>
            <button className="neutral-btn" onClick={() => {setHasSample(!hasSample);revise()}}>{hasSample ? 'Remove example ID' : 'Use example ID'}</button>
            <span role="status">{hasSample ? ' Example ID attached for preview.' : ''}</span></div>
        </div>
        <div hidden={step !== 1}>
          <p className="section-hint">{studio.artist} · {studio.address}</p>
          <Field label="Procedure date" type="date" {...fieldProps('Procedure date')} />
          {age !== null && <p className="section-hint" role="status">{age < 0 ? 'Check the date of birth and procedure date.' : 'Age on procedure date: ' + age}</p>}
          <label className="release-field">Description of tattoo<textarea {...fieldProps('Description of tattoo')} autoComplete="off" rows={3} /></label>
          <Field label="Body location" {...fieldProps('Body location')} /><label className="release-field">Any important notes?<textarea {...fieldProps('Any important notes?')} autoComplete="off" rows={3} /></label>
          <p className="section-hint">Select any that apply.</p>
          {screenings.map(([label,options]) => <Choices key={label} label={label} options={options} multiple onSelect={(option, checked) => selectMultiple(label, option, checked)} />)}
        </div>
        <div hidden={step !== 2}>
          <p className="section-hint">Please read each item before signing. Ask Daniel about anything you would like clarified.</p>
          <Field label="Name on the agreement" {...fieldProps('Name on the agreement')} />
          <p>I hereby acknowledge and agree to the following terms and conditions related to the tattooing services provided by Daniel G. Liberal.</p>
          <ol className="agreement-list">{agreement.map(([title,body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
        </div>
        <div hidden={step !== 3}>
          <p className="section-hint">By signing below, I acknowledge that I have read, understand, and agree to the terms and conditions of this release form.</p>
          <button className="text-btn" onClick={() => go(2)}>Read all 11 terms</button>
          <div className="signature-frame"><div className="signature-mode" role="group" aria-label="Signature method">
            {[['draw','Draw'],['type','Type']].map(([value,label]) => <button key={value} aria-pressed={mode === value} onClick={() => {if(mode !== value) {setMode(value);revise()}}}>{label}</button>)}
          </div>
          {mode === 'draw' ? <Signature strokes={strokes} setStrokes={setStrokes} onChange={revise} /> :
            <div className="typed-pad"><Field label="Type your signature" placeholder="Sample name" value={typed} onChange={e => {setTyped(e.target.value);revise()}} /><div className="typed-paper" aria-hidden="true">{typed || 'Your signature'}</div></div>}
          </div>
          <div className="field-grid"><Field label="Printed name" value={printed} onChange={e => {setPrinted(e.target.value);revise()}} /><Field type="date" label="Signature date" value={date} onChange={e => {setDate(e.target.value);revise()}} /></div>
          <label className="accept-box"><input type="checkbox" checked={agreed} onChange={e => {setAgreed(e.target.checked);setReview(false);setMessage('')}} /> I agree to the terms and conditions.</label>
          {message && <p className="release-error" role="alert">{message}</p>}
          <button type="button" className="release-primary" onClick={checkSignature}>Review sample signature →</button>
          {review && <section id="signature-review" className="review-card" tabIndex={-1}><h3>Your signature preview</h3>
            <SignatureMark mode={mode} strokes={strokes} typed={typed} />
            <p>{printed} · <time dateTime={date}>{date}</time></p><p>Preview only. Nothing has been submitted.</p>
            <button className="neutral-btn" type="button" onClick={() => window.print()}>Print sample record / Save PDF</button>
            <button className="text-btn" onClick={() => {setReview(false); document.querySelector('.signature-mode button[aria-pressed="true"]')?.focus()}}>Edit signature</button>
          </section>}
        </div>
        <div className="release-pagination">{step > 0 && <button className="neutral-btn" onClick={() => go(step-1)}>← Back</button>}{step < 3 && <button className="release-primary" onClick={() => go(step+1)}>Continue →</button>}</div>
      </div>
    </div>
    {review && <SampleRecord fields={fields} contactLabels={contactFields.map(([label]) => label)} hasSample={hasSample} signed={{mode, strokes, typed, printed, date}} />}
  </main>
}
