import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata } from '@/lib/content'

// Ported from legacy/v2/situation-transformation.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'situation-transformation'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function SituationTransformationPage() {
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
                <li>The system went live, but people work around it</li>
                <li>Workstreams and implementation partners are not aligned</li>
                <li>Governance reports activity, not value</li>
                <li>Change fatigue is setting in</li>
                <li>Post-merger integration has stalled</li>
              </ul>
            </div>
          </div>
          <div>
            <h2 className="h2">Why it is harder than it looks</h2>
            <p className="lead">
              Technology and structural changes often move faster than the organisation's readiness to absorb them. Ownership is spread across functions and partners, so no one connects the effort end to end.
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
              <h3>Align readiness, adoption and governance</h3>
              <p>Across leadership, functions and implementation partners.</p>
            </div>
            <div className="statement">
              <h3>Strengthen the Transformation Office</h3>
              <p>Governance that drives decisions and value, not just reporting.</p>
            </div>
            <div className="statement">
              <h3>Focus on value realisation</h3>
              <p>Success measured after go-live, not at it.</p>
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
            <Link className="start" href="/transform#o2">
              <div className="caps">Transform</div>
              <h3>Enterprise Transformation & Organizational Coherence</h3>
              <p>Better-connected change efforts and a clearer path to value.</p>
              <span className="arrow-link">See the offering</span>
            </Link>
            <Link className="start" href="/programme-transformation-orchestration-lab">
              <div className="caps">Programme</div>
              <h3>Transformation Orchestration Lab</h3>
              <p>Build leadership capability to orchestrate and sustain transformation.</p>
              <span className="arrow-link">View programme</span>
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
