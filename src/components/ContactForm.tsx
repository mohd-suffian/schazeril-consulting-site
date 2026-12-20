'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useActionState } from 'react'

import { submitEnquiry, type EnquiryState } from '@/app/(frontend)/contact/actions'

// Values are stored on enquiries, so keep them stable; labels follow the offer names from SC's 20 Dec 2026 feedback.
const OPTIONS = [
  ['General', 'A general conversation'],
  ['OED', 'Organizational Effectiveness Diagnosis (OED)'],
  ['Dialogue', 'Conversation & Executive Dialogue'],
  ['Transform', 'Enterprise Transformation Orchestration'],
  ['Advisory', 'Executive Advisory'],
  ['Program', 'A capability program'],
] as const

export function ContactForm() {
  return (
    <Suspense fallback={null}>
      <EnquiryForm />
    </Suspense>
  )
}

function EnquiryForm() {
  const topic = useSearchParams().get('topic')
  const initialTopic = OPTIONS.some(([v]) => v === topic) ? (topic as string) : 'General'
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { status: 'idle' })

  if (state.status === 'ok') {
    return (
      <div role="status">
        <h3 className="h2" style={{ fontSize: '28px' }}>Thank you.</h3>
        <p className="lead">Your message has reached SC. We will come back to you shortly.</p>
      </div>
    )
  }

  return (
    <form action={action}>
      <div className="row2">
        <label>Full name<input name="name" required autoComplete="name" /></label>
        <label>Job title<input name="title" autoComplete="organization-title" /></label>
      </div>
      <div className="row2">
        <label>Work email<input type="email" name="email" required autoComplete="email" /></label>
        <label>Company<input name="company" autoComplete="organization" /></label>
      </div>
      <label>
        I&apos;m interested in
        <select name="interest" defaultValue={initialTopic}>
          {OPTIONS.map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </label>
      <label>What&apos;s on your mind?<textarea name="message"></textarea></label>
      <div style={{ position: 'absolute', left: '-10000px' }} aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <button className="btn btn-navy" type="submit" disabled={pending}>{pending ? 'Sending...' : 'Send inquiry'}</button>
      </div>
      {state.status === 'error' ? <p className="note" role="alert">{state.message}</p> : null}
      <p className="note">Your details are kept confidential. See our <Link href="/privacy">Privacy Policy</Link>.</p>
    </form>
  )
}
