import type { CollectionConfig } from 'payload'
import { pageDefaults } from '../content/page-defaults'

const pageOptions = Object.entries(pageDefaults).map(([value, d]) => ({
  value,
  label: `${d.route}  (${d.metaTitle.replace(' | SCHAZERIL CONSULTING', '')})`,
}))

// Hybrid CMS: page layouts stay in code; each page's SEO and hero copy can be edited here.
// An empty field falls back to the text built into the site.
export const PageCopy: CollectionConfig = {
  slug: 'page-copy',
  labels: { singular: 'Page copy', plural: 'Page copy' },
  admin: {
    useAsTitle: 'page',
    defaultColumns: ['page', 'heroTitle', 'updatedAt'],
    group: 'Website content',
    description: 'Edit the page title, search description and top banner text of a page. Leave a field empty to keep the built-in text.',
  },
  access: { read: () => true },
  fields: [
    { name: 'page', type: 'select', options: pageOptions, required: true, unique: true, index: true },
    {
      type: 'collapsible',
      label: 'Search engines',
      fields: [
        { name: 'metaTitle', type: 'text', admin: { description: 'Browser tab and Google title.' } },
        { name: 'metaDescription', type: 'textarea', maxLength: 300 },
      ],
    },
    {
      type: 'collapsible',
      label: 'Top banner',
      fields: [
        { name: 'heroCaps', type: 'text', label: 'Small heading' },
        { name: 'heroTitle', type: 'text', label: 'Title' },
        { name: 'heroTitleEm', type: 'text', label: 'Title, highlighted part', admin: { description: 'Shown in italics after the title.' } },
        { name: 'heroLead', type: 'textarea', label: 'Intro text' },
      ],
    },
  ],
}
