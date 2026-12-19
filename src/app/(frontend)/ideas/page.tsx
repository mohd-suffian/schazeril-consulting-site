import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { getPageCopy, pageMetadata, getInsights } from '@/lib/content'
import { InsightsGrid } from '@/components/InsightsGrid'
import { BooksAndPodcasts } from '@/components/BooksAndPodcasts'

// Ideas pillar. Doubles as the Executive Insights listing (SOW page 5). Hero copy and SEO come from Payload (Page copy).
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
            <a href="#books">Books and podcasts</a>
            <a href="#frameworks">Frameworks</a>
          </nav>
        </div>
      </section>
      <section className="section" id="insights">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Executive Insights</h2>
            <p className="lead">Newest first. Filter by type.</p>
          </div>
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
            Items marked Sample are placeholders until SC's own content is published.
          </p>
        </div>
      </section>
      <section className="section paper" id="books">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Books and video podcasts</h2>
            <p className="lead">SC's published perspectives on organizational change, and conversations on record.</p>
          </div>
          <BooksAndPodcasts />
          <div className="btns">
            <Link className="arrow-link" href="/ideas/books">All books</Link>
            <Link className="arrow-link" href="/ideas/podcasts">All video podcasts</Link>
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
              <p>The routines and leadership behaviors that let people act like owners.</p>
            </div>
          </div>
        </div>
      </section>
      <Closing />
    </>
  )
}
