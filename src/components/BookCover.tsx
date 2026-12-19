// Client-safe: no server imports, used by the books modal too.
export type BookView = {
  slug: string
  title: string
  subtitle: string | null
  synopsis: string
  coverUrl: string | null
  coverAlt: string
  purchaseLinks: { label: string; url: string }[]
  sample: boolean
}

// Real cover image when uploaded, otherwise the designed placeholder cover from V2.
export function BookCover({ book, alt = false }: { book: BookView; alt?: boolean }) {
  if (book.coverUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="cover-img" src={book.coverUrl} alt={book.coverAlt} />
  }
  return (
    <div className={alt ? 'cover alt' : 'cover'} aria-hidden="true">
      <small>SCHAZERIL CONSULTING</small>
      <div>
        <div className="bar"></div>
        <b style={{ display: 'block', marginTop: '10px' }}>{book.title}</b>
      </div>
    </div>
  )
}

