// Manual seed for local development: pnpm seed. Staging and production load the cards on first start.
import config from '@payload-config'
import { getPayload } from 'payload'
import { seedInsights } from './insights'

const payload = await getPayload({ config })
const created = await seedInsights(payload)
payload.logger.info(`Seed: ${created} insight cards created`)
process.exit(0)
