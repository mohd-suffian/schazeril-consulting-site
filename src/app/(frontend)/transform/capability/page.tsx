import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { getPageCopy, pageMetadata } from '@/lib/content'

// Capability Development and Learning Programs, under Transform. Copy and structure from SC's direction of 22 Dec 2026
// ("Development & Capability.docx"). Program detail pages stay deferred (SOW v2.1), so each program links to an inquiry.
const KEY = 'capability'

const PHILOSOPHY = [
  { n: '01', area: 'Leadership' as Area, q: 'Are we equipping leaders to lead?', p: 'Direction, alignment and leadership effectiveness.' },
  { n: '02', area: 'Organization' as Area, q: 'Are we equipping the organization to perform?', p: 'Systems, processes and transformation capabilities.' },
  { n: '03', area: 'Individual' as Area, q: 'Are we equipping people to contribute?', p: 'Personal, professional and workforce readiness.' },
]

const FLAGSHIPS = [
  {
    n: '01',
    area: 'Leadership' as Area,
    title: 'Leading for Organizational Performance',
    sub: 'From strategic ambition to organizational results.',
    for: 'For CEOs, C-suite executives, business owners and senior leadership teams.',
    areas: ['Leading transformation that sticks', 'Strategic alignment and execution', 'Enterprise AI and ethics', 'Organizational culture and empowerment'],
    format: '3 to 5 days · Modular delivery',
  },
  {
    n: '02',
    area: 'Organization' as Area,
    title: 'Transformation Orchestration & Excellence',
    sub: 'Building a Transformation Office that delivers.',
    for: 'For Transformation Office leaders, managers and practitioners.',
    areas: ['Orchestrating transformation through ICE', 'Strategy to execution'],
    format: '3 to 5 days · Modular delivery',
  },
  {
    n: '03',
    area: 'Individual' as Area,
    title: 'Future-Ready Talent',
    sub: 'Preparing the next generation to navigate work, money and life with confidence.',
    for: null,
    areas: ['Future-Enabled Me', 'Finance Without Chaos'],
    format: '2 days · Modular delivery',
  },
]

const MODULES = [
  ['Leading Transformation That Sticks', 'Leadership'],
  ['Strategic Alignment & Execution', 'Leadership'],
  ['Orchestrating Transformation Through ICE', 'Organization'],
  ['Future-Enabled Me', 'Individual'],
  ['Finance Without Chaos', 'Individual'],
] as const

// Primary focus of each program, as a small tag (SC feedback, 23 Dec 2026). Flagship tags link up to the matching
// dimension card, and the dimension and flagship cards share the tag's color (SC feedback, 24 Dec 2026).
type Area = 'Leadership' | 'Organization' | 'Individual'

function Focus({ area }: { area: Area }) {
  return <span className={`focus focus-${area.toLowerCase()}`}>{area}</span>
}

function FocusLink({ area }: { area: Area }) {
  const key = area.toLowerCase()
  return <a className={`focus focus-${key}`} href={`#dimension-${key}`} title={`See the ${area} dimension`}>{area}</a>
}

function FocusKey() {
  return (
    <p className="focus-key">
      Each program is tagged by its primary focus: <FocusLink area="Leadership" /> <FocusLink area="Organization" /> <FocusLink area="Individual" />
    </p>
  )
}

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function CapabilityPage() {
  const copy = await getPageCopy(KEY)
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link>{' '}&nbsp;/&nbsp; <Link href="/transform">Transform</Link>{' '}&nbsp;/&nbsp; Capability Development
          </div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>{copy.heroTitle}{' '}{copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}</h1>
          <p className="lead">{copy.heroLead}</p>
          <nav className="jumps" aria-label="On this page">
            <a href="#philosophy">Our philosophy</a>
            <a href="#flagship">Flagship programs</a>
            <a href="#focused">Focused programs</a>
            <a href="#custom">Beyond standard programs</a>
          </nav>
        </div>
      </section>
      <section className="section" id="philosophy">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Our capability development philosophy</h2>
            <p className="lead">
              Building organizational capability requires more than developing individual skills. It involves strengthening leadership, improving how the organization works, and preparing people to contribute effectively.
            </p>
            <p className="lead">SC approaches capability development through three interconnected dimensions:</p>
          </div>
          <div className="boxes">
            {PHILOSOPHY.map((x) => (
              <div className={`box area area-${x.area.toLowerCase()}`} id={`dimension-${x.area.toLowerCase()}`} key={x.n}>
                <div className="caps">{x.n} · {x.area}</div>
                <h3>{x.q}</h3>
                <p>{x.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section paper" id="flagship">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Flagship integrated programs</h2>
            <FocusKey />
          </div>
          <div className="boxes flagships">
            {FLAGSHIPS.map((f) => (
              <div className={`box flagship area area-${f.area.toLowerCase()}`} key={f.n}>
                <div className="flagship-top">
                  <div className="caps">Flagship {f.n}</div>
                  <FocusLink area={f.area} />
                </div>
                <h3>{f.title}</h3>
                <p className="for">{f.sub}</p>
                {f.for ? <p>{f.for}</p> : null}
                <div className="caps keyareas">Key areas</div>
                <ul className="chev">
                  {f.areas.map((a) => <li key={a}>{a}</li>)}
                </ul>
                <p className="note format">{f.format}</p>
                <Link className="arrow-link" href="/contact?topic=Program">Inquire about this program</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" id="focused">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Focused programs. Specific capability needs.</h2>
            <p className="lead">
              Not every organization needs a comprehensive development program. Our individual modules provide focused interventions to address specific capability requirements.
            </p>
          </div>
          <ul className="modules">
            {MODULES.map(([name, area]) => (
              <li key={name}>
                <span>{name}</span>
                <Focus area={area} />
              </li>
            ))}
          </ul>
          <div className="btns">
            <Link className="arrow-link" href="/contact?topic=Program">Ask about a module</Link>
          </div>
        </div>
      </section>
      <section className="section paper" id="custom">
        <div className="wrap who">
          <div>
            <h2 className="h2">Beyond standard programs</h2>
            <p className="lead">Capability development designed around your organizational needs.</p>
            <p className="copy">
              Every organization has different ambitions, challenges and capability gaps. SC works with organizations to develop customized learning pathways that connect individual development with organizational priorities and performance outcomes.
            </p>
          </div>
          <div>
            <ul className="chev">
              <li>Capability needs assessment</li>
              <li>Customized learning pathways</li>
              <li>Workplace application and reinforcement</li>
              <li>Organizational capability development</li>
            </ul>
            <div className="btns" style={{ marginTop: '24px' }}>
              <Link className="arrow-link" href="/contact?topic=Program">Let&apos;s develop the capabilities your organization needs</Link>
            </div>
          </div>
        </div>
      </section>
      <Closing />
    </>
  )
}
