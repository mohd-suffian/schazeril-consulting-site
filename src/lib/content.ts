import type { Metadata } from 'next'
import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import { pageDefaults, type PageKey, type PageDefaults } from '@/content/page-defaults'
import { SETTINGS_DEFAULTS, type Settings } from '@/globals/SiteSettings'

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

export type InsightCard = {
  id: number | string
  title: string
  summary: string
  category: string
  label: string
  format?: string | null
  externalUrl?: string | null
  featured?: boolean | null
  sample?: boolean | null
}

export const getInsights = cache(async ({ homeOnly = false } = {}): Promise<InsightCard[]> => {
  const payload = await payloadClient()
  const res = await payload.find({
    collection: 'insights',
    where: homeOnly ? { and: [{ published: { equals: true } }, { showOnHome: { equals: true } }] } : { published: { equals: true } },
    sort: 'order',
    limit: homeOnly ? 3 : 100,
    depth: 0,
    overrideAccess: false,
  })
  return res.docs as InsightCard[]
})
