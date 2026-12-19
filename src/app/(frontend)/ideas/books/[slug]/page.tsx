import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getBooks } from '@/lib/content'
import { mediaOf } from '@/lib/content'
import { BooksPage } from '../BooksPage'

type Props = { params: Promise<{ slug: string }> }

// Shareable link for one book: the Books page with that book's modal open, and the book in link previews.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const book = (await getBooks()).find((b) => b.slug === slug)
  if (!book) return {}
  const cover = mediaOf(book.cover)
  return {
    title: `${book.title} | SCHAZERIL CONSULTING`,
    description: book.synopsis.slice(0, 200),
    openGraph: { title: book.title, description: book.synopsis.slice(0, 200), images: cover?.url ? [cover.url] : undefined },
  }
}

export default async function BookPage({ params }: Props) {
  const { slug } = await params
  if (!(await getBooks()).some((b) => b.slug === slug)) notFound()
  return <BooksPage />
}
