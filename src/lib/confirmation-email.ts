import { CONFIRMATION_DEFAULTS } from '../globals/SiteSettings'
import { C, emailShell, esc, FONT, oneLine } from './email-html'
import { interestLabel } from './interests'
import { sendMail } from './mail'

export type ConfirmationSettings = { enabled?: boolean | null; subject?: string | null; message?: string | null }

// Abuse limits. Anyone can type someone else's address into the form, so the site must not become a way to
// mail strangers: one email per address per hour, three per sender IP per hour, thirty in total per hour.
// Kept in memory: one app container, and a restart only resets the counters.
const HOUR = 60 * 60 * 1000
const LIMITS = { perEmail: 1, perIp: 3, total: 30 }
const sent: { at: number; email: string; ip: string }[] = []

export function allowConfirmation(email: string, ip: string, now = Date.now()): boolean {
  while (sent.length && sent[0].at < now - HOUR) sent.shift()
  const key = email.toLowerCase()
  if (sent.length >= LIMITS.total) return false
  if (sent.filter((s) => s.email === key).length >= LIMITS.perEmail) return false
  if (ip && sent.filter((s) => s.ip === ip).length >= LIMITS.perIp) return false
  sent.push({ at: now, email: key, ip })
  return true
}

/** For tests only. */
export function resetConfirmationLimits() {
  sent.length = 0
}

export function buildConfirmation(
  e: { name: string; interest?: string | null },
  settings: ConfirmationSettings,
  phone: string,
) {
  const firstName = oneLine(e.name, 120).split(' ')[0] || 'there'
  const fill = (t: string) =>
    t.replace(/\{firstName\}/g, firstName).replace(/\{topic\}/g, interestLabel(e.interest).replace(/^A /, 'a ')).replace(/\{phone\}/g, phone)

  const subject = oneLine(fill(settings.subject?.trim() || CONFIRMATION_DEFAULTS.subject), 150)
  const text = fill((settings.message?.trim() || CONFIRMATION_DEFAULTS.message).replace(/\r\n/g, '\n'))

  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map(
      (p) =>
        `<p style="margin:0 0 16px;font-family:${FONT};font-size:16px;line-height:25px;color:${C.ink}">${esc(p).replace(/\n/g, '<br>')}</p>`,
    )
    .join('')

  const html = emailShell({
    title: subject,
    heading: 'Thank you for reaching out',
    preheader: oneLine(text, 110),
    body: `<tr><td style="padding:28px 28px 12px">${paragraphs}</td></tr>
<tr><td style="padding:14px 28px 22px;border-top:1px solid ${C.line};font-family:${FONT};font-size:12px;line-height:18px;color:${C.slate}">You are receiving this because this address was entered on the contact form at schazerilconsulting.com. If that was not you, please ignore this email.</td></tr>`,
  })

  return { subject, text, html }
}

/**
 * Sends the thank-you email if SC turned it on in the admin and the limits allow it.
 * Never throws and never repeats the visitor's message. Replies go to SC's public email.
 */
export async function sendConfirmation(
  e: { id: number | string; name: string; email: string; interest?: string | null },
  ip: string,
  settings: ConfirmationSettings,
  contact: { email: string; phone: string },
): Promise<void> {
  if (!settings.enabled) return
  const email = oneLine(e.email, 200)
  if (!allowConfirmation(email, ip)) {
    console.warn(`Thank-you email skipped for inquiry ${e.id}: hourly limit reached`)
    return
  }
  try {
    const { subject, text, html } = buildConfirmation(e, settings, contact.phone)
    await sendMail({ to: [email], replyTo: contact.email, fromName: 'SCHAZERIL CONSULTING', subject, text, html })
  } catch (err) {
    console.error(`Thank-you email not sent for inquiry ${e.id}:`, err instanceof Error ? err.message : 'unknown error')
  }
}
