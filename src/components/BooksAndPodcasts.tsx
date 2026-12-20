import Link from 'next/link'

import { BookTile, toBookView } from './Books'
import { VideoEmbed } from './VideoEmbed'
import { getBooks, getPodcasts } from '@/lib/content'

// Books plus the latest video podcast, shared by the home page and the Ideas page.
// The video podcast card shows only once an episode is published (SC feedback, 20 Dec 2026).
export async function BooksAndPodcasts() {
  const books = (await getBooks()).slice(0, 2).map(toBookView)
  const [latest] = await getPodcasts()
  return (
    <div className={latest ? 'books' : 'books two'}>
      {books.map((book, i) => (
        <BookTile key={book.slug} book={book} index={i} />
      ))}
      {latest ? (
        <div className="media">
          <VideoEmbed url={latest.youtubeUrl} title={latest.title} />
          <div className="caps" style={{ marginTop: '18px' }}>Video podcast</div>
          <h3>{latest.title}</h3>
          <div style={{ marginTop: '20px' }}>
            <Link className="btn btn-light btn-sm" href="/ideas/podcasts">Watch and listen</Link>
          </div>
        </div>
      ) : null}
    </div>
  )
}
