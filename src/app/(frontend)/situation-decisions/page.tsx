import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata } from '@/lib/content'

// Ported from legacy/v2/situation-decisions.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'situation-decisions'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function SituationDecisionsPage() {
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
                <li>Escalation is the default behaviour</li>
                <li>Capable people wait for instructions</li>
                <li>Strategic topics are squeezed out of leadership meetings</li>
                <li>Leaders lack an independent sounding board for big moves</li>
                <li>Empowerment is talked about but not felt</li>
              </ul>
            </div>
          </div>
          <div>
            <h2 className="h2">Why it is harder than it looks</h2>
            <p className="lead">
              Decision authority is rarely designed; it accumulates. Empowerment is often announced rather than built. Leaders end up carrying decisions the organisation should be able to make, and have few people to think the big ones through with.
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
              <h3>Define decision authority</h3>
              <p>Who decides what, at which level, with what information.</p>
            </div>
            <div className="statement">
              <h3>Build empowerment routines</h3>
              <p>The habits and leadership behaviours that let people act like owners.</p>
            </div>
            <div className="statement">
              <h3>Support the leaders themselves</h3>
              <p>A confidential, experienced thinking partner for the decisions that matter.</p>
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
            <Link className="start" href="/transform#o3">
              <div className="caps">Advisory</div>
              <h3>SC Executive Advisor</h3>
              <p>A confidential thinking partner for your most important organisational questions.</p>
              <span className="arrow-link">Learn more</span>
            </Link>
            <Link className="start" href="/transform#o3">
              <div className="caps">Transform</div>
              <h3>Executive Advisory & Transformation Capability</h3>
              <p>Senior practitioner support and capability that stays in the organisation.</p>
              <span className="arrow-link">See the offering</span>
            </Link>
            <Link className="start" href="/dialogue">
              <div className="caps">Dialogue</div>
              <h3>Scaling Without Chaos Executive Dialogue</h3>
              <p>A leadership conversation on the realities of growth and complexity.</p>
              <span className="arrow-link">Explore Dialogue</span>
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
