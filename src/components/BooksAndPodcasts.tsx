import Link from 'next/link'

import { BookTile, toBookView } from './Books'
import { VideoEmbed } from './VideoEmbed'
import { getBooks, getPodcasts } from '@/lib/content'

// Books plus the latest video podcast, shared by the home page and the Ideas page.
export async function BooksAndPodcasts() {
  const books = (await getBooks()).slice(0, 2).map(toBookView)
  const [latest] = await getPodcasts()
  return (
    <div className="books">
      {books.map((book, i) => (
        <BookTile key={book.slug} book={book} index={i} />
      ))}
      <div className="media">
        {latest ? (
          <>
            <VideoEmbed url={latest.youtubeUrl} title={latest.title} />
            <div className="caps" style={{ marginTop: '18px' }}>Video podcast</div>
            <h3>{latest.title}</h3>
          </>
        ) : (
          <>
            <div className="play">▶</div>
            <div className="caps">Video podcasts</div>
            <h3>Conversations on organizational performance</h3>
            <p>Episodes and short videos from SC and its Executive Dialogues.</p>
          </>
        )}
        <div style={{ marginTop: '20px' }}>
          <Link className="btn btn-light btn-sm" href="/ideas/podcasts">Watch and listen</Link>
        </div>
      </div>
    </div>
  )
}
