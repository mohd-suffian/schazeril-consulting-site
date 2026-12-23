import { interestLabel } from './interests'
import { alertRecipients, sendMail } from './mail'

export type AlertEnquiry = {
  id: number | string
  name: string
  email: string
  jobTitle?: string | null
  company?: string | null
  interest?: string | null
  message?: string | null
  createdAt?: string | null
}

const oneLine = (v: unknown, max = 160) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max)

export function malaysiaTime(iso?: string | null): string {
  const d = iso ? new Date(iso) : new Date()
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kuala_Lumpur',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(d) + ' (Malaysia time)'
}

export function buildEnquiryAlert(e: AlertEnquiry) {
  const interest = interestLabel(e.interest)
  const admin = `${(process.env.NEXT_PUBLIC_SERVER_URL || '').replace(/\/$/, '')}/admin/collections/enquiries/${e.id}`
  const company = oneLine(e.company, 80)
  return {
    subject: `New website inquiry: ${oneLine(e.name, 80)}${company ? `, ${company}` : ''}`,
    text: [
      'A new inquiry came in through the website.',
      '',
      `Name:          ${oneLine(e.name)}`,
      `Job title:     ${oneLine(e.jobTitle) || '-'}`,
      `Company:       ${company || '-'}`,
      `Email:         ${oneLine(e.email, 200)}`,
      `Interested in: ${interest}`,
      `Received:      ${malaysiaTime(e.createdAt)}`,
      '',
      'Message:',
      String(e.message ?? '').trim() || '-',
      '',
      '--',
      'Press Reply to answer them directly.',
      `Open it in the admin: ${admin}`,
    ].join('\n'),
  }
}

/** Emails the inquiry to ENQUIRY_ALERT_TO. Never throws: the inquiry is already saved, so a mail problem is only logged, without personal data. */
export async function sendEnquiryAlert(e: AlertEnquiry): Promise<void> {
  try {
    const { subject, text } = buildEnquiryAlert(e)
    await sendMail({ to: alertRecipients(), replyTo: oneLine(e.email, 200), subject, text })
  } catch (err) {
    console.error(`Inquiry alert email not sent for inquiry ${e.id}:`, err instanceof Error ? err.message : 'unknown error')
  }
}
