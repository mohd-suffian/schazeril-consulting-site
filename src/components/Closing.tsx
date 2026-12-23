import Link from 'next/link'

// Shared closing call to action (SC feedback, 15 Nov 2026). A page can pass its own wording; the defaults are SC's.
export function Closing({
  title = 'Every organization has its own challenges.',
  text = "Let's explore what needs to change.",
  cta = 'Start a Conversation',
  href = '/contact',
}: {
  title?: string
  text?: string
  cta?: string
  href?: string
} = {}) {
  return (
    <section className="closing">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>{' '}
        <Link className="btn btn-light" href={href}>
          {cta}
        </Link>
      </div>
    </section>
  )
}
