import Link from 'next/link'
import { Fragment } from 'react'

import pkg from '../../package.json'
import { getPodcasts, getSettings } from '@/lib/content'
import { LinkedInQr } from './LinkedInQr'
import { Tm } from './Tm'

export async function Footer() {
  const s = await getSettings()
  const tagline = s.footerTagline.split('\n')
  const hasPodcasts = (await getPodcasts()).length > 0
  // Version from the build (APP_VERSION, set by the pipeline from package.json); the commit shows on hover.
  const version = process.env.APP_VERSION && process.env.APP_VERSION !== 'dev' ? process.env.APP_VERSION : pkg.version
  const sha = process.env.GIT_SHA && process.env.GIT_SHA !== 'dev' ? process.env.GIT_SHA.slice(0, 7) : null
  return (
    <footer className="site-footer">
      <div className="ftop">
        <div className="wrap fgrid">
          <div>
            <div className="fbrand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/img/logo-h-white.png" alt="SCHAZERIL CONSULTING" width={156} height={48} />
            </div>
            <p className="ftag">
              {tagline.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  <Tm text={line} />
                </Fragment>
              ))}
            </p>
            <LinkedInQr href={s.linkedinFounder} dark />
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/ideas">Executive Insights</Link></li>
              <li><Link href="/ideas/books">Books</Link></li>
              {hasPodcasts ? <li><Link href="/ideas/podcasts">Video Podcasts</Link></li> : null}
              <li><Link href="/diagnosis">Diagnosis</Link></li>
              <li><Link href="/dialogue">Dialogue</Link></li>
              <li><Link href="/transform">How We Help</Link></li>
              <li><Link href="/transform/capability">Capability Development</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About SC</Link></li>
              <li><Link href="/founder">Founder</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><a href={s.linkedinFounder} target="_blank" rel="noopener">LinkedIn</a></li>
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
          <span>&copy; {new Date().getFullYear()} SCHAZERIL CONSULTING PLT. All rights reserved.</span>
          <span>
            <span className="fver" title={sha ? `Build ${sha}` : undefined}>v{version}</span>
            Powered by <b><a href="https://kltech.my" target="_blank" rel="noopener">KL Tech</a></b>
          </span>
        </div>
      </div>
    </footer>
  )
}
