import type { Metadata } from 'next'
import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import { pageDefaults, type PageKey, type PageDefaults } from '@/content/page-defaults'
import { SETTINGS_DEFAULTS, type Settings } from '@/globals/SiteSettings'
import { HIDDEN_INSIGHT_CATEGORIES } from '@/collections/Insights'
import type { Book, Insight, Media, Podcast } from '@/payload-types'

export const payloadClient = cache(() => getPayload({ config }))

// Merge CMS values over built-in defaults; empty CMS fields keep the default.
function merge<T extends object>(base: T, override: Record<string, unknown> | null | undefined): T {
  const out = { ...base } as Record<string, unknown>
  for (const key of Object.keys(base)) {
    const v = override?.[key]
    if (typeof v === 'string' ? v.trim() !== '' : v != null) out[key] = v
  }
  return out as T
}

export const getSettings = cache(async (): Promise<Settings> => {
  const payload = await payloadClient()
  const doc = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  return merge(SETTINGS_DEFAULTS, doc as unknown as Record<string, unknown>)
})

export const getPageCopy = cache(async (key: PageKey): Promise<PageDefaults> => {
  const base: PageDefaults = { heroCaps: '', heroTitle: '', heroTitleEm: '', heroLead: '', ...(pageDefaults[key] as PageDefaults) }
  const payload = await payloadClient()
  const res = await payload.find({ collection: 'page-copy', where: { page: { equals: key } }, limit: 1, depth: 0 })
  return merge(base, res.docs[0] as unknown as Record<string, unknown>)
})

export async function pageMetadata(key: PageKey): Promise<Metadata> {
  const copy = await getPageCopy(key)
  return { title: copy.metaTitle, description: copy.metaDescription }
}

// Public reads run without a user, so collection access rules return published items only.
const PUBLIC = { overrideAccess: false } as const

export type InsightCard = Pick<
  Insight,
  'id' | 'title' | 'summary' | 'category' | 'label' | 'format' | 'externalUrl' | 'featured' | 'sample' | 'slug' | 'publishedDate'
> & { hasBody: boolean }

// True when the rich text body has any text in it.
export const hasBody = (body: Insight['body']): boolean => Boolean(body && JSON.stringify(body.root).match(/"text":"[^"]*\S/))

export const getInsights = cache(async ({ homeOnly = false } = {}): Promise<InsightCard[]> => {
  const payload = await payloadClient()
  const res = await payload.find({
    collection: 'insights',
    where: {
      and: [{ category: { not_in: HIDDEN_INSIGHT_CATEGORIES } }, ...(homeOnly ? [{ showOnHome: { equals: true } }] : [])],
    },
    // Order (issue number) first, items without one after, then newest first.
    sort: homeOnly ? ['order', '-publishedDate'] : ['-featured', 'order', '-publishedDate'],
    limit: homeOnly ? 3 : 100,
    depth: 0,
    ...PUBLIC,
  })
  return res.docs.map((d) => ({
    id: d.id,
    title: d.title,
    summary: d.summary,
    category: d.category,
    label: d.label,
    format: d.format,
    externalUrl: d.externalUrl,
    featured: d.featured,
    sample: d.sample,
    slug: d.slug,
    publishedDate: d.publishedDate,
    hasBody: hasBody(d.body),
  }))
})

export const getInsight = cache(async (slug: string): Promise<Insight | null> => {
  const payload = await payloadClient()
  const res = await payload.find({
    collection: 'insights',
    where: { and: [{ slug: { equals: slug } }, { category: { not_in: HIDDEN_INSIGHT_CATEGORIES } }] },
    limit: 1,
    depth: 1,
    ...PUBLIC,
  })
  return res.docs[0] ?? null
})

export const getBooks = cache(async (): Promise<Book[]> => {
  const payload = await payloadClient()
  const res = await payload.find({ collection: 'books', sort: 'order', limit: 20, depth: 1, ...PUBLIC })
  return res.docs
})

export const getPodcasts = cache(async ({ homeOnly = false } = {}): Promise<Podcast[]> => {
  const payload = await payloadClient()
  const res = await payload.find({
    collection: 'podcasts',
    where: homeOnly ? { showOnHome: { equals: true } } : {},
    sort: '-publishedDate',
    limit: homeOnly ? 2 : 100,
    depth: 0,
    ...PUBLIC,
  })
  return res.docs
})

export function mediaOf(value: number | Media | null | undefined): Media | null {
  return value && typeof value === 'object' ? value : null
}

export const getOnePager = cache(async (): Promise<{ url: string; size: string | null; isPdf: boolean } | null> => {
  const payload = await payloadClient()
  const doc = await payload.findGlobal({ slug: 'site-settings', depth: 1 })
  const file = mediaOf(doc.advisoryOnePager)
  if (!file?.url) return null
  const size = file.filesize ? `${Math.max(1, Math.round(file.filesize / 1024))} KB` : null
  return { url: file.url, size, isPdf: file.mimeType === 'application/pdf' }
})
