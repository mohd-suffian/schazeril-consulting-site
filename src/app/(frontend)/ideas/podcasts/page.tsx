import type { Metadata } from 'next'
import Link from 'next/link'

import { Closing } from '@/components/Closing'
import { VideoEmbed } from '@/components/VideoEmbed'
import { getPageCopy, getPodcasts, pageMetadata } from '@/lib/content'

const KEY = 'podcasts'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

// Video Podcasts page (SOW page 8): episodes embedded from YouTube, newest first.
export default async function PodcastsPage() {
  const copy = await getPageCopy(KEY)
  const episodes = await getPodcasts()
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link>{' '}&nbsp;/&nbsp; <Link href="/ideas">Ideas</Link>{' '}&nbsp;/&nbsp; Video Podcasts
          </div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>{copy.heroTitle}{' '}{copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}</h1>
          <p className="lead">{copy.heroLead}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {episodes.length ? (
            <div className="episodes">
              {episodes.map((ep) => (
                <article key={ep.id} className="episode">
                  <VideoEmbed url={ep.youtubeUrl} title={ep.title} />
                  <h3>{ep.title}</h3>
                  {ep.description ? <p>{ep.description}</p> : null}
                </article>
              ))}
            </div>
          ) : (
            <div className="slot" style={{ minHeight: '280px' }}>
              <span>The first episodes are being recorded. Follow SC on LinkedIn to hear when they go live.</span>
            </div>
          )}
        </div>
      </section>
      <Closing />
    </>
  )
}
