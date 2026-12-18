import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata } from '@/lib/content'

// Ported from legacy/v2/situation-performance.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'situation-performance'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function SituationPerformancePage() {
  const copy = await getPageCopy(KEY)
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link>{' '}&nbsp;/&nbsp; When organisations change</div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroLead}</p>
          <div className="nojump"></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap sit-grid">
          <div>
            <h2 className="h2">What it looks like</h2>
            <div style={{ marginTop: "24px" }}>
              <ul className="chev">
                <li>Targets missed without a clear cause</li>
                <li>Too many handoffs, approvals and rework</li>
                <li>Initiatives pile up while results stay flat</li>
                <li>Meetings that discuss but do not decide</li>
                <li>Teams that are busy but not effective</li>
              </ul>
            </div>
          </div>
          <div>
            <h2 className="h2">Why it is harder than it looks</h2>
            <p className="lead">
              Performance problems rarely have a single cause. Symptoms show up in one place while the causes sit elsewhere in the system. Fixing one function in isolation often just moves the problem.
            </p>
          </div>
        </div>
      </section>
      <section className="section navy">
        <div className="wrap exo">
          <div>
            <div className="caps">How SC approaches it</div>
            <h2 className="h2" style={{ marginTop: "14px" }}>Treat the system, not just the symptom.</h2>
            <p className="lead">
              SC works across the organisation, using the four dimensions of the High-Performance EXOSYSTEM™.
            </p>
          </div>
          <div className="statements">
            <div className="statement">
              <h3>Diagnose across the whole organisation</h3>
              <p>Management system, work process, decision authority and empowerment, together.</p>
            </div>
            <div className="statement">
              <h3>Prioritise with evidence</h3>
              <p>Focus on the conditions that matter most for performance.</p>
            </div>
            <div className="statement">
              <h3>Make targeted changes</h3>
              <p>Address root causes rather than launching another initiative.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section paper">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Where to start</h2>
            <p className="lead">Choose the entry point that fits where you are today.</p>
          </div>
          <div className="starts">
            <Link className="start" href="/diagnosis">
              <div className="caps">Diagnosis</div>
              <h3>Organisational Effectiveness Diagnosis</h3>
              <p>Identify the real sources of friction before deciding what to change.</p>
              <span className="arrow-link">Explore the OED</span>
            </Link>
            <Link className="start" href="/transform#o1">
              <div className="caps">Transform</div>
              <h3>Scaling Without Chaos</h3>
              <p>When the diagnosis points to the operating model.</p>
              <span className="arrow-link">See the offering</span>
            </Link>
            <Link className="start" href="/transform#o3">
              <div className="caps">Advisory</div>
              <h3>SC Executive Advisor</h3>
              <p>A confidential thinking partner for your most important organisational questions.</p>
              <span className="arrow-link">Learn more</span>
            </Link>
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
