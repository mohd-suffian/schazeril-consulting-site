import type { CollectionConfig } from 'payload'

// Contact form submissions. Personal data under PDPA 2010: admin-only read, no public API create
// (the site's server action writes with overrideAccess after validation).
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  labels: { singular: 'Inquiry', plural: 'Inquiries' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'company', 'interest', 'createdAt', 'handled'],
    group: 'Inquiries',
    description: 'Messages sent from the Start a Conversation form.',
  },
  defaultSort: '-createdAt',
  access: {
    create: () => false,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'jobTitle', type: 'text' },
    { name: 'email', type: 'email', required: true },
    { name: 'company', type: 'text' },
    { name: 'interest', type: 'text' },
    { name: 'message', type: 'textarea' },
    { name: 'handled', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'notes', type: 'textarea', admin: { position: 'sidebar', description: 'Internal notes.' } },
  ],
}
