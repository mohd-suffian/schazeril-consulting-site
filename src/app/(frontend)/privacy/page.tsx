import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata, getSettings } from '@/lib/content'

// Ported from legacy/v2/privacy.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'privacy'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function PrivacyPage() {
  const copy = await getPageCopy(KEY)
  const s = await getSettings()
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link>{' '}&nbsp;/&nbsp; Privacy Policy</div>
          <h1 className="h1" style={{ fontSize: "clamp(38px,4.4vw,60px)" }}>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroLead}</p>
          <div className="chips">
            <span className="chip">Last updated: 25 December 2026</span>
            <span className="chip">Applies to: this website and our services</span>
          </div>
          <div className="keypoints">
            <div className="kp">
              <h3>We collect only what we need</h3>
              <p>Contact and inquiry details, to respond to you and serve you.</p>
            </div>
            <div className="kp">
              <h3>We never sell your data</h3>
              <p>No third-party marketing. Shared only with trusted providers and advisors.</p>
            </div>
            <div className="kp">
              <h3>You stay in control</h3>
              <p>Ask to access, correct or withdraw your data at any time.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap legal-grid">
          <details className="toc" open>
            <summary>On this page</summary>
            <ol>
              <li><a href="#s1">Who we are</a></li>
              <li><a href="#s2">Data we collect</a></li>
              <li><a href="#s3">How we use it</a></li>
              <li><a href="#s4">Who we share it with</a></li>
              <li><a href="#s5">Transfers outside Malaysia</a></li>
              <li><a href="#s6">Cookies and analytics</a></li>
              <li><a href="#s7">Retention and security</a></li>
              <li><a href="#s8">Your rights</a></li>
              <li><a href="#s9">Contact us</a></li>
            </ol>
          </details>
          <div className="doc">
            <section id="s1">
              <h2><span>01</span>Who we are</h2>
              <p>
                This policy is issued by SCHAZERIL CONSULTING PLT, {s.office}, in line with the Personal Data Protection Act 2010 of Malaysia, as amended by the Personal Data Protection (Amendment) Act 2024 (together, the PDPA).
              </p>
            </section>
            <section id="s2">
              <h2><span>02</span>Data we collect</h2>
              <div className="terms">
                <div className="t">
                  <b>Contact details</b>
                  <span>Name, job title, company, work email and phone number</span>
                </div>
                <div className="t">
                  <b>Inquiry details</b>
                  <span>What you tell us about your organization and the support you need</span>
                </div>
                <div className="t">
                  <b>Registrations</b>
                  <span>Details you provide when registering for a Dialogue, program or diagnosis, once registration is offered</span>
                </div>
                <div className="t">
                  <b>Engagement records</b>
                  <span>Notes and correspondence from our conversations and sessions</span>
                </div>
              </div>
            </section>
            <section id="s3">
              <h2><span>03</span>How we use it</h2>
              <ul className="chev">
                <li>To respond to inquiries and arrange conversations</li>
                <li>To deliver our advisory services, Dialogues, programs and diagnostics</li>
                <li>To manage our client relationship, including proposals, agreements and invoicing</li>
                <li>To meet our legal and regulatory obligations</li>
              </ul>
              <p>We do not sell your personal data or use it for third-party marketing.</p>
            </section>
            <section id="s4">
              <h2><span>04</span>Who we share it with</h2>
              <div className="terms">
                <div className="t">
                  <b>Service providers</b>
                  <span>Who help us run this website and our communications, and, once offered, registrations and payments</span>
                </div>
                <div className="t">
                  <b>Professional advisors</b>
                  <span>Such as lawyers and auditors, under a duty of confidentiality</span>
                </div>
                <div className="t"><b>Authorities</b><span>Only where the law requires it</span></div>
              </div>
            </section>
            <section id="s5">
              <h2><span>05</span>Transfers outside Malaysia</h2>
              <p>
                Some service providers store data outside Malaysia. When this happens, we take steps so that your personal data receives a level of protection comparable to the PDPA.
              </p>
            </section>
            <section id="s6">
              <h2><span>06</span>Cookies and analytics</h2>
              <p>
                This website uses Google Analytics to understand how visitors find and use it, such as the pages viewed, the time spent and the general location. Google Analytics sets cookies in your browser, and Google may process this data outside Malaysia. We do not use advertising cookies. You can block or delete cookies in your browser settings. Your browser also loads fonts from Google Fonts. Video podcasts are embedded from YouTube in privacy-enhanced mode, so YouTube sets cookies only when you play a video.
              </p>
            </section>
            <section id="s7">
              <h2><span>07</span>Retention and security</h2>
              <p>
                We keep personal data only as long as needed, or as the law requires, then securely delete or anonymize it. If a personal data breach occurs, we will act promptly and notify the Personal Data Protection Commissioner and affected individuals where the PDPA requires.
              </p>
            </section>
            <section id="s8">
              <h2><span>08</span>Your rights</h2>
              <div className="terms">
                <div className="t">
                  <b>Access and correction</b>
                  <span>Ask for a copy of your personal data and ask us to correct it</span>
                </div>
                <div className="t">
                  <b>Consent and limits</b>
                  <span>Withdraw consent, or ask us to limit how we process your data</span>
                </div>
                <div className="t">
                  <b>Data portability</b>
                  <span>Ask us to transmit your data to another organization, where this applies</span>
                </div>
              </div>
            </section>
            <section id="s9">
              <h2><span>09</span>Contact us</h2>
              <p>
                For any request about your personal data, email{' '}
                <a href={`mailto:${s.email}`}>{s.email}</a>, call or WhatsApp{' '}
                <a href={`tel:${s.phoneE164}`}>{s.phoneDisplay}</a>
                , or use our{' '}
                <Link href="/contact">contact page</Link>
                .
              </p>
            </section>
            <div className="help">
              <div>
                <h3>Questions about this page?</h3>
                <p>Email {s.email}, call or WhatsApp {s.phoneDisplay}, or send us a message.</p>
              </div>
              <Link className="btn btn-navy btn-sm" href="/contact">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
