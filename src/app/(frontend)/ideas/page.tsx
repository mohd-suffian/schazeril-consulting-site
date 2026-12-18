import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata, getInsights } from '@/lib/content'
import { InsightsGrid } from '@/components/InsightsGrid'

// Ported from legacy/v2/ideas.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'ideas'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function IdeasPage() {
  const copy = await getPageCopy(KEY)
  const insights = await getInsights()
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link>{' '}&nbsp;/&nbsp; Ideas</div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>{copy.heroTitle}{' '}{copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}</h1>
          <p className="lead">{copy.heroLead}</p>
          <nav className="jumps" aria-label="On this page">
            <a href="#insights">Insights</a>
            <a href="#books">Books</a>
            <a href="#frameworks">Frameworks</a>
          </nav>
        </div>
      </section>
      <section className="section" id="insights">
        <div className="wrap">
          <div className="filters" role="tablist">
            <button className="on" data-cat="all">All</button>
            <button data-cat="ei">Executive Insights</button>
            <button data-cat="oi">Outside-In</button>
            {' '}
            <button data-cat="ar">Articles and Research</button>
            <button data-cat="pv">Podcasts and Videos</button>
            <button data-cat="fw">Frameworks</button>
          </div>
          <InsightsGrid items={insights} />
          <p className="note" style={{ marginTop: "26px" }}>
            Items marked Sample are placeholders. In the live site, SC publishes and categorises content through the content management system.
          </p>
        </div>
      </section>
      <section className="section paper" id="books">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Books</h2>
            <p className="lead">SC's published perspectives on organisational change.</p>
          </div>
          <div className="books">
            <div className="book">
              <div className="cover">
                <small>Schazeril Consulting</small>
                <div>
                  <div className="bar"></div>
                  <b style={{ display: "block", marginTop: "10px" }}>Enough Change</b>
                </div>
              </div>
              <div>
                <div className="caps" style={{ color: "var(--gold)" }}>Book</div>
                <h3>Enough Change</h3>
                <p>
                  An SC publication on organisational change. Synopsis and cover to be supplied by SC.
                </p>
                <Link className="arrow-link" href="/ideas#books">Learn more</Link>
              </div>
            </div>
            <div className="book">
              <div className="cover alt">
                <small>Schazeril Consulting</small>
                <div>
                  <div className="bar"></div>
                  <b style={{ display: "block", marginTop: "10px" }}>What Change?</b>
                </div>
              </div>
              <div>
                <div className="caps" style={{ color: "var(--gold)" }}>Book</div>
                <h3>What Change?</h3>
                <p>
                  An SC publication on organisational change. Synopsis and cover to be supplied by SC.
                </p>
                <Link className="arrow-link" href="/ideas#books">Learn more</Link>
              </div>
            </div>
            <div className="media">
              <div className="caps">SC | Outside-In</div>
              <h3>Perspectives from outside the organisation looking in</h3>
              <p>Independent observations on how organisations grow, stall and transform.</p>
              <div style={{ marginTop: "20px" }}>
                <Link className="btn btn-light btn-sm" href="/ideas#insights">Read Outside-In</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="frameworks">
        <div className="wrap exo">
          <div>
            <h2 className="h2">Frameworks and perspectives</h2>
            <p className="lead">
              The High-Performance EXOSYSTEM™ is the intellectual foundation connecting everything SC does. It is revealed progressively: start with the challenge, then explore the system behind it.
            </p>
            <div className="btns">
              <Link className="arrow-link" href="/transform#approach">How the EXOSYSTEM™ informs our work</Link>
            </div>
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
