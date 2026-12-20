import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata, getSettings } from '@/lib/content'
import { ContactForm } from '@/components/ContactForm'
import { LinkedInQr } from '@/components/LinkedInQr'

// Ported from legacy/v2/contact.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'contact'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function ContactPage() {
  const copy = await getPageCopy(KEY)
  const s = await getSettings()
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link>{' '}&nbsp;/&nbsp; Contact</div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>{copy.heroTitle}{' '}{copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}</h1>
          <p className="lead">{copy.heroLead}</p>
          <div className="nojump"></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <h2 className="h2" style={{ fontSize: "34px", marginBottom: "28px" }}>Speak with SC directly.</h2>
            {s.email ? (
              <div className="cline"><b>Email</b><a href={`mailto:${s.email}`}>{s.email}</a></div>
            ) : null}
            <div className="cline"><b>Phone</b><a href={`tel:${s.phoneE164}`}>{s.phoneDisplay}</a></div>
            <div className="cline">
              <b>WhatsApp</b>
              <a href={`https://wa.me/${s.whatsappNumber}`}>Message us</a>
            </div>
            <div className="cline">
              <b>LinkedIn</b>
              <a href={s.linkedinFounder} target="_blank" rel="noopener">Schazeril Shamsuddin</a>
            </div>
            <div className="cline"><b>Office</b><span>{s.office}</span></div>
            <LinkedInQr href={s.linkedinFounder} />
          </div>
          <div className="form-card">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
