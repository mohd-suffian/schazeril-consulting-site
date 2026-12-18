import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata } from '@/lib/content'

// Ported from legacy/v2/transform.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'transform'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function TransformPage() {
  const copy = await getPageCopy(KEY)
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link>{' '}&nbsp;/&nbsp; Transform</div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>{copy.heroTitle}{' '}{copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}</h1>
          <p className="lead">{copy.heroLead}</p>
          <nav className="jumps" aria-label="On this page">
            <a href="#offerings">Core offerings</a>
            <a href="#approach">Our approach</a>
            <a href="#engage">How we engage</a>
            <a href="#programmes">Programmes</a>
            <a href="#evidence">Evidence</a>
          </nav>
        </div>
      </section>
      <section className="section" id="offerings">
        <div className="wrap">
          <div className="head"><h2 className="h2">Three ways to strengthen how your organisation works</h2></div>
          <div className="ocards">
            <a className="ocard" href="#o1">
              <span className="n">01</span>
              <h3>Scaling Without Chaos</h3>
              <p>For growing businesses where growth is outpacing the operating model.</p>
              <span className="arrow-link">Details</span>
            </a>
            {' '}
            <a className="ocard" href="#o2">
              <span className="n">02</span>
              <h3>Enterprise Transformation & Organizational Coherence</h3>
              <p>For organisations navigating ERP, restructuring, M&A or major change.</p>
              <span className="arrow-link">Details</span>
            </a>
            {' '}
            <a className="ocard" href="#o3">
              <span className="n">03</span>
              <h3>Executive Advisory & Transformation Capability</h3>
              <p>For leadership teams that need senior practitioner support.</p>
              <span className="arrow-link">Details</span>
            </a>
          </div>
          <div style={{ marginTop: "48px" }}>
            <div className="offer" id="o1">
              <div className="num">01</div>
              <div>
                <h3>Scaling Without Chaos</h3>
                <p className="for">For growing businesses where growth is outpacing the operating model.</p>
                <p>
                  SC strengthens the structures, governance, decision rights and management processes needed to scale with greater clarity and control.
                </p>
                <div className="btns" style={{ marginTop: "22px" }}>
                  <Link className="arrow-link" href="/contact?topic=Transform">Discuss this offering</Link>
                </div>
              </div>
              <div className="outcome">
                <div className="caps">Intended outcome</div>
                <p>
                  A more scalable operating model, with clearer accountability and fewer recurring coordination problems.
                </p>
              </div>
            </div>
            <div className="offer" id="o2">
              <div className="num">02</div>
              <div>
                <h3>Enterprise Transformation & Organizational Coherence</h3>
                <p className="for">
                  For organisations navigating ERP or digital transformation, restructuring, M&A, or major strategic change.
                </p>
                <p>
                  SC works across leadership, functions and implementation partners to align organisational readiness, adoption, governance and execution.
                </p>
                <div className="btns" style={{ marginTop: "22px" }}>
                  <Link className="arrow-link" href="/contact?topic=Transform">Discuss this offering</Link>
                </div>
              </div>
              <div className="outcome">
                <div className="caps">Intended outcome</div>
                <p>
                  Better-connected change efforts, stronger adoption and a clearer path from transformation activity to value realisation.
                </p>
              </div>
            </div>
            <div className="offer" id="o3">
              <div className="num">03</div>
              <div>
                <h3>Executive Advisory & Transformation Capability</h3>
                <p className="for">
                  For leadership teams that need senior practitioner support or want to strengthen internal change capability.
                </p>
                <p>
                  SC provides executive advisory, Transformation Office and PMO support, and capability development for leaders and internal teams.
                </p>
                <div className="btns" style={{ marginTop: "22px" }}>
                  <Link className="arrow-link" href="/contact?topic=Transform">Discuss this offering</Link>
                </div>
              </div>
              <div className="outcome">
                <div className="caps">Intended outcome</div>
                <p>
                  Stronger executive decisions, more coherent transformation governance and capability that remains in the organisation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section navy" id="approach">
        <div className="wrap exo">
          <div>
            <div className="caps">Our approach</div>
            <h2 className="h2" style={{ marginTop: "14px" }}>The High-Performance EXOSYSTEM™</h2>
            <p className="lead">
              SC works on the organisation as a whole, not one function or initiative at a time. Every engagement draws on four underlying dimensions, applied to your context.
            </p>
            <div className="statements">
              <div className="statement">
                <h3>Whole-organisation perspective</h3>
                <p>Strategy, structure, process and behaviour treated as one system.</p>
              </div>
              <div className="statement">
                <h3>Senior, hands-on practitioners</h3>
                <p>Experience from running transformation, not only advising on it.</p>
              </div>
              <div className="statement">
                <h3>Adoption and sustained change</h3>
                <p>Success measured by what still works after SC steps back.</p>
              </div>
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
      <section className="section" id="engage">
        <div className="wrap">
          <div className="head"><h2 className="h2">How we engage</h2></div>
          <div className="boxes">
            <div className="box">
              <div className="caps">Executive Advisory</div>
              <h3>SC Executive Advisor</h3>
              <p>
                A confidential thinking partner for senior leaders: four 30-minute conversations a month on your most important organisational questions.
              </p>
            </div>
            <div className="box">
              <div className="caps">Delivery support</div>
              <h3>Transformation Office and PMO</h3>
              <p>
                Senior support to set up and run transformation governance that connects activity to value.
              </p>
            </div>
            <div className="box">
              <div className="caps">Capability</div>
              <h3>Capability development</h3>
              <p>Building leadership and internal team capability that remains in the organisation.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section paper" id="programmes">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Capability Development and Learning Programmes</h2>
            <p className="lead">
              Executive programmes, organisational labs and workshops designed to strengthen the organisational, leadership and workforce capabilities needed for sustained performance. They complement the three core offerings.
            </p>
          </div>
          <div className="progs">
            <Link className="prog" href="/programme-transformation-orchestration-lab">
              <div className="top">
                <span className="caps">Lab</span>
                <span className="status">On request</span>
              </div>
              <h3>Transformation Orchestration Lab</h3>
              <p>
                Strengthening leadership capability to orchestrate and sustain enterprise transformation.
              </p>
              <span className="arrow-link">View programme</span>
            </Link>
            <Link className="prog" href="/contact?topic=Programme">
              <div className="top">
                <span className="caps">Lab</span>
                <span className="status">On request</span>
              </div>
              <h3>AI & Organisational Readiness Lab</h3>
              <p>
                Examining whether organisations are structurally and organisationally ready to adopt and leverage AI.
              </p>
              <span className="arrow-link">Enquire</span>
            </Link>
            <Link className="prog" href="/contact?topic=Programme">
              <div className="top">
                <span className="caps">Lab</span>
                <span className="status">On request</span>
              </div>
              <h3>Future-Ready Workforce</h3>
              <p>
                Developing the capabilities, roles and organisational conditions required for the future of work.
              </p>
              <span className="arrow-link">Enquire</span>
            </Link>
            <Link className="prog" href="/contact?topic=Programme">
              <div className="top">
                <span className="caps">Lab</span>
                <span className="status">On request</span>
              </div>
              <h3>Enterprise AI Ethics Lab</h3>
              <p>
                Building organisational understanding of responsible AI adoption, governance and accountability.
              </p>
              <span className="arrow-link">Enquire</span>
            </Link>
          </div>
          <p className="note" style={{ marginTop: "24px" }}>
            The portfolio grows over time. In the live site, SC adds, updates and archives programmes through the content management system.
          </p>
        </div>
      </section>
      <section className="section" id="evidence">
        <div className="wrap split">
          <div>
            <h2 className="h2">Evidence of impact</h2>
            <p className="lead">
              Selected case studies will be published here with client permission, showing the challenge, SC's approach and the results.
            </p>
            <div className="btns"><Link className="arrow-link" href="/contact">Ask about relevant experience</Link></div>
          </div>
          <div className="slot" style={{ minHeight: "360px" }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <rect x="3" y="6" width={18} height={14} rx="2"></rect>
              <circle cx="12" cy="13" r="3.5"></circle>
              <path d="M8 6l1.5-2h5L16 6"></path>
            </svg>
            <b>Case study: challenge, approach and results, with client approval</b>
            <small>Photo to be supplied by SC</small>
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
