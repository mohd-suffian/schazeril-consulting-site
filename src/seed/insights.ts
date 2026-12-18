import type { Payload } from 'payload'
import insights from './insights.json' with { type: 'json' }

// Loads the V2 demo Ideas cards. Skips cards that already exist by title.
export async function seedInsights(payload: Payload): Promise<number> {
  let created = 0
  for (const [i, item] of insights.entries()) {
    const existing = await payload.find({ collection: 'insights', where: { title: { equals: item.title } }, limit: 1, depth: 0 })
    if (existing.docs.length) continue
    await payload.create({
      collection: 'insights',
      data: {
        title: item.title,
        summary: item.summary,
        category: item.category as 'ei' | 'oi' | 'ar' | 'pv' | 'fw',
        label: item.label,
        format: item.format,
        externalUrl: item.externalUrl,
        featured: item.featured,
        sample: item.sample,
        showOnHome: item.showOnHome,
        published: true,
        order: (i + 1) * 10,
      },
    })
    created++
  }
  return created
}

// Runs on app start. Loads the starter cards once per database, then never again,
// so cards SC deletes later stay deleted.
export async function seedOnFirstStart(payload: Payload): Promise<void> {
  try {
    const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    if (settings.starterContentLoaded) return
    const { totalDocs } = await payload.count({ collection: 'insights' })
    const created = totalDocs === 0 ? await seedInsights(payload) : 0
    await payload.updateGlobal({ slug: 'site-settings', data: { starterContentLoaded: true } })
    payload.logger.info(`Starter content: ${created} Ideas cards loaded`)
  } catch (err) {
    payload.logger.error({ err }, 'Starter content could not be loaded')
  }
}
