import type { CollectionConfig } from 'payload'

import { slugField } from '../lib/slug'

// Books page (SOW page 7): one page, each book opens in a modal with its own shareable link.
export const Books: CollectionConfig = {
  slug: 'books',
  labels: { singular: 'Book', plural: 'Books' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', '_status', 'order'],
    description: 'Books on the Books page. Purchase links go to existing sales channels.',
    group: 'Website content',
  },
  versions: { drafts: true, maxPerDoc: 20 },
  defaultSort: 'order',
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'subtitle', type: 'text' },
    { name: 'cover', type: 'upload', relationTo: 'media', admin: { description: 'Front cover image. Without one, a simple designed cover is shown.' } },
    { name: 'synopsis', type: 'textarea', required: true },
    {
      name: 'purchaseLinks',
      type: 'array',
      labels: { singular: 'Purchase link', plural: 'Purchase links' },
      fields: [
        { name: 'label', type: 'text', required: true, admin: { placeholder: 'Shopee' } },
        { name: 'url', type: 'text', required: true, admin: { placeholder: 'https://' } },
      ],
    },
    slugField(),
    { name: 'order', type: 'number', defaultValue: 10, admin: { position: 'sidebar', description: 'Lower numbers show first.' } },
    { name: 'sample', type: 'checkbox', admin: { position: 'sidebar', description: 'Marks placeholder content with a Sample tag.' } },
  ],
}
