import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata } from '@/lib/content'

// Diagnosis (OED) introduction. Hero copy and SEO come from Payload (Page copy).
// Stripped to SC's OED copy only (SC feedback, 20 Dec 2026); the earlier sections come back when SC supplies content.
const KEY = 'diagnosis'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function DiagnosisPage() {
  const copy = await getPageCopy(KEY)
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link>{' '}&nbsp;/&nbsp; Diagnosis</div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>{copy.heroTitle}{' '}{copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}</h1>
          {copy.heroLead ? <p className="lead">{copy.heroLead}</p> : null}
          <div className="nojump"></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap intro">
          <p className="copy">
            Organizations often experience problems that appear isolated: execution gaps, poor coordination, unclear accountability, slow decisions or inconsistent performance.
          </p>
          <p className="copy">But these symptoms may be connected to deeper organizational issues.</p>
          <p className="copy">
            SC&apos;s Organizational Effectiveness Diagnosis (OED) helps leaders develop a clearer understanding of how their organization is functioning, identify areas that may be limiting effectiveness, and understand where attention is needed to improve performance.
          </p>
          <p className="copy">
            It looks beyond individual symptoms to examine the organizational factors that influence how effectively the organization operates.
          </p>
          <p className="copy strong">The objective is simple: understand the organization before deciding what needs to change.</p>
        </div>
      </section>
      <section className="closing">
        <div className="wrap">
          <div>
            <h2><em>Want to understand what is holding your organization back?</em></h2>
          </div>{' '}
          <Link className="btn btn-light" href="/contact?topic=OED">
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  )
}
