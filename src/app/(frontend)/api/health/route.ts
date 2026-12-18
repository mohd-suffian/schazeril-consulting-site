import { payloadClient } from '@/lib/content'

export const dynamic = 'force-dynamic'

// Health check for Docker, the deploy script and uptime monitoring. Checks the app and the database.
export async function GET() {
  try {
    const payload = await payloadClient()
    await payload.count({ collection: 'insights' })
    return Response.json({ ok: true, version: process.env.APP_VERSION || 'dev', sha: process.env.GIT_SHA || 'dev' })
  } catch {
    return Response.json({ ok: false }, { status: 503 })
  }
}
