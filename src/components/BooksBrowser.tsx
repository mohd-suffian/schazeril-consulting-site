'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { BookCover, isComingSoon, type BookView } from './BookCover'

const BASE = '/ideas/books'

// Books page: each book opens in a modal with its own address (/ideas/books/<slug>) that can be shared.
export function BooksBrowser({ books }: { books: BookView[] }) {
  const pathname = usePathname()
  const openSlug = pathname.startsWith(`${BASE}/`) ? decodeURIComponent(pathname.slice(BASE.length + 1)) : null
  const open = books.find((b) => b.slug === openSlug) ?? null
  const openIndex = open ? books.indexOf(open) : -1
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  const show = (slug: string | null) => window.history.pushState(null, '', slug ? `${BASE}/${slug}` : BASE)

  return (
    <>
      <div className="booklist">
        {books.map((book, i) => (
          <button key={book.slug} type="button" className="book book-btn" onClick={() => show(book.slug)} aria-haspopup="dialog">
            <BookCover book={book} alt={i % 2 === 1} />
            <span>
              <span className="caps" style={{ color: 'var(--gold)' }}>
                Book{isComingSoon(book) ? <span className="soon">Coming soon</span> : null}
                {book.sample ? <span className="sample">Sample</span> : null}
              </span>
              <span className="h3">{book.title}</span>
              {book.subtitle ? <span className="sub">{book.subtitle}</span> : null}
              <span className="arrow-link">{isComingSoon(book) ? 'Read the synopsis' : 'Synopsis and where to buy'}</span>
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        className="book-modal"
        aria-labelledby="book-modal-title"
        onClose={() => openSlug && show(null)}
        onClick={(e) => e.target === e.currentTarget && show(null)}
      >
        {open ? (
          <div className="book-modal-inner">
            <BookCover book={open} alt={openIndex % 2 === 1} />
            <div>
              <div className="caps" style={{ color: 'var(--gold)' }}>
                Book{isComingSoon(open) ? <span className="soon">Coming soon</span> : null}
                {open.sample ? <span className="sample">Sample</span> : null}
              </div>
              <h2 id="book-modal-title" className="h3" style={{ marginTop: '8px' }}>{open.title}</h2>
              {open.subtitle ? <p className="sub">{open.subtitle}</p> : null}
              {open.synopsis.split(/\n{2,}/).map((para, i) => (
                <p key={i} className="copy">{para}</p>
              ))}
              {open.purchaseLinks.length ? (
                <div className="btns">
                  {open.purchaseLinks.map((l) => (
                    <a key={l.url} className="btn btn-navy btn-sm" href={l.url} target="_blank" rel="noopener">
                      Buy on {l.label}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="note">Coming soon.</p>
              )}
              <ShareLink slug={open.slug} />
            </div>
            <button type="button" className="modal-close" aria-label="Close" onClick={() => show(null)}>
              &times;
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  )
}

function ShareLink({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    const url = `${window.location.origin}${BASE}/${slug}`
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('Copy this link', url)
    }
  }
  return (
    <button type="button" className="arrow-link share" onClick={copy} aria-live="polite">
      {copied ? 'Link copied' : 'Copy link to this book'}
    </button>
  )
}
