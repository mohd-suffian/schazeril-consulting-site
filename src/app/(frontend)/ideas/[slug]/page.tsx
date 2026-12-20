import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'

import { insightLabel } from '@/components/InsightsGrid'
import { Tm } from '@/components/Tm'
import { Closing } from '@/components/Closing'
import { getInsight, hasBody, mediaOf } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }

const dateFmt = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kuala_Lumpur' })

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const insight = await getInsight(slug)
  if (!insight) return {}
  const cover = mediaOf(insight.cover)
  return {
    title: `${insight.title} | SCHAZERIL CONSULTING`,
    description: insight.summary,
    openGraph: { type: 'article', title: insight.title, description: insight.summary, images: cover?.url ? [cover.url] : undefined },
  }
}

// Insight article template (SOW page 6), used for every insight.
export default async function InsightPage({ params }: Props) {
  const { slug } = await params
  const insight = await getInsight(slug)
  if (!insight || !hasBody(insight.body)) notFound()
  const cover = mediaOf(insight.cover)
  const pdf = mediaOf(insight.pdf)
  // Outside link shown only when it points to another site (a relative link is the site's own file).
  const outside = insight.externalUrl && /^https?:\/\//.test(insight.externalUrl) ? new URL(insight.externalUrl) : null
  const label = insightLabel(insight)
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link>{' '}&nbsp;/&nbsp; <Link href="/ideas">Ideas</Link>{' '}&nbsp;/&nbsp; {label}
          </div>
          <div className="caps">
            {label}
            {insight.sample ? <span className="sample">Sample</span> : null}
          </div>
          <h1><Tm text={insight.title} /></h1>
          <p className="lead">{insight.summary}</p>
          <p className="byline">
            Schazeril Shamsuddin · {dateFmt.format(new Date(insight.publishedDate))}
            {insight.format ? ` · ${insight.format}` : ''}
          </p>
        </div>
      </section>
      <article className="section">
        <div className="wrap prose">
          {cover?.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="article-cover" src={cover.url} alt={cover.alt} />
          ) : null}
          {insight.body ? <RichText data={insight.body} /> : null}
          {pdf?.url ? (
            <div className="download">
              <div>
                <div className="caps">Full insight</div>
                <h3><Tm text={insight.title} /></h3>
                <p>{insight.format ? `${insight.format}. ` : ''}Download the complete paper as a PDF.</p>
              </div>
              <a className="btn btn-navy" href={pdf.url} target="_blank" rel="noopener">
                Download PDF{pdf.filesize ? ` (${Math.max(1, Math.round(pdf.filesize / 1024))} KB)` : ''}
              </a>
            </div>
          ) : null}
          {outside ? (
            <p className="note">
              Also published on{' '}
              <a href={outside.href} target="_blank" rel="noopener">
                {outside.hostname.replace(/^www\./, '')}
              </a>
              .
            </p>
          ) : null}
          <div className="btns">
            <Link className="arrow-link" href="/ideas">All insights</Link>
          </div>
        </div>
      </article>
      <Closing />
    </>
  )
}
