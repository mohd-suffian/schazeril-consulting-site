import type { CollectionConfig } from 'payload'

export function youtubeId(url: string | null | undefined): string | null {
  if (!url) return null
  const m = url.trim().match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/)
  return m ? m[1] : null
}

// Video Podcasts page (SOW page 8): episodes embedded from YouTube.
export const Podcasts: CollectionConfig = {
  slug: 'podcasts',
  labels: { singular: 'Video podcast', plural: 'Video podcasts' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', '_status', 'publishedDate'],
    description: 'Paste a YouTube link. Newest first on the Video Podcasts page.',
    group: 'Website content',
  },
  versions: { drafts: true, maxPerDoc: 20 },
  defaultSort: '-publishedDate',
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'youtubeUrl',
      type: 'text',
      label: 'YouTube link',
      required: true,
      admin: { placeholder: 'https://www.youtube.com/watch?v=...' },
      validate: (value: unknown) => (youtubeId(typeof value === 'string' ? value : null) ? true : 'Paste a YouTube video link.'),
    },
    { name: 'description', type: 'textarea' },
    { name: 'publishedDate', type: 'date', required: true, defaultValue: () => new Date().toISOString(), admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } } },
    { name: 'showOnHome', type: 'checkbox', label: 'Show on home page', admin: { position: 'sidebar' } },
  ],
}
