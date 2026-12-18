'use server'

import { payloadClient } from '@/lib/content'

export type EnquiryState = { status: 'idle' | 'ok' | 'error'; message?: string }

const INTERESTS = ['General', 'OED', 'Dialogue', 'Transform', 'Programme', 'Advisory']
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

  try {
    const payload = await payloadClient()
    await payload.create({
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
    return { status: 'ok' }
  } catch (err) {
    console.error('Enquiry could not be saved', err instanceof Error ? err.message : err)
    return { status: 'error', message: 'Sorry, your message could not be sent. Please call or WhatsApp us instead.' }
  }
}
