import type { CollectionConfig } from 'payload'

import { slugField } from '../lib/slug'

export const INSIGHT_CATEGORIES = [
  { value: 'ei', label: 'Executive Insights' },
  { value: 'oi', label: 'Outside-In' },
  { value: 'ar', label: 'Articles and Research' },
  { value: 'pv', label: 'Podcasts and Videos' },
  { value: 'fw', label: 'Frameworks' },
] as const

// Categories kept off the site until SC has content for them (SC feedback, 20 Dec 2026): SC | Outside-In,
// Articles and Research, Podcasts and Videos. Remove a value here to bring its filter and cards back.
export const HIDDEN_INSIGHT_CATEGORIES: string[] = ['oi', 'ar', 'pv']
export const VISIBLE_INSIGHT_CATEGORIES = INSIGHT_CATEGORIES.filter((c) => !HIDDEN_INSIGHT_CATEGORIES.includes(c.value))

// Executive Insights (SOW pages 5 and 6). Drafts: Save draft keeps it off the site; Publish puts it live;
// Unpublish takes it down again.
export const Insights: CollectionConfig = {
  slug: 'insights',
  labels: { singular: 'Insight', plural: 'Insights' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', '_status', 'order', 'publishedDate', 'showOnHome'],
    description: 'Executive Insights and other articles. Shown by Order (lowest first), then newest first. Tick "Show on home page" for up to three.',
    group: 'Website content',
  },
  versions: { drafts: true, maxPerDoc: 20 },
  defaultSort: '-publishedDate',
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'summary', type: 'textarea', required: true, maxLength: 280, admin: { description: 'One or two sentences shown on the card.' } },
    { name: 'body', type: 'richText', admin: { description: 'The full article. Leave empty for a card that links to an outside page (LinkedIn, YouTube) instead.' } },
    {
      name: 'pdf',
      type: 'upload',
      relationTo: 'media',
      label: 'Full insight (PDF)',
      filterOptions: { mimeType: { equals: 'application/pdf' } },
      admin: { description: 'Optional. Shows a Download the full insight button on the article page.' },
    },
    { name: 'cover', type: 'upload', relationTo: 'media', admin: { description: 'Optional image at the top of the article.' } },
    { name: 'externalUrl', type: 'text', label: 'Outside link', admin: { description: 'Used when there is no article body, for example the LinkedIn post.' } },
    slugField(['books', 'podcasts']),
    { name: 'publishedDate', type: 'date', required: true, defaultValue: () => new Date().toISOString(), admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } } },
    { name: 'category', type: 'select', options: [...INSIGHT_CATEGORIES], required: true, defaultValue: 'ei', admin: { position: 'sidebar' } },
    { name: 'label', type: 'text', admin: { position: 'sidebar', description: 'Small heading on the card. Empty uses the category name.' } },
    { name: 'format', type: 'text', admin: { position: 'sidebar', description: 'Card footer, for example "Article" or "8 min read".' } },
    {
      name: 'order',
      type: 'number',
      admin: { position: 'sidebar', description: 'Lower numbers show first, for example the issue number. Leave empty to sort by date.' },
    },
    { name: 'featured', type: 'checkbox', admin: { position: 'sidebar', description: 'Large first card on the Ideas page.' } },
    { name: 'showOnHome', type: 'checkbox', label: 'Show on home page', admin: { position: 'sidebar' } },
    { name: 'sample', type: 'checkbox', admin: { position: 'sidebar', description: 'Marks placeholder content with a Sample tag.' } },
  ],
}
