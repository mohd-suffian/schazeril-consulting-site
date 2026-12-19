import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { getPageCopy, pageMetadata } from '@/lib/content'

const KEY = 'about'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function AboutPage() {
  const copy = await getPageCopy(KEY)
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link>{' '}&nbsp;/&nbsp; About SC</div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>{copy.heroTitle}{' '}{copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}</h1>
          <p className="lead">{copy.heroLead}</p>
          <nav className="jumps" aria-label="On this page">
            <a href="#beliefs">What we believe</a>
            <a href="#offerings">Core offerings</a>
            <a href="#founder">Founder</a>
          </nav>
        </div>
      </section>
      <section className="section" id="beliefs">
        <div className="wrap split">
          <div>
            <h2 className="h2">What we believe</h2>
            <p className="lead">
              Organizational performance does not happen by accident. It requires deliberate attention to how the organization works as a whole.
            </p>
          </div>
          <div className="statements">
            <div className="statement">
              <h3>Performance is engineered.</h3>
              <p>Through management systems, processes and decisions designed to work together.</p>
            </div>
            <div className="statement">
              <h3>Culture is shaped.</h3>
              <p>Through the routines and leadership behaviors people see every day.</p>
            </div>
            <div className="statement">
              <h3>Transformation is intentional.</h3>
              <p>Through clear choices about what to change, and why.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section paper" id="offerings">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Three core offerings</h2>
            <p className="lead">The ways organizations engage SC, from growth pains to enterprise transformation.</p>
          </div>
          <div className="ocards">
            <Link className="ocard" href="/transform#o1">
              <span className="n">01</span>
              <h3>Scaling Without Chaos</h3>
              <p>For growing businesses where growth is outpacing the operating model.</p>
              <span className="arrow-link">How we help</span>
            </Link>{' '}
            <Link className="ocard" href="/transform#o2">
              <span className="n">02</span>
              <h3>Enterprise Transformation & Organizational Coherence</h3>
              <p>For organizations navigating ERP, restructuring, M&A or major change.</p>
              <span className="arrow-link">How we help</span>
            </Link>{' '}
            <Link className="ocard" href="/transform#o3">
              <span className="n">03</span>
              <h3>Executive Advisory & Transformation Capability</h3>
              <p>For leadership teams that need senior practitioner support.</p>
              <span className="arrow-link">How we help</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section" id="founder">
        <div className="wrap who">
          <div>
            <div className="caps">Founder and Principal Consultant</div>
            <h2 className="h2" style={{ marginTop: '14px' }}>Schazeril Shamsuddin</h2>
            <p className="copy">
              SC is led by a practitioner who ran the system before advising on it: more than two decades in transformation and organizational effectiveness, most recently as Head, Transformation at PETRONAS Chemicals Group Berhad, across a manufacturing organization of about 5,000 employees.
            </p>
            <div className="btns">
              <Link className="arrow-link" href="/founder">Read the founder profile</Link>
            </div>
          </div>
          <div className="pcard">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/schazeril.jpg" alt="Schazeril Shamsuddin" width={900} height={900} />
            <div className="pc">
              <div className="nm">Schazeril Shamsuddin</div>
              <div className="rl">Founder and Principal Consultant</div>
            </div>
          </div>
        </div>
      </section>
      <Closing />
    </>
  )
}
