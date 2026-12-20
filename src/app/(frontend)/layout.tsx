import type { Metadata } from 'next'
import Script from 'next/script'
import React from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { SiteScripts } from '@/components/SiteScripts'
import { getSettings } from '@/lib/content'
import './style.css'

// Content comes from Payload at request time, so CMS edits show immediately and builds need no database.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'),
  // SC's own icon marks (20 Dec 2026): navy on light browser themes, white on dark; PNG for older browsers.
  icons: {
    icon: [
      { url: '/assets/img/logo-mark-blue.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: light)' },
      { url: '/assets/img/logo-mark-white.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: dark)' },
      { url: '/assets/img/logo-mark.png', type: 'image/png' },
    ],
    apple: '/assets/img/logo-mark.png',
  },
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  // Google Analytics loads only once SC enters its GA4 ID in Site settings.
  const ga = (await getSettings()).gaMeasurementId
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Public+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <SiteScripts />
        {ga ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}',{anonymize_ip:true});`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  )
}
