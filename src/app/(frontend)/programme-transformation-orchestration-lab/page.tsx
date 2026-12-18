import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata } from '@/lib/content'

// Ported from legacy/v2/programme-transformation-orchestration-lab.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'programme-transformation-orchestration-lab'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function ProgrammeTransformationOrchestrationLabPage() {
  const copy = await getPageCopy(KEY)
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link>
            {' '}&nbsp;/&nbsp;{' '}
            <Link href="/transform#programmes">Transform</Link>
            {' '}&nbsp;/&nbsp; Programmes
          </div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroLead}</p>
          <div className="nojump"></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="draft-flag">
            Template page. Structure is final; detailed programme content is draft for SC to confirm. Every programme uses this same template.
          </div>
          <div className="facts">
            <div className="fact">
              <div className="caps">Audience</div>
              <b>Senior leaders and transformation teams</b>
            </div>
            <div className="fact"><div className="caps">Format</div><b>Interactive lab</b></div>
            <div className="fact"><div className="caps">Delivery</div><b>Public or in-house</b></div>
            <div className="fact"><div className="caps">Status</div><b>On request</b></div>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: "56px" }}>
          <div className="tgrid">
            <h2>The challenge</h2>
            <div>
              <p className="lead" style={{ marginTop: "0" }}>
                Large transformations involve many functions, partners and workstreams. Without deliberate orchestration, activity grows while value lags behind.
              </p>
            </div>
          </div>
          <div className="tgrid">
            <h2>Who it is for</h2>
            <div>
              <ul className="chev">
                <li>Executives sponsoring enterprise or digital transformation</li>
                <li>Transformation Office and PMO leads</li>
                <li>Leaders of functions going through major change</li>
              </ul>
            </div>
          </div>
          <div className="tgrid">
            <h2>Outcomes</h2>
            <div>
              <div className="statements">
                <div className="statement">
                  <h3>Clearer orchestration</h3>
                  <p>A shared view of how workstreams, partners and leadership connect.</p>
                </div>
                <div className="statement">
                  <h3>Stronger governance</h3>
                  <p>Transformation governance that drives decisions, not just reporting.</p>
                </div>
                <div className="statement">
                  <h3>Sustained adoption</h3>
                  <p>Practical ways to move from go-live to value realisation.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="tgrid">
            <h2>Themes</h2>
            <div>
              <ul className="chev">
                <li>Orchestrating across functions and implementation partners</li>
                <li>Transformation governance and decision rights</li>
                <li>Readiness, adoption and value realisation</li>
                <li>Sustaining change after the programme ends</li>
              </ul>
            </div>
          </div>
          <div className="tgrid">
            <h2>Format and delivery</h2>
            <div>
              <p>
                Duration, schedule and fees to be confirmed by SC. Available as a public lab or as an in-house programme customised for one organisation.
              </p>
              <div className="btns">
                <Link className="btn btn-navy" href="/contact?topic=Programme">Enquire about this programme</Link>
                <Link className="btn btn-line" href="/transform#programmes">All programmes</Link>
              </div>
            </div>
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
