import { createHash } from 'node:crypto'

import { deriveKey } from 'altcha-lib/algorithms/pbkdf2'
import { CappedMap, create, randomInt } from 'altcha-lib/frameworks/nextjs'

// ALTCHA: a self-hosted, privacy-friendly proof-of-work check on the contact form. The visitor's browser
// solves a small puzzle (about a second); no cookies, no third-party service, no data leaves the site.
// The signing secret is derived from PAYLOAD_SECRET, so no new server setting is needed.
// ALTCHA_HMAC_KEY can override it.

const CHALLENGE_TTL_MS = 20 * 60 * 1000 // enough time to fill in the form

const secret = () =>
  process.env.ALTCHA_HMAC_KEY || createHash('sha256').update(`altcha:${process.env.PAYLOAD_SECRET || ''}`).digest('hex')

// Each solved challenge is accepted once (replay protection). One app container, so memory is enough.
const used = new CappedMap<string, boolean>({ maxSize: 5_000 })

let instance: ReturnType<typeof create> | null = null

function altcha() {
  instance ??= create({
    deriveKey,
    hmacSignatureSecret: secret(),
    createChallengeParameters: () => ({
      algorithm: 'PBKDF2/SHA-256',
      cost: 5_000,
      counter: randomInt(2_500, 5_000), // about 1 to 2 seconds on a typical phone or laptop
      expiresAt: new Date(Date.now() + CHALLENGE_TTL_MS),
    }),
    store: used,
  })
  return instance
}

export const altchaChallenge = (req: Request) => altcha().challengeHandler(req)

/** True when the form carried a valid, unexpired, unused ALTCHA solution. */
export async function altchaVerified(payload: FormDataEntryValue | null): Promise<boolean> {
  if (typeof payload !== 'string' || !payload) return false
  try {
    const { error } = await altcha().verify(payload, deriveKey, secret(), undefined, used)
    return !error
  } catch {
    return false
  }
}
