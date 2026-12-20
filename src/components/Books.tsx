import Link from 'next/link'

import type { Book } from '@/payload-types'
import { mediaOf } from '@/lib/content'

import { BookCover, isComingSoon, type BookView } from './BookCover'

export type { BookView }

export function toBookView(book: Book): BookView {
  const cover = mediaOf(book.cover)
  return {
    slug: book.slug || String(book.id),
    title: book.title,
    subtitle: book.subtitle ?? null,
    synopsis: book.synopsis,
    coverUrl: cover?.url ?? null,
    coverAlt: cover?.alt || `${book.title} cover`,
    purchaseLinks: (book.purchaseLinks ?? []).map((l) => ({ label: l.label, url: l.url })),
    sample: Boolean(book.sample),
  }
}

// First paragraph of the synopsis, shortened for the tile.
function teaser(synopsis: string): string {
  const first = synopsis.split(/\n{2,}/)[0].trim()
  return first.length > 160 ? `${first.slice(0, 157).trimEnd()}...` : first
}

export function BookTile({ book, index }: { book: BookView; index: number }) {
  return (
    <div className="book">
      <BookCover book={book} alt={index % 2 === 1} />
      <div>
        <div className="caps" style={{ color: 'var(--gold)' }}>
          Book{isComingSoon(book) ? <span className="soon">Coming soon</span> : null}
          {book.sample ? <span className="sample">Sample</span> : null}
        </div>
        <h3>{book.title}</h3>
        {book.subtitle ? <p className="sub">{book.subtitle}</p> : null}
        <p>{teaser(book.synopsis)}</p>
        <Link className="arrow-link" href={`/ideas/books/${book.slug}`} scroll={false}>
          Learn more
        </Link>
      </div>
    </div>
  )
}
