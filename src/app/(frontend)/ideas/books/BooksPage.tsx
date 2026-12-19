import Link from 'next/link'

import { BooksBrowser } from '@/components/BooksBrowser'
import { toBookView } from '@/components/Books'
import { Closing } from '@/components/Closing'
import { getBooks, getPageCopy } from '@/lib/content'

// Books page (SOW page 7). Shared by /ideas/books and /ideas/books/<slug>, which opens that book's modal.
export async function BooksPage() {
  const copy = await getPageCopy('books')
  const books = (await getBooks()).map(toBookView)
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link>{' '}&nbsp;/&nbsp; <Link href="/ideas">Ideas</Link>{' '}&nbsp;/&nbsp; Books
          </div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>{copy.heroTitle}{' '}{copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}</h1>
          <p className="lead">{copy.heroLead}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {books.length ? <BooksBrowser books={books} /> : <p className="note">Books are on the way.</p>}
        </div>
      </section>
      <Closing />
    </>
  )
}
