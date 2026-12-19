import type { GlobalConfig } from 'payload'

export const SETTINGS_DEFAULTS = {
  phoneDisplay: '+60 12 332 1875',
  phoneE164: '+60123321875',
  whatsappNumber: '60123321875',
  email: 'schaz@schazerilconsulting.com',
  gaMeasurementId: '',
  office: 'Suite 09-01, Level 9, Integra Tower, The Intermark, 348 Jalan Tun Razak, 50400 Kuala Lumpur',
  linkedinCompany: 'https://www.linkedin.com/company/schazeril-consulting/',
  linkedinFounder: 'https://www.linkedin.com/in/schazerilshamsuddin/',
  footerTagline: 'Delivering High-Performance EXOSYSTEM™\nScaling Without Chaos.',
}

export type Settings = typeof SETTINGS_DEFAULTS

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Website content', description: 'Contact details, the one-pager PDF and analytics. Used in the footer, the contact page and the legal pages. Leave a field empty to keep the built-in value.' },
  access: { read: () => true },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'phoneDisplay', type: 'text', label: 'Phone (as shown)', admin: { placeholder: SETTINGS_DEFAULTS.phoneDisplay } },
        { name: 'phoneE164', type: 'text', label: 'Phone (for calls, +60...)', admin: { placeholder: SETTINGS_DEFAULTS.phoneE164 } },
        { name: 'whatsappNumber', type: 'text', label: 'WhatsApp number (digits only)', admin: { placeholder: SETTINGS_DEFAULTS.whatsappNumber } },
      ],
    },
    { name: 'email', type: 'email', admin: { placeholder: SETTINGS_DEFAULTS.email } },
    { name: 'office', type: 'text', admin: { placeholder: SETTINGS_DEFAULTS.office } },
    { name: 'linkedinCompany', type: 'text', label: 'LinkedIn company page', admin: { placeholder: SETTINGS_DEFAULTS.linkedinCompany } },
    { name: 'linkedinFounder', type: 'text', label: 'LinkedIn founder profile', admin: { placeholder: SETTINGS_DEFAULTS.linkedinFounder } },
    { name: 'footerTagline', type: 'textarea', admin: { placeholder: SETTINGS_DEFAULTS.footerTagline } },
    {
      name: 'advisoryOnePager',
      type: 'upload',
      relationTo: 'media',
      label: 'Executive Advisory one-pager (PDF)',
      admin: { description: 'Download on the How We Help page. Upload a new PDF to replace it.' },
    },
    {
      name: 'gaMeasurementId',
      type: 'text',
      label: 'Google Analytics ID',
      admin: { placeholder: 'G-XXXXXXXXXX', description: "From SC's Google Analytics property. Leave empty to turn analytics off." },
      validate: (value: unknown) => (!value || /^G-[A-Z0-9]{4,}$/.test(String(value)) ? true : 'Use the GA4 measurement ID, starting with G-'),
    },
    { name: 'starterContentLoaded', type: 'checkbox', defaultValue: false, admin: { hidden: true } },
    { name: 'starterContentVersion', type: 'number', defaultValue: 0, admin: { hidden: true } },
  ],
}
