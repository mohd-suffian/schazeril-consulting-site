import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata, getSettings } from '@/lib/content'

// Ported from legacy/v2/terms.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'terms'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function TermsPage() {
  const copy = await getPageCopy(KEY)
  const s = await getSettings()
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link>{' '}&nbsp;/&nbsp; Terms of Use</div>
          <h1 className="h1" style={{ fontSize: "clamp(38px,4.4vw,60px)" }}>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroLead}</p>
          <div className="chips">
            <span className="chip">Last updated: 19 December 2026</span>
            <span className="chip">Applies to: this website</span>
          </div>
          <div className="keypoints">
            <div className="kp">
              <h3>Use it to learn and engage</h3>
              <p>Read, share links and contact us freely.</p>
            </div>
            <div className="kp">
              <h3>SC owns its content</h3>
              <p>Frameworks, insights and the EXOSYSTEM<sup className="tm">™</sup> are SC's intellectual property.</p>
            </div>
            <div className="kp">
              <h3>Not professional advice</h3>
              <p>Website content is general. Advice comes through an engagement.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap legal-grid">
          <details className="toc" open>
            <summary>On this page</summary>
            <ol>
              <li><a href="#s1">Acceptance</a></li>
              <li><a href="#s2">Intellectual property and copyright</a></li>
              <li><a href="#s3">No professional advice</a></li>
              <li><a href="#s4">Registrations and payments</a></li>
              <li><a href="#s5">Links to other websites</a></li>
              <li><a href="#s6">Liability</a></li>
              <li><a href="#s7">Governing law</a></li>
            </ol>
          </details>
          <div className="doc">
            <section id="s1">
              <h2><span>01</span>Acceptance</h2>
              <p>
                By using this website you agree to these terms. If you do not agree, please do not use the website.
              </p>
            </section>
            <section id="s2">
              <h2><span>02</span>Intellectual property and copyright</h2>
              <p>
                All content on this website, including text, frameworks, diagrams, publications, Executive Insights, videos and the High-Performance EXOSYSTEM<sup className="tm">™</sup> and Scaling Without Chaos names, is owned by or licensed to SCHAZERIL CONSULTING PLT and protected by copyright and other laws.
              </p>
              <p>
                You may view and share links to this content for personal, non-commercial use. You may not copy, adapt, republish or use it commercially, including in training or consulting materials, without SC's written permission.
              </p>
            </section>
            <section id="s3">
              <h2><span>03</span>No professional advice</h2>
              <p>
                Content on this website is general information, not professional advice for your organization. Advice is provided only through a formal engagement with SC.
              </p>
            </section>
            <section id="s4">
              <h2><span>04</span>Registrations and payments</h2>
              <p>
                Specific terms for Dialogues, programs and the OED, including fees, cancellations and refunds, are provided at the point of registration.
              </p>
            </section>
            <section id="s5">
              <h2><span>05</span>Links to other websites</h2>
              <p>
                Links to third-party websites are provided for convenience. SC is not responsible for their content or practices.
              </p>
            </section>
            <section id="s6">
              <h2><span>06</span>Liability</h2>
              <p>
                To the extent permitted by law, SC is not liable for any loss arising from use of this website or reliance on its content.
              </p>
            </section>
            <section id="s7">
              <h2><span>07</span>Governing law</h2>
              <p>These terms are governed by the laws of Malaysia.</p>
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
