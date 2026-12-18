import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata } from '@/lib/content'

// Ported from legacy/v2/diagnosis.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'diagnosis'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function DiagnosisPage() {
  const copy = await getPageCopy(KEY)
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link>{' '}&nbsp;/&nbsp; Diagnosis</div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>{copy.heroTitle}{' '}{copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}</h1>
          <p className="lead">{copy.heroLead}</p>
          <nav className="jumps" aria-label="On this page">
            <a href="#why">Why it matters</a>
            <a href="#explores">What it explores</a>
            <a href="#how">How it works</a>
            <a href="#receive">What you receive</a>
          </nav>
        </div>
      </section>
      <section className="section" style={{ paddingBottom: "0" }}>
        <div className="wrap">
          <div className="glance">
            <div>
              <div className="caps">Who it is for</div>
              <b>CEOs and leadership teams</b>
            </div>
            <div>
              <div className="caps">What it covers</div>
              <b>The four EXOSYSTEM™ dimensions</b>
            </div>
            <div>
              <div className="caps">You receive</div>
              <b>A diagnostic report and debrief</b>
            </div>
            <div>
              <div className="caps">Availability</div>
              <b>By enquiry now; online soon</b>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="why">
        <div className="wrap split">
          <div>
            <h2 className="h2">Why organisational diagnosis matters</h2>
            <p className="lead">
              Most performance problems show up as symptoms: missed targets, slow decisions, initiatives that fade. Treating symptoms one by one rarely works, because the causes sit in how the organisation works as a whole.
            </p>
            <p className="lead">
              The OED looks beneath the symptoms, so investment goes where it will actually make a difference.
            </p>
          </div>
          <div className="statements">
            <div className="statement">
              <h3>See the system, not just the symptoms</h3>
              <p>Understand how structure, process, decisions and behaviour interact.</p>
            </div>
            <div className="statement">
              <h3>Prioritise with evidence</h3>
              <p>Focus effort on the conditions that matter most.</p>
            </div>
            <div className="statement">
              <h3>Align the leadership team</h3>
              <p>Build a shared view of reality before deciding what to change.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section paper" id="explores">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">What the diagnosis explores</h2>
            <p className="lead">The OED is built on the four dimensions of SC's High-Performance EXOSYSTEM™.</p>
          </div>
          <div className="dims">
            <div className="dim">
              <small>01</small>
              <b>Management System</b>
              <p>
                How strategy, goals and reviews connect, so every level knows what matters and who owns it.
              </p>
            </div>
            <div className="dim">
              <small>02</small>
              <b>Work Process</b>
              <p>How work actually flows, and whether it is reliable without adding bureaucracy.</p>
            </div>
            <div className="dim">
              <small>03</small>
              <b>Decision Authority</b>
              <p>Who decides what, at which level, so decisions stop queueing at the top.</p>
            </div>
            <div className="dim">
              <small>04</small>
              <b>Empowerment</b>
              <p>The routines and leadership behaviours that let people act like owners.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="how">
        <div className="wrap">
          <div className="head"><h2 className="h2">How it works</h2></div>
          <div className="steps">
            <div className="step">
              <h3>Register your interest</h3>
              <p>Tell us about your organisation and what prompted the diagnosis.</p>
            </div>
            <div className="step">
              <h3>Share organisational input</h3>
              <p>Structured questionnaires and conversations with selected leaders and teams.</p>
              <span className="soon">Secure online input: coming</span>
            </div>
            <div className="step">
              <h3>Diagnostic analysis</h3>
              <p>SC analyses the input using its proprietary diagnostic methodology.</p>
              <span className="soon">AI-assisted analysis: coming</span>
            </div>
            <div className="step">
              <h3>Report and debrief</h3>
              <p>A customised report on sources of friction, with a leadership debrief.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section paper" id="receive">
        <div className="wrap split">
          <div>
            <h2 className="h2">What you receive</h2>
            <p className="lead">
              Clear, evidence-based insight into how your organisation is working, and where it is not.
            </p>
            <ul className="chev">
              <li>A customised diagnostic report</li>
              <li>Key sources of organisational friction, prioritised</li>
              <li>Potential intervention areas</li>
              <li>A leadership debrief with SC</li>
            </ul>
          </div>
          <div className="box">
            <div className="caps">Next steps</div>
            <h3>From diagnosis to action</h3>
            <p>
              Many organisations follow the OED with an Executive Dialogue or one of SC's three core offerings. Some use the findings internally. Either way, the choice is yours.
            </p>
            <div className="btns">
              <Link className="btn btn-navy" href="/contact?topic=OED">Start an assessment</Link>
              <Link className="btn btn-line" href="/transform">See core offerings</Link>
            </div>
            <p className="note" style={{ marginTop: "16px" }}>
              Online purchase and assessment will be added in a later phase. For now, start with a conversation.
            </p>
          </div>
        </div>
      </section>
      <section className="closing">
        <div className="wrap">
          <div>
            <h2>Ready to scale without chaos?</h2>
            <p>Start a conversation with SC about where your organisation is today.</p>
          </div>
          {' '}
          <Link className="btn btn-light" href="/contact">Talk to SC</Link>
        </div>
      </section>
    </>
  )
}
