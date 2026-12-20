import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { getPageCopy, pageMetadata, getInsights, getPodcasts } from '@/lib/content'
import { InsightsGrid } from '@/components/InsightsGrid'
import { BooksAndPodcasts } from '@/components/BooksAndPodcasts'

// Home page (SOW page 1). Hero copy and SEO come from Payload (Page copy).
const KEY = 'home'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function HomePage() {
  const copy = await getPageCopy(KEY)
  const insights = await getInsights({ homeOnly: true })
  const hasPodcasts = (await getPodcasts()).length > 0
  return (
    <>
      <section className="hero2">
        <div className="wrap">
          <div className="hero2-grid">
            <div>
              <div className="caps">{copy.heroCaps}</div>
              <h1>{copy.heroTitle}{' '}{copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}</h1>
              <p className="lead">{copy.heroLead}</p>
              <div className="btns">
                <Link className="btn btn-light" href="/contact">Start a Conversation</Link>
                <a className="btn btn-ghost" href="#familiar">Where are you today?</a>
              </div>
            </div>
            <div className="mantra2">
              <p><span>Performance</span>is engineered.</p>
              <p><span>Culture</span>is shaped.</p>
              <p><span>Transformation</span>is intentional.</p>
            </div>
          </div>
          <nav className="ways2" aria-label="Four ways to engage">
            <Link className="way2" href="/ideas">
              <small>Ideas</small>
              <b>How SC thinks{' '}<i>→</i></b>
              <span>Insights, books and frameworks</span>
            </Link>
            {' '}
            <Link className="way2" href="/diagnosis">
              <small>Diagnosis</small>
              <b>See what's real{' '}<i>→</i></b>
              <span>Organizational Effectiveness Diagnosis</span>
            </Link>
            {' '}
            <Link className="way2" href="/dialogue">
              <small>Dialogue</small>
              <b>Talk it through{' '}<i>→</i></b>
              <span>Scaling Without Chaos Executive Dialogue</span>
            </Link>
            {' '}
            <Link className="way2" href="/transform">
              <small>Transform</small>
              <b>Make it happen{' '}<i>→</i></b>
              <span>Three core offerings and programs</span>
            </Link>
          </nav>
        </div>
      </section>
      <section className="section" id="familiar">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Does this sound familiar?</h2>
            <p className="lead">
              Most organizations do not lack strategy. They lack the organizational conditions to execute it as they grow.
            </p>
          </div>
          <div className="situations">
            <Link className="situation" href="/transform#o1">
              <h3>Growth is outpacing how the organization works.</h3>
              <p>
                What worked at fifty people is straining at five hundred. Coordination problems keep coming back.
              </p>
              <span className="go">How SC helps</span>
            </Link>
            {' '}
            <Link className="situation" href="/diagnosis">
              <h3>Performance is slowing, and no one can say exactly why.</h3>
              <p>The symptoms are visible, but the underlying sources of friction are not.</p>
              <span className="go">How SC helps</span>
            </Link>
            {' '}
            <Link className="situation" href="/transform#o2">
              <h3>A major transformation is not delivering the value expected.</h3>
              <p>
                ERP, restructuring or M&A activity is running, but adoption and value realization lag behind.
              </p>
              <span className="go">How SC helps</span>
            </Link>
            {' '}
            <Link className="situation" href="/transform#o3">
              <h3>Too many decisions still land on the leadership team.</h3>
              <p>
                Senior leaders need a trusted practitioner perspective, and stronger capability inside the organization.
              </p>
              <span className="go">How SC helps</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section navy">
        <div className="wrap exo">
          <div>
            <div className="caps">The thinking behind SC</div>
            <h2 className="h2" style={{ marginTop: "14px" }}>Performance at scale is a system, not an initiative.</h2>
            <p className="lead">
              The High-Performance EXOSYSTEM<sup className="tm">™</sup> is how SC sees organizations: as one interconnected system rather than a collection of separate functions, projects and initiatives. Sustained performance comes from how the whole organization works together.
            </p>
            <div className="btns">
              <Link className="btn btn-light" href="/transform#approach">Explore the EXOSYSTEM<sup className="tm">™</sup></Link>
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
      <section className="section paper">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Four ways to engage with SC</h2>
            <p className="lead">Start wherever is most useful to you. There is no fixed path.</p>
          </div>
          <div className="pillars">
            <Link className="pillar" href="/ideas">
              <div className="caps">Ideas</div>
              <h3>How SC thinks</h3>
              <p>Executive Insights, books and frameworks.</p>
              <span className="arrow-link">Explore Ideas</span>
            </Link>
            {' '}
            <Link className="pillar" href="/diagnosis">
              <div className="caps">Diagnosis</div>
              <h3>Understanding organizational reality</h3>
              <p>
                The Organizational Effectiveness Diagnosis (OED) identifies the sources of friction.
              </p>
              <span className="arrow-link">Explore Diagnosis</span>
            </Link>
            {' '}
            <Link className="pillar" href="/dialogue">
              <div className="caps">Dialogue</div>
              <h3>Conversations that matter</h3>
              <p>
                Scaling Without Chaos Executive Dialogues for business owners, CEOs and senior leaders.
              </p>
              <span className="arrow-link">Explore Dialogue</span>
            </Link>
            {' '}
            <Link className="pillar" href="/transform">
              <div className="caps">Transform</div>
              <h3>From understanding to action</h3>
              <p>Three core offerings and capability programs that create sustained improvement.</p>
              <span className="arrow-link">Explore Transform</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">What clients achieve</h2>
            <p className="lead">The outcomes leaders engage SC for.</p>
          </div>
          <div className="lessmore">
            <div className="lm">
              <h3>Growth that holds.</h3>
              <div className="row less"><b>Less</b><span>Recurring coordination problems</span></div>
              <div className="row more">
                <b>More</b>
                <span>A scalable operating model with clear accountability</span>
              </div>
            </div>
            <div className="lm">
              <h3>Change that delivers.</h3>
              <div className="row less"><b>Less</b><span>Transformation activity without value</span></div>
              <div className="row more">
                <b>More</b>
                <span>Adoption and a clear path to value realization</span>
              </div>
            </div>
            <div className="lm">
              <h3>Decisions that move.</h3>
              <div className="row less"><b>Less</b><span>Decisions queueing at the top</span></div>
              <div className="row more">
                <b>More</b>
                <span>Clear decision authority and stronger executive decisions</span>
              </div>
            </div>
            <div className="lm">
              <h3>Performance that lasts.</h3>
              <div className="row less"><b>Less</b><span>Improvements that fade after a quarter</span></div>
              <div className="row more"><b>More</b><span>Capability that remains in the organization</span></div>
            </div>
          </div>
        </div>
      </section>
      <section className="section paper">
        <div className="wrap">
          <div>
            <h2 className="h2">Why leaders choose SC</h2>
            <p className="lead">
              Deep specialist experience and direct senior involvement, without the layers of a large consulting firm.
            </p>
            <div style={{ marginTop: "34px", maxWidth: "820px" }}>
              <div className="statements">
                <div className="statement">
                  <h3>Senior practitioners, directly involved</h3>
                  <p>The people who scope the work are the people who do the work.</p>
                </div>
                <div className="statement">
                  <h3>Built from operating reality</h3>
                  <p>
                    Two decades inside large organizations running transformation, not only advising on it.
                  </p>
                </div>
                <div className="statement">
                  <h3>The whole organization, not one function</h3>
                  <p>
                    The High-Performance EXOSYSTEM<sup className="tm">™</sup> connects structure, process, decisions and behavior.
                  </p>
                </div>
                <div className="statement">
                  <h3>Boutique by design</h3>
                  <p>Focused attention and no unnecessary layers or bureaucracy.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="ei-intro">
            <div>
              <div className="caps">Ideas</div>
              <h2 className="h2">Executive Insights</h2>
              <p className="lead">Perspectives that challenge conventional thinking about organizational performance.</p>
            </div>
            <div className="body">
              <p>
                Executive Insights is SC&apos;s collection of thought leadership for business leaders, executives and transformation practitioners.
              </p>
              <p>
                Each insight examines an organizational challenge, questions established assumptions and explores the underlying conditions that influence how organizations perform.
              </p>
              <p>
                From organizational structure and management systems to empowerment, transformation and business growth, these perspectives are intended to help leaders look beyond visible symptoms and understand what is really happening within their organizations.
              </p>
              <p>
                They are not prescriptions or one-size-fits-all solutions. They are invitations to think differently, ask better questions and reconsider how organizations are designed and managed.
              </p>
              <p className="pull">Because better organizational performance begins with better organizational thinking.</p>
            </div>
          </div>
          <InsightsGrid items={insights} plain />
          <div className="btns"><Link className="arrow-link" href="/ideas">All insights</Link></div>
        </div>
      </section>
      <section className="section paper" id="books">
        <div className="wrap">
          <div className="head"><h2 className="h2">{hasPodcasts ? 'Books and video podcasts' : 'Books'}</h2></div>
          <BooksAndPodcasts />
        </div>
      </section>
      <section className="section">
        <div className="wrap who">
          <div>
            <div className="caps">Experience</div>
            <h2 className="h2" style={{ marginTop: "14px" }}>Led by a practitioner who has spent decades building and transforming organizations.</h2>
            <p className="copy">
              SCHAZERIL CONSULTING is led by Schazeril Shamsuddin, bringing more than 25 years of corporate experience, including 22 years leading and designing organizational transformation.
            </p>
            <p className="copy">
              His experience spans organizational design, operating model design and culture transformation, grounded in the realities of making organizations work, not simply designing how they should work.
            </p>
            <p className="copy">He brings this practical experience into every SC engagement.</p>
            <div className="btns"><Link className="arrow-link" href="/about#founder">Meet the founder</Link></div>
          </div>
          <div className="pcard">
            <img src="/assets/img/schazeril.jpg" alt="Schazeril Shamsuddin" width={900} height={900} />
            {' '}
            <div className="pc">
              <div className="nm">Schazeril Shamsuddin</div>
              <div className="rl">Founder and Principal Consultant</div>
              <blockquote>“The organization itself must be ready and able to operate differently.”</blockquote>
            </div>
          </div>
        </div>
        <div className="wrap">
          <div className="stats three">
            <div><b>25+</b><strong className="unit">Years</strong><span>Corporate experience</span></div>
            <div><b>22</b><strong className="unit">Years</strong><span>Leading and designing transformation</span></div>
            <div><b>2</b><strong className="unit">Books</strong><span>Authored on organizational change and performance</span></div>
          </div>
        </div>
      </section>
      <Closing />
    </>
  )
}
