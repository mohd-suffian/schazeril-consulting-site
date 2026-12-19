import Link from 'next/link'

// Shared closing call to action (SC feedback, 15 Nov 2026).
export function Closing() {
  return (
    <section className="closing">
      <div className="wrap">
        <div>
          <h2>Every organization has its own challenges.</h2>
          <p>Let's explore what needs to change.</p>
        </div>{' '}
        <Link className="btn btn-light" href="/contact">
          Start a Conversation
        </Link>
      </div>
    </section>
  )
}
