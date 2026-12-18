// Seeds the Ideas cards from the V2 demo. Safe to re-run: skips cards that already exist by title.
// Usage: pnpm seed
import config from '@payload-config'
import { getPayload } from 'payload'
import insights from './insights.json' with { type: 'json' }

async function seed() {
  const payload = await getPayload({ config })
  let created = 0
  for (const [i, item] of insights.entries()) {
    const existing = await payload.find({ collection: 'insights', where: { title: { equals: item.title } }, limit: 1 })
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
  payload.logger.info(`Seed: ${created} insight cards created`)
  process.exit(0)
}

await seed()
