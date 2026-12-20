import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { getPageCopy, pageMetadata, getOnePager } from '@/lib/content'

// How We Help (SOW page 4). Hero copy and SEO come from Payload (Page copy). Offer and approach copy from SC's 20 Dec 2026 feedback.
const KEY = 'transform'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function TransformPage() {
  const copy = await getPageCopy(KEY)
  const onePager = await getOnePager()
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link>{' '}&nbsp;/&nbsp; Transform</div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>{copy.heroTitle}{' '}{copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}</h1>
          <p className="lead">{copy.heroLead}</p>
          <nav className="jumps" aria-label="On this page">
            <a href="#offerings">Three ways</a>
            <a href="#approach">Our approach</a>
            <a href="#engage">How we engage</a>
            <a href="#programs">Programs</a>
          </nav>
        </div>
      </section>
      <section className="section" id="offerings">
        <div className="wrap">
          <div className="head intro">
            <div className="caps">Transform</div>
            <h2 className="h2" style={{ marginTop: '14px' }}>Three ways to move forward</h2>
            <p className="lead">
              Every organization faces different challenges. Some need a fresh perspective. Others need transformation orchestrated across the enterprise. And some leaders simply need an experienced thinking partner.
            </p>
            <p className="copy">
              SCHAZERIL CONSULTING offers three ways to engage, depending on the challenge, the scale of change and the support required.
            </p>
          </div>
          <div className="ocards">
            <a className="ocard" href="#o1">
              <span className="n">01</span>
              <h3>Conversation &amp; Executive Dialogue</h3>
              <p>Understand the challenge. Challenge assumptions. Create clarity.</p>
              <span className="kind">Dialogue-led engagement</span>
              <span className="arrow-link">Details</span>
            </a>
            {' '}
            <a className="ocard" href="#o2">
              <span className="n">02</span>
              <h3>Enterprise Transformation Orchestration</h3>
              <p>Plan, align and orchestrate organisation-wide change.</p>
              <span className="kind">Transformation-led engagement</span>
              <span className="arrow-link">Details</span>
            </a>
            {' '}
            <a className="ocard" href="#o3">
              <span className="n">03</span>
              <h3>Executive Advisory</h3>
              <p>An independent thinking partner for leaders.</p>
              <span className="kind">Relationship-led engagement</span>
              <span className="arrow-link">Details</span>
            </a>
          </div>
          <div style={{ marginTop: "48px" }}>
            <div className="offer two" id="o1">
              <div className="num">01</div>
              <div>
                <h3>Conversation &amp; Executive Dialogue</h3>
                <p className="for">Start with better questions. Find clarity before committing to change.</p>
                <p>
                  Meaningful transformation begins with understanding the real organizational challenges, not rushing into solutions.
                </p>
                <p>
                  SC facilitates focused conversations and executive dialogues that help business owners, leadership teams and organizations examine their assumptions, surface underlying issues and explore what it takes to improve organizational performance.
                </p>
                <p>Engagements include:</p>
                <ul className="engagements">
                  <li>
                    <b>Scaling Without Chaos (SWC)</b>: helping SME business owners and leaders understand the organizational challenges that come with growth, and what needs to evolve to scale sustainably.
                  </li>
                  <li>
                    <b>Transformation That Sticks (TTS)</b>: engaging leaders in the challenges of making transformation meaningful, executable and sustainable, rather than allowing it to become another temporary initiative.
                  </li>
                  <li>
                    <b>Book Dialogues</b>: facilitated conversations using SC&apos;s books as a starting point to challenge conventional thinking and explore practical implications for organizations.
                  </li>
                </ul>
                <p>
                  These engagements create awareness, encourage meaningful discussion and help leaders identify where further action may be needed.
                </p>
                <div className="btns" style={{ marginTop: "22px" }}>
                  <Link className="arrow-link" href="/contact?topic=Dialogue">Discuss this offering</Link>
                </div>
              </div>
            </div>
            <div className="offer two" id="o2">
              <div className="num">02</div>
              <div>
                <h3>Enterprise Transformation Orchestration</h3>
                <p className="for">Turning transformation ambition into coordinated organizational action.</p>
                <p>
                  We help organizations plan and orchestrate the full scope of organizational change, from strategic intent and organizational readiness through to execution and sustained outcomes.
                </p>
                <p>
                  SC works with leadership to connect transformation priorities, organizational structures, management systems, work processes, decision authority and people capabilities into one coherent effort.
                </p>
                <p>
                  The focus is not simply on managing a portfolio of projects. It is on ensuring that the organization is ready, aligned and equipped to translate transformation ambition into business results.
                </p>
                <div className="btns" style={{ marginTop: "22px" }}>
                  <Link className="arrow-link" href="/contact?topic=Transform">Discuss this offering</Link>
                </div>
              </div>
            </div>
            <div className="offer two" id="o3">
              <div className="num">03</div>
              <div>
                <h3>Executive Advisory</h3>
                <p className="for">Your organizational thinking partner.</p>
                <p>
                  A flexible, ongoing advisory relationship for business owners, CEOs and senior leaders navigating complex organizational and business decisions.
                </p>
                <p>
                  SC provides direct access to an experienced, independent perspective: a confidential sounding board to help leaders challenge assumptions, think through difficult questions, clarify priorities and consider the implications of their decisions.
                </p>
                <p>
                  Whether dealing with organizational change, growth challenges, leadership issues or execution gaps, leaders have a trusted thinking partner to turn to when they need one.
                </p>
                <p>
                  This is not a consulting project or a prescribed transformation programme. It is access to independent counsel, practical insights and constructive challenge when they matter most.
                </p>
                <div className="btns" style={{ marginTop: "22px" }}>
                  <Link className="arrow-link" href="/contact?topic=Advisory">Discuss this offering</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="download" id="one-pager">
            <div>
              <div className="caps">Executive Advisory</div>
              <h3>SC Executive Advisor</h3>
              <p>An introduction to SC&apos;s Executive Advisory, for sharing with your leadership team.</p>
            </div>
            {onePager ? (
              <a className="btn btn-navy" href={onePager.url} download target="_blank" rel="noopener">
                {onePager.isPdf ? 'Download PDF' : 'Download'}{onePager.size ? ` (${onePager.size})` : ''}
              </a>
            ) : (
              <span className="note">One-pager to be supplied by SC</span>
            )}
          </div>
        </div>
      </section>
      <section className="section navy" id="approach">
        <div className="wrap exo">
          <div>
            <div className="caps">Our approach</div>
            <h2 className="h2" style={{ marginTop: "14px" }}>The High-Performance EXOSYSTEM<sup className="tm">™</sup></h2>
            <p className="lead"><b>Performance at Scale Is a System, Not an Initiative.</b></p>
            <p className="copy">
              The High-Performance EXOSYSTEM<sup className="tm">™</sup> is SC&apos;s way of understanding how an organization works as one interconnected system.
            </p>
            <p className="copy">
              Organizational performance does not come from isolated improvements in structure, processes or people. It emerges when four essential elements work together.
            </p>
            <p className="copy">
              These four elements are interdependent. A well-designed process cannot perform effectively when decisions are constantly escalated. Empowerment cannot flourish without clear authority and accountability. Management systems lose their value when they are disconnected from how work actually gets done.
            </p>
            <p className="copy">
              The EXOSYSTEM<sup className="tm">™</sup> brings these elements together to help organizations reduce friction, strengthen organizational coherence and deliver sustained performance.
            </p>
            <p className="copy strong">
              Because performance is not engineered through isolated initiatives. It is built through how the entire organization works together.
            </p>
            <div className="statements" style={{ marginTop: "30px" }}>
              <div className="statement">
                <h3>Whole-organization perspective</h3>
                <p>Strategy, structure, process and behavior treated as one system.</p>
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
              <p>The routines and leadership behaviors that let people act like owners.</p>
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
                A confidential thinking partner for senior leaders: four 30-minute conversations a month on your most important organizational questions.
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
              <p>Building leadership and internal team capability that remains in the organization.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section paper" id="programs">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Capability Development and Learning Programs</h2>
            <p className="lead">
              Executive programs, organizational labs and workshops designed to strengthen the organizational, leadership and workforce capabilities needed for sustained performance. They complement the three core offerings.
            </p>
          </div>
          <div className="progs">
            <Link className="prog" href="/contact?topic=Program">
              <div className="top">
                <span className="caps">Lab</span>
                <span className="status">On request</span>
              </div>
              <h3>Transformation Orchestration Lab</h3>
              <p>
                Strengthening leadership capability to orchestrate and sustain enterprise transformation.
              </p>
              <span className="arrow-link">Inquire</span>
            </Link>
            <Link className="prog" href="/contact?topic=Program">
              <div className="top">
                <span className="caps">Lab</span>
                <span className="status">On request</span>
              </div>
              <h3>Future-Ready Workforce</h3>
              <p>
                Developing the capabilities, roles and organizational conditions required for the future of work.
              </p>
              <span className="arrow-link">Inquire</span>
            </Link>
            <Link className="prog" href="/contact?topic=Program">
              <div className="top">
                <span className="caps">Program</span>
                <span className="status">On request</span>
              </div>
              <h3>Enterprise AI Ethics: Understanding AI. Preserving Human Capability. Sustaining Organizational Resilience.</h3>
              <p>
                Understanding AI, preserving human judgment and capability, and ensuring responsible adoption, accountability and organizational resilience.
              </p>
              <span className="arrow-link">Inquire</span>
            </Link>
            <Link className="prog" href="/contact?topic=Program">
              <div className="top">
                <span className="caps">Program</span>
                <span className="status">On request</span>
              </div>
              <h3>Beyond Individuals: Building Capability That Endures</h3>
              <p>Developing talent, preparing successors and sustaining organizational performance.</p>
              <span className="arrow-link">Inquire</span>
            </Link>
          </div>
          <p className="note" style={{ marginTop: "24px" }}>
            The portfolio grows over time. Ask SC about current programs and in-house delivery.
          </p>
        </div>
      </section>
      <Closing />
    </>
  )
}
