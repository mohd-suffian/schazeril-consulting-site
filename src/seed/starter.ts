import type { Payload } from 'payload'
import insights from './insights.json' with { type: 'json' }

// Starter content, applied once per database and versioned so new steps reach databases that already ran earlier ones.
// Content SC deletes later stays deleted: each step runs only once.
export const STARTER_VERSION = 2

const BOOKS = [
  {
    title: 'Enough Change',
    synopsis: 'An SC publication on organizational change. Synopsis, cover and purchase links to be supplied by SC.',
    order: 10,
  },
  {
    title: 'What Change?',
    synopsis: 'An SC publication on organizational change. Synopsis, cover and purchase links to be supplied by SC.',
    order: 20,
  },
]

// Titles may predate the American English pass (organisation -> organization), so compare spelling-neutral.
const US: [RegExp, string][] = [[/isation/g, 'ization'], [/ise\b/g, 'ize'], [/programme/g, 'program'], [/behaviour/g, 'behavior']]
const neutral = (t: string) => US.reduce((acc, [re, to]) => acc.replace(re, to), t.toLowerCase().trim())

const daysAgo = (n: number) => new Date(Date.UTC(2026, 11, 1) - n * 86_400_000).toISOString()

async function stepInsights(payload: Payload, fresh: boolean): Promise<string> {
  let created = 0
  let published = 0
  const all = await payload.find({ collection: 'insights', limit: 500, depth: 0, pagination: false })
  for (const [i, item] of insights.entries()) {
    const match = all.docs.find((d) => neutral(d.title) === neutral(item.title))
    const existing = { docs: match ? [match] : [] }
    const data = {
      title: item.title,
      summary: item.summary,
      category: item.category as 'ei' | 'oi' | 'ar' | 'pv' | 'fw',
      label: item.label,
      format: item.format,
      externalUrl: item.externalUrl,
      featured: item.featured,
      sample: item.sample,
      showOnHome: item.showOnHome,
      publishedDate: daysAgo(i * 7),
      _status: 'published' as const,
    }
    if (existing.docs.length) {
      // Databases from before drafts were enabled: publish the starter cards once so they stay visible.
      await payload.update({ collection: 'insights', id: existing.docs[0].id, data })
      published++
    } else if (fresh) {
      await payload.create({ collection: 'insights', data })
      created++
    }
  }
  return `insights created ${created}, republished ${published}`
}

async function stepBooks(payload: Payload): Promise<string> {
  const { totalDocs } = await payload.count({ collection: 'books' })
  if (totalDocs > 0) return 'books skipped'
  for (const book of BOOKS) {
    await payload.create({ collection: 'books', data: { ...book, sample: true, _status: 'published' } })
  }
  return `books created ${BOOKS.length}`
}

export async function seedStarter(payload: Payload, from: number): Promise<string[]> {
  const log: string[] = []
  if (from < 2) {
    // A database that never loaded starter content gets the cards; one that did gets them republished.
    const { totalDocs } = await payload.count({ collection: 'insights' })
    log.push(await stepInsights(payload, from < 1 && totalDocs === 0))
    log.push(await stepBooks(payload))
  }
  return log
}

// Runs on app start (payload.config onInit).
export async function seedOnFirstStart(payload: Payload): Promise<void> {
  try {
    const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    // Databases from before versioning have version 0 but the loaded flag set: they already ran step 1.
    const from = Math.max(settings.starterContentVersion ?? 0, settings.starterContentLoaded ? 1 : 0)
    if (from >= STARTER_VERSION) return
    const log = await seedStarter(payload, from)
    await payload.updateGlobal({ slug: 'site-settings', data: { starterContentLoaded: true, starterContentVersion: STARTER_VERSION } })
    payload.logger.info(`Starter content v${from} -> v${STARTER_VERSION}: ${log.join('; ')}`)
  } catch (err) {
    payload.logger.error({ err }, 'Starter content could not be loaded')
  }
}
