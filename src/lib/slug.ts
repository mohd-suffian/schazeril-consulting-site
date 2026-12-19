import type { Field, FieldHook } from 'payload'

export const slugify = (value: string): string =>
  value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

const fillFromTitle: FieldHook = ({ value, data }) => {
  const source = typeof value === 'string' && value.trim() ? value : typeof data?.title === 'string' ? data.title : ''
  return source ? slugify(source) : value
}

// URL part of the page, filled from the title when left empty. `reserved` blocks slugs that clash with fixed pages.
export function slugField(reserved: string[] = []): Field {
  return {
    name: 'slug',
    type: 'text',
    index: true,
    unique: true,
    admin: { position: 'sidebar', description: 'Web address of this item. Filled from the title if left empty.' },
    hooks: { beforeValidate: [fillFromTitle] },
    validate: (value: unknown) => {
      if (typeof value === 'string' && reserved.includes(value)) return `"${value}" is reserved. Choose another web address.`
      return true
    },
  }
}
