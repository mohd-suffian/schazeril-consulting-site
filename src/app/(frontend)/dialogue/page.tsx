import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { getPageCopy, pageMetadata } from '@/lib/content'

// Ported from legacy/v2/dialogue.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'dialogue'

// Hidden until SC supplies session dates and photos (same rule as SC's 20 Dec 2026 feedback: hide what has no content).
// Set to true to bring a section back.
const SHOW_SESSIONS = false
const SHOW_PHOTOS = false

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function DialoguePage() {
  const copy = await getPageCopy(KEY)
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> &nbsp;/&nbsp; Dialogue
          </div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>
            {copy.heroTitle} {copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}
          </h1>
          <p className="lead">{copy.heroLead}</p>
          <nav className="jumps" aria-label="On this page">
            <a href="#swc">Scaling Without Chaos</a>
            <a href="#formats">Formats</a>
            {SHOW_SESSIONS ? <a href="#upcoming">Upcoming sessions</a> : null}
            {SHOW_PHOTOS ? <a href="#previous">Previous dialogues</a> : null}
          </nav>
        </div>
      </section>
      <section className="section" style={{ paddingBottom: '0' }}>
        <div className="wrap">
          <div className="glance">
            <div>
              <div className="caps">Who it is for</div>
              <b>Business owners, CEOs and senior leaders</b>
            </div>
            <div>
              <div className="caps">Format</div>
              <b>Facilitated leadership conversation</b>
            </div>
            <div>
              <div className="caps">Delivery</div>
              <b>Public or private sessions</b>
            </div>
            <div>
              <div className="caps">Next session</div>
              <b>To be announced</b>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="swc">
        <div className={SHOW_PHOTOS ? 'wrap split' : 'wrap'}>
          <div>
            <div className="caps" style={{ color: 'var(--gold)' }}>
              Flagship
            </div>
            <h2 className="h2" style={{ marginTop: '12px' }}>
              Scaling Without Chaos Executive Dialogue
            </h2>
            <p className="lead">
              A leadership conversation on why growth so often outpaces the operating model, and
              what it takes to scale with clarity and control.
            </p>
            <p className="lead">
              These are conversations, not training sessions. Leaders leave with sharper questions
              and a clearer view of their own organization.
            </p>
            <div className="btns">
              <Link className="btn btn-navy" href="/contact?topic=Dialogue">
                Register interest
              </Link>
            </div>
          </div>
          {SHOW_PHOTOS ? (
            <div className="slot" style={{ minHeight: '420px' }}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect x="3" y="6" width={18} height={14} rx="2"></rect>
                <circle cx="12" cy="13" r="3.5"></circle>
                <path d="M8 6l1.5-2h5L16 6"></path>
              </svg>
              <b>An actual Scaling Without Chaos Executive Dialogue session</b>
              <small>Photo to be supplied by SC</small>
            </div>
          ) : null}
        </div>
      </section>
      <section className="section paper" id="formats">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Formats</h2>
          </div>
          <div className="boxes">
            <div className="box">
              <div className="caps">Public</div>
              <h3>Open Executive Dialogues</h3>
              <p>Sessions for leaders from different organizations to exchange perspectives.</p>
            </div>
            <div className="box">
              <div className="caps">Private</div>
              <h3>Leadership team dialogues</h3>
              <p>A facilitated conversation for one leadership team, on its own challenges.</p>
            </div>
            <div className="box">
              <div className="caps">Partner</div>
              <h3>Hosted conversations</h3>
              <p>Dialogues delivered with industry bodies and partner organizations.</p>
            </div>
          </div>
          <p className="note" style={{ marginTop: '24px' }}>
            Executive Dialogues are leadership conversations. Structured capability-development
            programs sit under <Link href="/transform/capability">Capability Development</Link>.
          </p>
        </div>
      </section>
      {SHOW_SESSIONS ? (
        <section className="section" id="upcoming">
          <div className="wrap">
            <div className="head">
              <h2 className="h2">Upcoming sessions</h2>
              <p className="lead">
                Registration and payment will be available online. Dates below are placeholders
                until SC confirms its calendar.
              </p>
            </div>
            <div className="sessions">
              <div className="session">
                <div className="when">
                  Date to be announced<small>Kuala Lumpur</small>
                </div>
                <div>
                  <h3>
                    Scaling Without Chaos Executive Dialogue
                    <span className="sample">Sample</span>
                  </h3>
                  <p>Public session for business owners, CEOs and senior leaders.</p>
                </div>
                <Link className="btn btn-line btn-sm" href="/contact?topic=Dialogue">
                  Register interest
                </Link>
              </div>
              <div className="session">
                <div className="when">
                  On request<small>In-house</small>
                </div>
                <div>
                  <h3>
                    Private Executive Dialogue for leadership teams
                    <span className="sample">Sample</span>
                  </h3>
                  <p>Tailored to one organization's growth or transformation agenda.</p>
                </div>
                <Link className="btn btn-line btn-sm" href="/contact?topic=Dialogue">
                  Inquire
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}
      {SHOW_PHOTOS ? (
        <section className="section paper" id="previous">
          <div className="wrap">
            <div className="head">
              <h2 className="h2">Previous dialogues</h2>
              <p className="lead">Selected highlights from past sessions.</p>
            </div>
            <div className="boxes">
              <div className="slot">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect x="3" y="6" width={18} height={14} rx="2"></rect>
                  <circle cx="12" cy="13" r="3.5"></circle>
                  <path d="M8 6l1.5-2h5L16 6"></path>
                </svg>
                <b>Leaders in discussion at a past Dialogue</b>
                <small>Photo to be supplied by SC</small>
              </div>
              <div className="slot">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect x="3" y="6" width={18} height={14} rx="2"></rect>
                  <circle cx="12" cy="13" r="3.5"></circle>
                  <path d="M8 6l1.5-2h5L16 6"></path>
                </svg>
                <b>Schazeril facilitating a session</b>
                <small>Photo to be supplied by SC</small>
              </div>
              <div className="slot">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect x="3" y="6" width={18} height={14} rx="2"></rect>
                  <circle cx="12" cy="13" r="3.5"></circle>
                  <path d="M8 6l1.5-2h5L16 6"></path>
                </svg>
                <b>Group photo or key moment from a session</b>
                <small>Photo to be supplied by SC</small>
              </div>
            </div>
          </div>
        </section>
      ) : null}
      <Closing />
    </>
  )
}
