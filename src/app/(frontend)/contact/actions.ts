'use server'

import { headers } from 'next/headers'
import { after } from 'next/server'

import { altchaVerified } from '@/lib/altcha'
import { sendConfirmation } from '@/lib/confirmation-email'
import { getSettings, payloadClient } from '@/lib/content'
import { sendEnquiryAlert } from '@/lib/enquiry-alert'
import { INTEREST_OPTIONS } from '@/lib/interests'

export type EnquiryState = { status: 'idle' | 'ok' | 'error'; message?: string }

const INTERESTS: readonly string[] = INTEREST_OPTIONS.map(([v]) => v)
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const field = (fd: FormData, name: string, max: number) => String(fd.get(name) ?? '').trim().slice(0, max)

export async function submitEnquiry(_prev: EnquiryState, fd: FormData): Promise<EnquiryState> {
  // Honeypot: real visitors never see or fill this field.
  if (field(fd, 'website', 200)) return { status: 'ok' }

  const name = field(fd, 'name', 120)
  const email = field(fd, 'email', 200)
  const interest = field(fd, 'interest', 40)
  if (!name || !EMAIL.test(email)) {
    return { status: 'error', message: 'Please enter your full name and a valid work email.' }
  }

  // ALTCHA proof-of-work: stops automated submissions without asking visitors to solve puzzles.
  if (!(await altchaVerified(fd.get('altcha')))) {
    return { status: 'error', message: 'Please tick "I\'m not a robot" and wait for the check to finish, then send again.' }
  }

  try {
    const payload = await payloadClient()
    const doc = await payload.create({
      collection: 'enquiries',
      overrideAccess: true,
      data: {
        name,
        email,
        jobTitle: field(fd, 'title', 120),
        company: field(fd, 'company', 160),
        interest: INTERESTS.includes(interest) ? interest : 'General',
        message: field(fd, 'message', 5000),
      },
    })
    // Emails go out after the reply is sent, so a slow mail server never slows the form.
    const h = await headers()
    const ip = (h.get('x-forwarded-for') || '').split(',')[0].trim() || h.get('x-real-ip') || ''
    after(async () => {
      await sendEnquiryAlert(doc)
      const [global, settings] = await Promise.all([payload.findGlobal({ slug: 'site-settings', depth: 0 }), getSettings()])
      await sendConfirmation(doc, ip, global.confirmationEmail ?? {}, { email: settings.email, phone: settings.phoneDisplay })
    })
    return { status: 'ok' }
  } catch (err) {
    console.error('Inquiry could not be saved', err instanceof Error ? err.message : err)
    return { status: 'error', message: 'Sorry, your message could not be sent. Please call or WhatsApp us instead.' }
  }
}
