import { button, C, emailShell, esc, FONT, oneLine } from './email-html'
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

export function malaysiaTime(iso?: string | null): string {
  const d = iso ? new Date(iso) : new Date()
  return (
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kuala_Lumpur',
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(d) + ' (Malaysia time)'
  )
}

export function buildEnquiryAlert(e: AlertEnquiry) {
  const name = oneLine(e.name, 120)
  const firstName = name.split(' ')[0] || name
  const email = oneLine(e.email, 200)
  const company = oneLine(e.company, 120)
  const jobTitle = oneLine(e.jobTitle, 120)
  const interest = interestLabel(e.interest)
  const received = malaysiaTime(e.createdAt)
  const message = String(e.message ?? '').trim()
  const admin = `${(process.env.NEXT_PUBLIC_SERVER_URL || '').replace(/\/$/, '')}/admin/collections/enquiries/${e.id}`
  const replyHref = `mailto:${email}?subject=${encodeURIComponent('Re: Your inquiry to SCHAZERIL CONSULTING')}`

  const subject = `New website inquiry: ${oneLine(name, 80)}${company ? `, ${oneLine(company, 80)}` : ''}`

  const text = [
    'A new inquiry came in through the website.',
    '',
    `Name:          ${name}`,
    `Job title:     ${jobTitle || '-'}`,
    `Company:       ${company || '-'}`,
    `Email:         ${email}`,
    `Interested in: ${interest}`,
    `Received:      ${received}`,
    '',
    'Message:',
    message || '-',
    '',
    '--',
    'Press Reply to answer them directly.',
    `Open it in the admin: ${admin}`,
  ].join('\n')

  const rows: [string, string][] = [
    ['Name', esc(name)],
    ['Job title', esc(jobTitle) || '&ndash;'],
    ['Company', esc(company) || '&ndash;'],
    ['Email', `<a href="mailto:${esc(email)}" style="color:${C.navy}">${esc(email)}</a>`],
    ['Interested in', esc(interest)],
    ['Received', esc(received)],
  ]
  const rowHtml = rows
    .map(
      ([k, v], i) =>
        `<tr><td valign="top" style="padding:10px 16px 10px 0;width:120px;font-family:${FONT};font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:${C.slate};${i ? `border-top:1px solid ${C.line};` : ''}">${k}</td><td valign="top" style="padding:10px 0;font-family:${FONT};font-size:15px;line-height:22px;color:${C.ink};${i ? `border-top:1px solid ${C.line};` : ''}">${v}</td></tr>`,
    )
    .join('')
  const messageHtml = message ? esc(message).replace(/\r?\n/g, '<br>') : `<span style="color:${C.slate}">No message.</span>`

  const html = emailShell({
    title: subject,
    heading: 'New website inquiry',
    preheader: oneLine(`${name}${company ? `, ${company}` : ''}: ${message || interest}`, 110),
    body: `<tr><td style="padding:26px 28px 6px">
<p style="margin:0 0 18px;font-family:${FONT};font-size:16px;line-height:24px;color:${C.text}"><strong style="color:${C.ink}">${esc(name)}</strong>${company ? ` from <strong style="color:${C.ink}">${esc(company)}</strong>` : ''} is interested in <strong style="color:${C.ink}">${esc(interest)}</strong>.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rowHtml}</table>
</td></tr>
<tr><td style="padding:14px 28px 8px">
<div style="font-family:${FONT};font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:${C.slate};margin-bottom:8px">Message</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${C.paper}" style="border-left:3px solid ${C.gold};padding:14px 16px;font-family:${FONT};font-size:15px;line-height:23px;color:${C.ink}">${messageHtml}</td></tr></table>
</td></tr>
<tr><td style="padding:16px 28px 18px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>${button(replyHref, `Reply to ${firstName}`, true)}${button(admin, 'Open in admin', false)}</tr></table>
</td></tr>
<tr><td style="padding:14px 28px 22px;border-top:1px solid ${C.line};font-family:${FONT};font-size:12px;line-height:18px;color:${C.slate}">Pressing Reply in your email app also answers ${esc(firstName)} directly. Sent by the SCHAZERIL CONSULTING website.</td></tr>
`,
  })

  return { subject, text, html }
}

/** Emails the inquiry to ENQUIRY_ALERT_TO. Never throws: the inquiry is already saved, so a mail problem is only logged, without personal data. */
export async function sendEnquiryAlert(e: AlertEnquiry): Promise<void> {
  try {
    const { subject, text, html } = buildEnquiryAlert(e)
    await sendMail({ to: alertRecipients(), replyTo: oneLine(e.email, 200), subject, text, html })
  } catch (err) {
    console.error(`Inquiry alert email not sent for inquiry ${e.id}:`, err instanceof Error ? err.message : 'unknown error')
  }
}
