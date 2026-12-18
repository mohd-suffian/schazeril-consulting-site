import type { CollectionConfig } from 'payload'

// CMS editors (KL Tech and SC). Only signed-in users can see or add users.
export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
  },
  fields: [{ name: 'name', type: 'text' }],
}
