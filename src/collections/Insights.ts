import type { CollectionConfig } from 'payload'

export const INSIGHT_CATEGORIES = [
  { value: 'ei', label: 'Executive Insights' },
  { value: 'oi', label: 'Outside-In' },
  { value: 'ar', label: 'Articles and Research' },
  { value: 'pv', label: 'Podcasts and Videos' },
  { value: 'fw', label: 'Frameworks' },
] as const

export const Insights: CollectionConfig = {
  slug: 'insights',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'published', 'showOnHome', 'order'],
    description: 'Cards on the Ideas page. Tick "Show on home page" for the three cards on the home page.',
  },
  defaultSort: 'order',
  access: {
    read: ({ req }) => (req.user ? true : { published: { equals: true } }),
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'summary', type: 'textarea', required: true, maxLength: 240 },
    { name: 'category', type: 'select', options: [...INSIGHT_CATEGORIES], required: true },
    { name: 'label', type: 'text', required: true, admin: { description: 'Small heading on the card, for example "Executive Insight" or "SC | Outside-In".' } },
    { name: 'format', type: 'text', admin: { description: 'Footer text on the card, for example "Article" or "Episode".' } },
    { name: 'externalUrl', type: 'text', admin: { description: 'Link to LinkedIn, YouTube or a podcast. Empty links to the Ideas page.' } },
    {
      type: 'row',
      fields: [
        { name: 'published', type: 'checkbox', defaultValue: true },
        { name: 'featured', type: 'checkbox', admin: { description: 'Large first card on the Ideas page.' } },
        { name: 'showOnHome', type: 'checkbox', label: 'Show on home page' },
        { name: 'sample', type: 'checkbox', admin: { description: 'Marks placeholder content with a Sample tag.' } },
      ],
    },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar', description: 'Lower numbers show first.' } },
  ],
}
