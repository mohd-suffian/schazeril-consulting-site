import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { getPageCopy, pageMetadata } from '@/lib/content'

// Dialogue page. Copy and structure from SC's "SC Webpage - Dialogue Page copy.docx" (23 Dec 2026), in American
// English. The earlier sample sessions, photo slots and Formats section were removed with this rewrite; see git history.
const KEY = 'dialogue'

const WAYS = [
  {
    n: '01',
    id: 'swc',
    title: 'Scaling Without Chaos (SWC)',
    inspired: (
      <>
        Inspired by <em>What Change?</em>
      </>
    ),
    question: 'Growth changes the business. Is your organization keeping up?',
    body: [
      'Growth brings opportunity, but it also introduces complexity. Practices that once worked may no longer be sufficient as customers, employees, operations and expectations expand.',
      'SWC is a dialogue for SME owners and business leaders to explore the organizational challenges of growth, recognize emerging complexity and reconsider what needs to evolve to support the next stage of their business.',
    ],
  },
  {
    n: '02',
    id: 'tts',
    title: 'Transformation That Sticks (TTS)',
    inspired: (
      <>
        Inspired by <em>Enough Change.</em>
      </>
    ),
    question: 'Why does transformation so often fail to deliver lasting results?',
    body: [
      'Organizations invest considerable effort in transformation, yet many struggle to sustain the intended changes and outcomes.',
      'TTS is an executive dialogue that challenges conventional approaches to change and explores what makes transformation meaningful, executable and sustainable, beyond programs, initiatives and temporary improvements.',
    ],
  },
  {
    n: '03',
    id: 'books',
    title: 'Book Dialogues',
    inspired: <>A facilitated conversation exploring the ideas and perspectives in SC&apos;s books.</>,
    question: 'Ideas that challenge thinking. Conversations that create perspective.',
    body: [
      <>
        Using SC&apos;s books, <em>Enough Change.</em> and <em>What Change?</em>, as a starting point, these facilitated
        conversations invite business owners, executives and leadership teams to examine familiar organizational
        challenges from a different perspective.
      </>,
      'The discussions explore change, business growth, transformation and organizational performance, connecting the ideas in the books to the realities leaders face in their own organizations.',
    ],
  },
]

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(KEY)
}

export default async function DialoguePage() {
  const copy = await getPageCopy(KEY)
  return (
    <>
      <section className="phero2">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> &nbsp;/&nbsp; Dialogue
          </div>
          <div className="caps">{copy.heroCaps}</div>
          <h1>
            {copy.heroTitle} {copy.heroTitleEm ? <em>{copy.heroTitleEm}</em> : null}
          </h1>
          <p className="lead">{copy.heroLead}</p>
          <nav className="jumps" aria-label="On this page">
            <a href="#engage">Three ways to engage</a>
            <a href="#who">Who should engage?</a>
          </nav>
        </div>
      </section>
      <section className="section" style={{ paddingBottom: '72px' }}>
        <div className="wrap">
          <div className="head" style={{ maxWidth: '820px' }}>
            <p className="lead" style={{ marginTop: 0 }}>
              <b>SC Dialogue engagements create that space.</b>
            </p>
            <p className="lead">
              Through facilitated conversations, we bring business owners, executives and leadership teams together to
              explore organizational growth, transformation and performance, challenging conventional thinking and
              encouraging fresh perspectives on how organizations work.
            </p>
          </div>
        </div>
      </section>
      <section className="section paper" id="engage">
        <div className="wrap">
          <div className="head">
            <div className="caps">Dialogue</div>
            <h2 className="h2">Three ways to engage</h2>
          </div>
          <div style={{ marginTop: '48px' }}>
            {WAYS.map((w) => (
              <div className="offer two" id={w.id} key={w.id}>
                <div className="num">{w.n}</div>
                <div>
                  <h3>{w.title}</h3>
                  <p className="inspired">{w.inspired}</p>
                  <p className="for">{w.question}</p>
                  {w.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  <div className="btns" style={{ marginTop: '22px' }}>
                    <Link className="arrow-link" href="/contact?topic=Dialogue">
                      Start a Dialogue
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" id="who">
        <div className="wrap who" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="h2">Who should engage?</h2>
          </div>
          <ul className="chev">
            <li>SME owners and entrepreneurs navigating business growth.</li>
            <li>CEOs and senior leaders questioning how their organizations operate.</li>
            <li>Transformation leaders seeking fresh perspectives on change.</li>
            <li>Leadership teams interested in challenging established assumptions.</li>
          </ul>
        </div>
      </section>
      <Closing
        title="Every organization has its own context, ambitions and challenges."
        text="Sometimes, a different perspective is all it takes to begin seeing things differently. Let's start a conversation."
        cta="Start a Dialogue"
        href="/contact?topic=Dialogue"
      />
    </>
  )
}
