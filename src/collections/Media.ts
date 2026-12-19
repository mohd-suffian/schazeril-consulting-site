import path from 'path'
import type { CollectionConfig } from 'payload'

// Uploads live outside the code checkout (Docker volume in staging and production).
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'File', plural: 'Images and files' },
  admin: { group: 'Website content', description: 'Images (book covers, article images) and PDFs (the Executive Advisory one-pager).' },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Description',
      required: true,
      admin: { description: 'What the image shows, for screen readers and search engines. For a PDF, its title.' },
    },
  ],
  upload: {
    staticDir: process.env.MEDIA_DIR || path.resolve(process.cwd(), 'media'),
    mimeTypes: ['image/*', 'application/pdf'],
  },
}
