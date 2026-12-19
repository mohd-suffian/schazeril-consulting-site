import Link from 'next/link'

import type { Book } from '@/payload-types'
import { mediaOf } from '@/lib/content'

import { BookCover, type BookView } from './BookCover'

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

export function BookTile({ book, index }: { book: BookView; index: number }) {
  return (
    <div className="book">
      <BookCover book={book} alt={index % 2 === 1} />
      <div>
        <div className="caps" style={{ color: 'var(--gold)' }}>
          Book{book.sample ? <span className="sample">Sample</span> : null}
        </div>
        <h3>{book.title}</h3>
        <p>{book.synopsis.length > 140 ? `${book.synopsis.slice(0, 137).trimEnd()}...` : book.synopsis}</p>
        <Link className="arrow-link" href={`/ideas/books/${book.slug}`} scroll={false}>
          Learn more
        </Link>
      </div>
    </div>
  )
}
