import Link from 'next/link'

export const metadata = { title: 'Page not found | SCHAZERIL CONSULTING' }

export default function NotFound() {
  return (
    <section className="phero2">
      <div className="wrap">
        <div className="caps">Page not found</div>
        <h1>
          This page has <em>moved on.</em>
        </h1>
        <p className="lead">The page you are looking for does not exist. Start again from the home page or talk to SC.</p>
        <div className="btns">
          <Link className="btn btn-light" href="/">Home</Link>
          <Link className="btn btn-ghost" href="/contact">Start a Conversation</Link>
        </div>
      </div>
    </section>
  )
}
