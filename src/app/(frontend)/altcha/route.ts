import { altchaChallenge } from '@/lib/altcha'

// Issues a fresh ALTCHA challenge for the contact form. Never cached.
export const dynamic = 'force-dynamic'

export function GET(req: Request) {
  return altchaChallenge(req)
}
