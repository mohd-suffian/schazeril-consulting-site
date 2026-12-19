import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { getPageCopy, pageMetadata, getSettings } from '@/lib/content'

const KEY = 'founder'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function FounderPage() {
  const copy = await getPageCopy(KEY)
  const s = await getSettings()
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link>{' '}&nbsp;/&nbsp; <Link href="/about">About SC</Link>{' '}&nbsp;/&nbsp; Founder</div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>{copy.heroTitle}{' '}{copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}</h1>
          <p className="lead">{copy.heroLead}</p>
          <nav className="jumps" aria-label="On this page">
            <a href="#profile">Profile</a>
            <a href="#career">Career</a>
            <a href="#education">Credentials</a>
          </nav>
        </div>
      </section>
      <section className="section" id="profile">
        <div className="wrap who">
          <div>
            <h2 className="h2">Profile</h2>
            <p className="copy">
              Schazeril Shamsuddin is a senior transformation and organizational practitioner with more than two decades of experience across complex, multi-business environments. His work spans organizational transformation, operating models, work processes, governance, performance improvement and capability development.
            </p>
            <p className="copy">
              Before founding SCHAZERIL CONSULTING, he held senior leadership roles at PETRONAS Chemicals Group Berhad (PCGB), most recently as Head, Transformation, leading enterprise transformation across a manufacturing organization of about 5,000 employees.
            </p>
            <p className="copy">
              His perspective rests on a simple belief: sustainable transformation needs more than strategy, technology or change management. The organization itself must be ready and able to operate differently.
            </p>
            <div className="caps" style={{ marginTop: '28px' }}>Core expertise</div>
            <ul className="chev">
              <li>Enterprise Operating System Design</li>
              <li>Governance and Management System</li>
              <li>Work Process Integration</li>
              <li>Organizational Transformation Architecture</li>
              <li>Operational Friction and Structural Diagnosis</li>
            </ul>
            <div className="btns">
              <a className="arrow-link" href={s.linkedinFounder} target="_blank" rel="noopener">Connect on LinkedIn</a>
            </div>
          </div>
          <div className="pcard">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/schazeril.jpg" alt="Schazeril Shamsuddin" width={900} height={900} />
            {' '}
            <div className="pc">
              <div className="nm">Schazeril Shamsuddin</div>
              <div className="rl">Founder and Principal Consultant</div>
              <blockquote>“The organization itself must be ready and able to operate differently.”</blockquote>
            </div>
          </div>
        </div>
      </section>
      <section className="section paper" id="career">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Built from the inside</h2>
            <p className="lead">Every framework SC uses has been tested in real operations, under real pressure.</p>
          </div>
          <div className="htl">
            <div className="st">
              <div className="yr">2003 to 2011</div>
              <h3>Change Leader and Organizational Effectiveness Leader</h3>
              <p>OPTIMAL Group of Companies</p>
            </div>
            <div className="st">
              <div className="yr">2012 to 2016</div>
              <h3>Head, Operational Excellence Management System (OeXMS)</h3>
              <p>PETRONAS Chemicals Group Berhad. Directed OeXMS implementation across 9 manufacturing sites.</p>
            </div>
            <div className="st">
              <div className="yr">2017 to 2021</div>
              <h3>Lead Design Change, Transformation</h3>
              <p>PETRONAS Chemicals Group Berhad. Led transformation design across PCGB and PETRONAS Downstream.</p>
            </div>
            <div className="st">
              <div className="yr">2021 to 2025</div>
              <h3>Head, Transformation</h3>
              <p>PETRONAS Chemicals Group Berhad. Led enterprise transformation architecture across about 5,000 employees.</p>
            </div>
            <div className="st now">
              <div className="yr">Today</div>
              <h3>Founder and Principal Consultant</h3>
              <p>SCHAZERIL CONSULTING PLT</p>
            </div>
          </div>
          <div className="caps" style={{ marginTop: '64px' }}>Key impact as Head, Transformation, PCGB</div>
          <div className="stats compact" style={{ marginTop: '20px' }}>
            <div><b>21%→43%</b><span>Productivity improvement</span></div>
            <div><b>~37%</b><span>Unit cash cost reduction</span></div>
            <div><b>&gt;95%</b><span>Manufacturing reliability</span></div>
            <div><b>~2,500</b><span>Employees empowered</span></div>
          </div>
        </div>
      </section>
      <section className="section" id="education">
        <div className="wrap">
          <div className="head"><h2 className="h2">Engineering discipline. Management depth.</h2></div>
          <div className="boxes">
            <div className="box">
              <div className="caps">Universiti Teknologi PETRONAS</div>
              <h3>Master of Philosophy (Management)</h3>
              <p>In progress since 2020, expected 2026.</p>
            </div>
            <div className="box">
              <div className="caps">Northwestern University, Illinois, USA</div>
              <h3>Bachelor of Science in Electrical Engineering</h3>
              <p>1994 to 1998. Eta Kappa Nu and Golden Key honor societies.</p>
            </div>
            <div className="box">
              <div className="caps">Professional accreditation</div>
              <h3>HRD Corp Accredited Trainer</h3>
              <p>Human Resources Development Corporation (HRD Corp), Malaysia.</p>
            </div>
          </div>
        </div>
      </section>
      <Closing />
    </>
  )
}
