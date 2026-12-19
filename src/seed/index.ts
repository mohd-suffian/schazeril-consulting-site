// Manual seed for local development: pnpm seed. Staging and production load starter content on first start.
import config from '@payload-config'
import { getPayload } from 'payload'
import { seedStarter } from './starter'

const payload = await getPayload({ config })
const log = await seedStarter(payload, 0)
payload.logger.info(`Seed: ${log.join('; ')}`)
process.exit(0)
