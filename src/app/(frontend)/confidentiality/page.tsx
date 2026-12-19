import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageCopy, pageMetadata, getSettings } from '@/lib/content'

// Ported from legacy/v2/confidentiality.html by scripts/port-v2.mjs. Edit freely; hero copy and SEO come from Payload (Page copy).
const KEY = 'confidentiality'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function ConfidentialityPage() {
  const copy = await getPageCopy(KEY)
  const s = await getSettings()
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link>
            {' '}&nbsp;/&nbsp; Confidentiality & Data Protection
          </div>
          <h1 className="h1" style={{ fontSize: "clamp(38px,4.4vw,60px)" }}>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroLead}</p>
          <div className="chips">
            <span className="chip">Last updated: 19 December 2026</span>
            <span className="chip">Applies to: all conversations, diagnostics and engagements</span>
          </div>
          <div className="keypoints">
            <div className="kp">
              <h3>Confidential from day one</h3>
              <p>Every conversation is treated as confidential, NDA or not.</p>
            </div>
            <div className="kp">
              <h3>Mutual NDA on request</h3>
              <p>We will sign before any detailed or sensitive discussion.</p>
            </div>
            <div className="kp">
              <h3>Diagnostic data protected</h3>
              <p>OED inputs and reports are used only for your organization.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap legal-grid">
          <details className="toc" open>
            <summary>On this page</summary>
            <ol>
              <li><a href="#s1">Our commitment</a></li>
              <li><a href="#s2">Non-disclosure agreements</a></li>
              <li><a href="#s3">Diagnostic data</a></li>
              <li><a href="#s4">Dialogues</a></li>
              <li><a href="#s5">Client confidentiality</a></li>
            </ol>
          </details>
          <div className="doc">
            <section id="s1">
              <h2><span>01</span>Our commitment</h2>
              <p>
                Leaders bring SC sensitive questions about growth, acquisitions, listings, restructuring and leadership, often long before anything is public. Every conversation is treated as confidential from the first contact.
              </p>
            </section>
            <section id="s2">
              <h2><span>02</span>Non-disclosure agreements</h2>
              <p>
                We are happy to sign a mutual NDA before you share detailed or commercially sensitive information, using our standard mutual NDA or yours. It covers:
              </p>
              <div className="terms">
                <div className="t">
                  <b>Confidential information</b>
                  <span>
                    All business, financial, strategic, organizational and personal information shared by either party
                  </span>
                </div>
                <div className="t">
                  <b>Purpose</b>
                  <span>Used only to discuss or deliver the engagement</span>
                </div>
                <div className="t">
                  <b>Non-disclosure</b>
                  <span>
                    No disclosure to third parties, except advisors bound by confidentiality or where the law requires
                  </span>
                </div>
                <div className="t">
                  <b>Return or destruction</b>
                  <span>On request, information is returned or securely destroyed</span>
                </div>
                <div className="t">
                  <b>Duration</b>
                  <span>For the period agreed in the NDA, including after the engagement ends</span>
                </div>
              </div>
            </section>
            <section id="s3">
              <h2><span>03</span>Diagnostic data</h2>
              <p>
                Information submitted for the Organizational Effectiveness Diagnosis is used only to prepare your organization's diagnosis and report. Where SC uses aggregated insights for research, they are anonymized so no organization or individual can be identified.
              </p>
            </section>
            <section id="s4">
              <h2><span>04</span>Dialogues</h2>
              <p>
                Executive Dialogues run on the principle that what is said in the room stays in the room. Private sessions are never discussed outside the client organization.
              </p>
            </section>
            <section id="s5">
              <h2><span>05</span>Client confidentiality</h2>
              <p>
                We do not name clients, publish case studies or use client logos without written permission.
              </p>
              <p className="fine">
                This page summarizes our approach. It is not itself a contract. Binding obligations are set out in a signed NDA or engagement agreement.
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
