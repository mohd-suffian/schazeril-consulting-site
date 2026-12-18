import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata, getSettings } from '@/lib/content'

// Ported from legacy/v2/about.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'about'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function AboutPage() {
  const copy = await getPageCopy(KEY)
  const s = await getSettings()
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link>{' '}&nbsp;/&nbsp; About SC</div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>
            A boutique executive and{' '}
            <em>organisational advisory</em>
            {' '}firm.
          </h1>
          <p className="lead">{copy.heroLead}</p>
          <nav className="jumps" aria-label="On this page">
            <a href="#beliefs">What we believe</a>
            <a href="#founder">Founder</a>
            <a href="#career">Career</a>
            <a href="#education">Education</a>
          </nav>
        </div>
      </section>
      <section className="section" id="beliefs">
        <div className="wrap split">
          <div>
            <h2 className="h2">What we believe</h2>
            <p className="lead">
              Organisational performance does not happen by accident. It requires deliberate attention to how the organisation works as a whole.
            </p>
          </div>
          <div className="statements">
            <div className="statement">
              <h3>Performance is engineered.</h3>
              <p>Through management systems, processes and decisions designed to work together.</p>
            </div>
            <div className="statement">
              <h3>Culture is shaped.</h3>
              <p>Through the routines and leadership behaviours people see every day.</p>
            </div>
            <div className="statement">
              <h3>Transformation is intentional.</h3>
              <p>Through clear choices about what to change, and why.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section paper" id="founder">
        <div className="wrap who">
          <div>
            <div className="caps">Founder and Principal Consultant</div>
            <h2 className="h2" style={{ marginTop: "14px" }}>Schazeril Shamsuddin</h2>
            <p className="copy">
              Before founding Schazeril Consulting, Schazeril spent nearly 14 years at Petronas Chemicals Group (PCHEM), most recently as Head of the Transformation Office. He also led Design Change for the Transformation Office and headed the Operational Excellence Management System (OeXMS).
            </p>
            <p className="copy">
              Earlier, he spent eight years as Change Leader and Organisational Effectiveness Leader at OPTIMAL Group of Companies. Today he works with CEOs and senior leadership teams to align operating models, governance and decision authority so execution becomes stable and scalable.
            </p>
            <div className="supply">
              <b>Selected landmark programmes (SC to supply):</b>
              {' '}two or three named programmes from PCHEM and OPTIMAL, with scope and results, for example the OeXMS rollout or major transformation initiatives led.
            </div>
            <div className="btns">
              <a className="arrow-link" href={s.linkedinFounder} target="_blank" rel="noopener">Connect on LinkedIn</a>
            </div>
          </div>
          <div className="pcard">
            <img src="/assets/img/schazeril.jpg" alt="Schazeril Shamsuddin" width={900} height={900} />
            {' '}
            <div className="pc">
              <div className="nm">Schazeril Shamsuddin</div>
              <div className="rl">Managing Partner | Principal Consultant</div>
              <blockquote>“Performance at scale is a system, not an initiative.”</blockquote>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="career">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Built from the inside</h2>
            <p className="lead">Every framework SC uses has been tested in real operations, under real pressure.</p>
          </div>
          <div className="htl">
            <div className="st">
              <div className="yr">2003 to 2011</div>
              <h3>Change Leader and Organisational Effectiveness Leader</h3>
              <p>OPTIMAL Group of Companies</p>
            </div>
            <div className="st">
              <div className="yr">2012 to 2018</div>
              <h3>Head, Operational Excellence Management System</h3>
              <p>Petronas Chemicals Group</p>
            </div>
            <div className="st">
              <div className="yr">2018 to 2021</div>
              <h3>Lead Design Change, Transformation Office</h3>
              <p>Petronas Chemicals Group</p>
            </div>
            <div className="st">
              <div className="yr">2021 to 2025</div>
              <h3>Head, Transformation Office</h3>
              <p>Petronas Chemicals Group</p>
            </div>
            <div className="st now">
              <div className="yr">2025 to present</div>
              <h3>Managing Partner and Principal Consultant</h3>
              <p>Schazeril Consulting PLT</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section paper" id="education">
        <div className="wrap">
          <div className="head"><h2 className="h2">Engineering discipline. Management depth.</h2></div>
          <div className="boxes two">
            <div className="box">
              <div className="caps">Universiti Teknologi PETRONAS</div>
              <h3>Master of Philosophy</h3>
              <p>Business and Management. Research on empowerment and business transformation.</p>
            </div>
            <div className="box">
              <div className="caps">Northwestern University</div>
              <h3>Bachelor's degree</h3>
              <p>Electrical Engineering.</p>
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
