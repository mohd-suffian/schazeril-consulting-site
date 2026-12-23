import nodemailer, { type Transporter } from 'nodemailer'

// Outgoing mail (inquiry alerts). Two transports, picked by server env, so switching needs an .env change only:
//
// 1. Microsoft Graph (final): sends as a mailbox in SC's Microsoft 365, e.g. noreply@schazerilconsulting.com.
//    Uses an app registration with client credentials. The send right comes from Exchange Online RBAC for
//    Applications ("Application Mail.Send"), scoped to that one mailbox, not from tenant-wide Mail.Send.
//    Env: MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET, MAIL_FROM.
// 2. SMTP (interim): e.g. Google Workspace SMTP relay (smtp-relay.gmail.com:587, IP allowlist, no password)
//    sending as noreply-sc@kltech.my. Env: SMTP_HOST, SMTP_PORT (default 587), MAIL_FROM,
//    optional SMTP_USER and SMTP_PASS when the server needs a login.
//
// Graph wins when both are set. With neither, mail is skipped, so local dev and CI need no mail setup.
// Exchange Online turns off SMTP basic auth by default from the end of December 2026, which is why the
// Microsoft 365 route uses Graph and not SMTP.

const TIMEOUT_MS = 8000

export type Mail = { to: string[]; subject: string; text: string; html?: string; replyTo?: string; fromName?: string }
export type Transport = 'graph' | 'smtp' | 'none'

export function mailTransport(): Transport {
  const e = process.env
  if (e.MS_TENANT_ID && e.MS_CLIENT_ID && e.MS_CLIENT_SECRET && e.MAIL_FROM) return 'graph'
  if (e.SMTP_HOST && e.MAIL_FROM) return 'smtp'
  return 'none'
}

export function alertRecipients(): string[] {
  return (process.env.ENQUIRY_ALERT_TO || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

/** Sends one message. Returns false when mail is not configured; throws when the send fails. */
export async function sendMail(mail: Mail): Promise<boolean> {
  if (mail.to.length === 0) return false
  const transport = mailTransport()
  if (transport === 'graph') return sendGraph(mail)
  if (transport === 'smtp') return sendSmtp(mail)
  return false
}

// ---- Microsoft Graph ----

let cachedToken: { value: string; expires: number } | null = null

async function graphToken(): Promise<string> {
  if (cachedToken && cachedToken.expires > Date.now() + 60_000) return cachedToken.value
  const res = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(process.env.MS_TENANT_ID!)}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.MS_CLIENT_ID!,
      client_secret: process.env.MS_CLIENT_SECRET!,
      scope: 'https://graph.microsoft.com/.default',
      grant_type: 'client_credentials',
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) throw new Error(`Graph token request failed (${res.status})`)
  const json = (await res.json()) as { access_token: string; expires_in: number }
  cachedToken = { value: json.access_token, expires: Date.now() + json.expires_in * 1000 }
  return json.access_token
}

async function sendGraph(mail: Mail): Promise<boolean> {
  const from = process.env.MAIL_FROM!
  const res = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(from)}/sendMail`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await graphToken()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: {
        ...(mail.fromName ? { from: { emailAddress: { address: from, name: mail.fromName } } } : {}),
        subject: mail.subject,
        body: mail.html ? { contentType: 'HTML', content: mail.html } : { contentType: 'Text', content: mail.text },
        toRecipients: mail.to.map((address) => ({ emailAddress: { address } })),
        ...(mail.replyTo ? { replyTo: [{ emailAddress: { address: mail.replyTo } }] } : {}),
      },
      saveToSentItems: false,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (res.status !== 202) throw new Error(`Graph sendMail failed (${res.status})`)
  return true
}

// ---- SMTP ----

let smtp: Transporter | null = null

function smtpTransporter(): Transporter {
  if (smtp) return smtp
  const e = process.env
  const port = Number(e.SMTP_PORT || 587)
  let name: string | undefined
  try {
    name = e.NEXT_PUBLIC_SERVER_URL ? new URL(e.NEXT_PUBLIC_SERVER_URL).hostname : undefined
  } catch {
    name = undefined
  }
  smtp = nodemailer.createTransport({
    host: e.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465 && !['localhost', '127.0.0.1'].includes(e.SMTP_HOST || ''), // TLS always, except a local test server
    name, // EHLO name; relays reject "localhost"
    auth: e.SMTP_USER ? { user: e.SMTP_USER, pass: e.SMTP_PASS || '' } : undefined,
    connectionTimeout: TIMEOUT_MS,
    greetingTimeout: TIMEOUT_MS,
    socketTimeout: TIMEOUT_MS,
  })
  return smtp
}

async function sendSmtp(mail: Mail): Promise<boolean> {
  await smtpTransporter().sendMail({
    from: { name: mail.fromName || 'SCHAZERIL CONSULTING website', address: process.env.MAIL_FROM! },
    to: mail.to,
    replyTo: mail.replyTo,
    subject: mail.subject,
    text: mail.text,
    html: mail.html,
  })
  return true
}
