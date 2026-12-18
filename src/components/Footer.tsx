import Link from 'next/link'
import { Fragment } from 'react'

import { getSettings } from '@/lib/content'

export async function Footer() {
  const s = await getSettings()
  const tagline = s.footerTagline.split('\n')
  return (
    <footer className="site-footer">
      <div className="ftop">
        <div className="wrap fgrid">
          <div>
            <div className="fbrand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/img/logo-mark-white.png" alt="" width={42} height={40} />
              <div className="wordmark">
                Schazeril <span>Consulting</span>
              </div>
            </div>
            <p className="ftag">
              {tagline.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/ideas">Ideas</Link></li>
              <li><Link href="/diagnosis">Diagnosis</Link></li>
              <li><Link href="/dialogue">Dialogue</Link></li>
              <li><Link href="/transform">Transform</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About SC</Link></li>
              <li><Link href="/about#founder">Founder</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><a href={s.linkedinCompany} target="_blank" rel="noopener">LinkedIn</a></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/confidentiality">Confidentiality &amp; Data Protection</Link></li>
              <li><Link href="/terms">Terms of Use &amp; Copyright</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="fbar">
        <div className="wrap">
          <span>&copy; {new Date().getFullYear()} Schazeril Consulting PLT. All rights reserved.</span>
          <span>
            Powered by <b><a href="https://kltech.my" target="_blank" rel="noopener">KL Tech</a></b>
          </span>
        </div>
      </div>
    </footer>
  )
}
