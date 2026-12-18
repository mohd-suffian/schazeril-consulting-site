import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata } from '@/lib/content'

// Ported from legacy/v2/situation-growth.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'situation-growth'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function SituationGrowthPage() {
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
                <li>Leaders are still involved in too many decisions</li>
                <li>The same coordination problems keep coming back</li>
                <li>Roles and responsibilities are unclear as new people join</li>
                <li>Critical processes depend on a few individuals</li>
                <li>Middle managers are stretched between operating and managing</li>
              </ul>
            </div>
          </div>
          <div>
            <h2 className="h2">Why it is harder than it looks</h2>
            <p className="lead">
              The things that made the business successful early on, such as speed, informality and closeness to the founder, are often what now hold it back. Adding people and systems without redesigning how the organisation works only adds complexity.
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
              <h3>Clarify structure and decision rights</h3>
              <p>So accountability is clear as the organisation grows.</p>
            </div>
            <div className="statement">
              <h3>Build a management rhythm</h3>
              <p>Goals, reviews and follow-through that work without constant founder involvement.</p>
            </div>
            <div className="statement">
              <h3>Standardise what matters</h3>
              <p>Reliable processes for critical work, without adding bureaucracy.</p>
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
            <Link className="start" href="/transform#o1">
              <div className="caps">Transform</div>
              <h3>Scaling Without Chaos</h3>
              <p>Strengthen the structures, governance and processes needed to scale with control.</p>
              <span className="arrow-link">See the offering</span>
            </Link>
            <Link className="start" href="/dialogue">
              <div className="caps">Dialogue</div>
              <h3>Scaling Without Chaos Executive Dialogue</h3>
              <p>A leadership conversation on the realities of growth and complexity.</p>
              <span className="arrow-link">Explore Dialogue</span>
            </Link>
            <Link className="start" href="/diagnosis">
              <div className="caps">Diagnosis</div>
              <h3>Organisational Effectiveness Diagnosis</h3>
              <p>Identify the real sources of friction before deciding what to change.</p>
              <span className="arrow-link">Explore the OED</span>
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
