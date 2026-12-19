import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { PageCopy } from './collections/PageCopy'
import { Insights } from './collections/Insights'
import { Enquiries } from './collections/Enquiries'
import { Books } from './collections/Books'
import { Podcasts } from './collections/Podcasts'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'
import { seedOnFirstStart } from './seed/starter'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

if (process.env.NODE_ENV === 'production' && !process.env.PAYLOAD_SECRET && process.env.NEXT_PHASE !== 'phase-production-build') {
  throw new Error('PAYLOAD_SECRET is not set')
}

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' | SCHAZERIL CONSULTING CMS' },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Insights, Books, Podcasts, PageCopy, Media, Enquiries, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'build-only-placeholder',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    migrationDir: path.resolve(dirname, 'migrations'),
    // Production containers apply pending migrations on start. The deploy script takes a pg_dump first.
    prodMigrations: migrations,
    // Schema changes go through migrations (pnpm migrate:create), never auto-push outside local dev.
    push: process.env.NODE_ENV !== 'production' && process.env.PAYLOAD_DB_PUSH !== 'false',
  }),
  sharp,
  telemetry: false,
  onInit: async (payload) => {
    // Skip during `next build` and CLI runs where no database is expected.
    if (process.env.NEXT_PHASE === 'phase-production-build') return
    await seedOnFirstStart(payload)
  },
})
